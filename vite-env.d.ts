import { useState, useEffect, useRef } from 'react';
import {
  ChevronRight, Upload, Sparkles, Image as ImageIcon, X,
  FileText, Link2, Type, Settings, RefreshCw, Copy, Loader2, Check, BookImage,
} from 'lucide-react';
import { PLATFORM_META } from '../constants';
import { callClaude, callImagen, fetchUrlContent, buildPrompt, buildImageBriefPrompt, buildTitlePrompt } from '../api';
import PlatformEditor from './PlatformEditor';
import InlinePlatformConfig from './InlinePlatformConfig';
import type { Post, Tone, TemplatesMap, PlatformId, PlatformConfig, LibraryImage } from '../types';

interface Props {
  post: Post;
  tones: Tone[];
  templates: TemplatesMap;
  imagePrompt: string;
  libraryImages: LibraryImage[];
  onSave: (post: Post) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

export default function EditorView({ post: initialPost, tones, templates, imagePrompt, libraryImages, onSave, onDelete, onBack }: Props) {
  const [post, setPost] = useState<Post>(initialPost);
  const [step, setStep] = useState(1);
  const [generating, setGenerating] = useState<Record<string, boolean>>({});
  const [imageGenLoading, setImageGenLoading] = useState(false);
  const [briefLoading, setBriefLoading] = useState(false);
  const [expandedParams, setExpandedParams] = useState<Record<string, boolean>>({});
  const [urlContent, setUrlContent] = useState('');
  const [urlFetching, setUrlFetching] = useState(false);
  const lastFetchedUrl = useRef('');
  const hasMounted = useRef(false);
  const onSaveRef = useRef(onSave);
  const titleGenerating = useRef(false);

  useEffect(() => { onSaveRef.current = onSave; });

  useEffect(() => {
    if (!hasMounted.current) { hasMounted.current = true; return; }
    onSaveRef.current(post);
  }, [post]);
  useEffect(() => {
    const url = post.sourceUrl.trim();
    if (!url || url === lastFetchedUrl.current) return;
    if (!url.startsWith('http://') && !url.startsWith('https://')) return;
    lastFetchedUrl.current = url;
    setUrlFetching(true);
    fetchUrlContent(url)
      .then((text) => setUrlContent(text))
      .catch(() => setUrlContent(''))
      .finally(() => setUrlFetching(false));
  }, [post.sourceUrl]);

  const resolvedSource = post.sourceText.trim() || urlContent || post.sourceUrl.trim();

  useEffect(() => {
    if (!resolvedSource || post.title.trim() || titleGenerating.current) return;
    titleGenerating.current = true;
    const { system, user } = buildTitlePrompt(resolvedSource);
    callClaude(system, user)
      .then((title) => update({ title }))
      .finally(() => { titleGenerating.current = false; });
  }, [resolvedSource]);

  const update = (patch: Partial<Post>) => setPost((p) => ({ ...p, ...patch }));

  const updatePerPlatform = (platform: PlatformId, patch: Partial<PlatformConfig>) => {
    setPost((p) => ({
      ...p,
      perPlatform: {
        ...p.perPlatform,
        [platform]: { ...(p.perPlatform[platform] || {}), ...patch },
      },
    }));
  };

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => update({ imageData: e.target?.result as string, imageMode: 'attach' });
    reader.readAsDataURL(file);
  };

  const generateImageBrief = async () => {
    if (!resolvedSource) {
      alert('Renseignez d\'abord une source (texte ou URL).');
      return;
    }
    setBriefLoading(true);
    try {
      const { system, user } = buildImageBriefPrompt(resolvedSource, post.title);
      const brief = await callClaude(system, user);
      update({ imageBrief: brief });
    } catch (e) {
      alert('Erreur génération brief : ' + (e as Error).message);
    } finally {
      setBriefLoading(false);
    }
  };

  const generateImage = async () => {
    if (!post.imageBrief) {
      alert('Générez d\'abord un brief.');
      return;
    }
    setImageGenLoading(true);
    try {
      const finalPrompt = imagePrompt.replace('{message}', post.imageBrief);
      const dataUri = await callImagen(finalPrompt);
      update({ imageData: dataUri, imageMode: 'generate' });
    } catch (e) {
      alert('Erreur génération image : ' + (e as Error).message);
    } finally {
      setImageGenLoading(false);
    }
  };

  const toggleTarget = (platform: PlatformId) => {
    setPost((p) => {
      const isOn = p.targets.includes(platform);
      const targets = isOn ? p.targets.filter((t) => t !== platform) : [...p.targets, platform];
      const perPlatform = { ...p.perPlatform };
      if (!isOn && !perPlatform[platform]) {
        const tpl = templates[platform];
        const tone = tones[0];
        perPlatform[platform] = {
          toneId: tone.id,
          length: tpl.defaultLength,
          opts: { ...tone.defaults },
          content: '',
        };
      }
      return { ...p, targets, perPlatform };
    });
  };

  const generateForPlatform = async (platform: PlatformId) => {
    const cfg = post.perPlatform[platform];
    if (!cfg) return;
    const tone = tones.find((t) => t.id === cfg.toneId);
    const template = templates[platform];
    const source = resolvedSource || post.title;
    if (!source) { alert('Renseignez une source.'); return; }
    if (!tone) return;
    setGenerating((g) => ({ ...g, [platform]: true }));
    try {
      const { system, user } = buildPrompt({ source, sourceTitle: post.title, platform, template, tone, length: cfg.length, opts: cfg.opts });
      const result = await callClaude(system, user);
      updatePerPlatform(platform, { content: result });
    } catch (e) {
      alert(`Erreur génération ${platform} : ${(e as Error).message}`);
    } finally {
      setGenerating((g) => ({ ...g, [platform]: false }));
    }
  };

  const copyContent = (platform: PlatformId) => {
    navigator.clipboard.writeText(post.perPlatform[platform]?.content || '');
  };

  const sourceFilled = !!resolvedSource;

  return (
    <div className="editor-view">
      <div className="editor-topbar">
        <button className="btn-ghost" onClick={onBack}>
          <ChevronRight size={14} style={{ transform: 'rotate(180deg)' }} /> Retour
        </button>
        <div className="editor-title-wrap">
          <input
            className="editor-title"
            placeholder="Titre de la publication…"
            value={post.title}
            onChange={(e) => update({ title: e.target.value })}
          />
        </div>
        <div className="editor-actions">
          <select className="status-select" value={post.status} onChange={(e) => {
            const newStatus = e.target.value as Post['status'];
            const patch: Partial<Post> = { status: newStatus };
            if (newStatus === 'publie') patch.publishedAt = Date.now();
            update(patch);
          }}>
            <option value="brouillon">Brouillon</option>
            <option value="valide">Validée</option>
            <option value="publie">Publiée</option>
            <option value="archive">Archivée</option>
          </select>
        </div>
      </div>

      <div className="step-rail">
        {[
          { n: 1, label: 'Source & visuel' },
          { n: 2, label: 'Cibles, paramètres & génération' },
        ].map((s) => (
          <button key={s.n} className={`step ${step === s.n ? 'step-on' : ''}`} onClick={() => setStep(s.n)}>
            <span className="step-num">{s.n}</span>
            <span className="step-label">{s.label}</span>
          </button>
        ))}
      </div>

      {step === 1 && (
        <SourceStep
          post={post}
          update={update}
          sourceFilled={sourceFilled}
          urlFetching={urlFetching}
          briefLoading={briefLoading}
          imageGenLoading={imageGenLoading}
          libraryImages={libraryImages}
          onGenerateBrief={generateImageBrief}
          onGenerateImage={generateImage}
          onImageUpload={handleImageUpload}
          onSelectLibraryImage={(img) => update({ imageData: img.data, imageMode: 'library' })}
        />
      )}

      {step === 2 && (
        <TargetsStep
          post={post}
          tones={tones}
          templates={templates}
          generating={generating}
          expandedParams={expandedParams}
          setExpandedParams={setExpandedParams}
          onToggleTarget={toggleTarget}
          onGenerateForPlatform={generateForPlatform}
          onCopy={copyContent}
          onUpdatePerPlatform={updatePerPlatform}
        />
      )}
    </div>
  );
}

/* ---- Step 1: Source & Image ---- */
interface SourceStepProps {
  post: Post;
  update: (patch: Partial<Post>) => void;
  sourceFilled: boolean;
  urlFetching: boolean;
  briefLoading: boolean;
  imageGenLoading: boolean;
  libraryImages: LibraryImage[];
  onGenerateBrief: () => void;
  onGenerateImage: () => void;
  onImageUpload: (file: File) => void;
  onSelectLibraryImage: (img: LibraryImage) => void;
}

function SourceStep({ post, update, sourceFilled, urlFetching, briefLoading, imageGenLoading, libraryImages, onGenerateBrief, onGenerateImage, onImageUpload, onSelectLibraryImage }: SourceStepProps) {
  const [showLibraryPicker, setShowLibraryPicker] = useState(false);
  return (
    <section className="panel">
      <div className="panel-grid">
        <div>
          <div className="source-header">
            <h2 className="section-title" style={{ margin: 0 }}>Source du contenu</h2>
            <div className="source-tabs">
              {([
                { id: 'text', label: 'Texte', icon: Type },
                { id: 'url', label: 'URL', icon: Link2 },
                { id: 'pdf', label: 'PDF', icon: FileText },
              ] as const).map((s) => (
                <button
                  key={s.id}
                  className={`source-tab ${post.sourceType === s.id ? 'on' : ''}`}
                  onClick={() => update({ sourceType: s.id })}
                >
                  <s.icon size={14} /> {s.label}
                </button>
              ))}
            </div>
          </div>

          {post.sourceType === 'text' && (
            <textarea
              className="textarea-big"
              placeholder="Collez ici votre texte source, article, notes…"
              value={post.sourceText}
              onChange={(e) => update({ sourceText: e.target.value })}
            />
          )}
          {post.sourceType === 'url' && (
            <>
              <input
                className="input-line"
                placeholder="https://…"
                value={post.sourceUrl}
                onChange={(e) => update({ sourceUrl: e.target.value })}
              />
              {urlFetching && (
                <div className="muted-tiny" style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Loader2 size={12} className="spin" /> Extraction du contenu en cours...
                </div>
              )}
              {!urlFetching && post.sourceUrl.trim() && sourceFilled && post.sourceType === 'url' && !post.sourceText && (
                <div className="muted-tiny" style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6, color: 'var(--success)' }}>
                  <Check size={12} /> Contenu extrait avec succes
                </div>
              )}
            </>
          )}
          {post.sourceType === 'pdf' && (
            <div className="pdf-zone">
              <input
                type="file"
                accept="application/pdf,text/plain"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const reader = new FileReader();
                  reader.onload = (ev) => update({ sourceText: ev.target?.result as string, sourceFileName: f.name });
                  reader.readAsText(f);
                }}
                style={{ display: 'none' }}
                id="pdf-input"
              />
              <label htmlFor="pdf-input" className="pdf-drop">
                <Upload size={20} />
                <span>{post.sourceFileName || 'Choisir un fichier PDF / TXT'}</span>
              </label>
              {post.sourceText && (
                <div className="muted-tiny" style={{ marginTop: 8 }}>
                  {post.sourceText.length} caractères chargés
                </div>
              )}
            </div>
          )}
        </div>

        <div>
          <h2 className="section-title">Visuel</h2>
          <div className="image-zone">
            {post.imageData ? (
              <div className="image-preview">
                <img src={post.imageData} alt="visuel" />
                <button className="image-remove" onClick={() => update({ imageData: null, imageMode: 'none' })}>
                  <X size={14} />
                </button>
              </div>
            ) : (
              <div className="image-placeholder"><ImageIcon size={28} /></div>
            )}
            <div className="image-actions">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) onImageUpload(f); }}
                style={{ display: 'none' }}
                id="img-input"
              />
              <label htmlFor="img-input" className="btn-secondary">
                <Upload size={14} /> Attacher une image
              </label>

              <button
                className="btn-secondary"
                onClick={() => setShowLibraryPicker(true)}
                disabled={libraryImages.length === 0}
              >
                <BookImage size={14} /> Bibliotheque ({libraryImages.length})
              </button>

              <div className="divider-or"><span>ou generer</span></div>
              <button className="btn-secondary" onClick={onGenerateBrief} disabled={briefLoading || !sourceFilled}>
                {briefLoading ? <Loader2 size={14} className="spin" /> : <Sparkles size={14} />}
                Brief depuis la source
              </button>
              <textarea
                className="textarea-small"
                placeholder="Brief d'illustration (anglais)…"
                value={post.imageBrief}
                onChange={(e) => update({ imageBrief: e.target.value })}
              />
              <button className="btn-primary" onClick={onGenerateImage} disabled={imageGenLoading || !post.imageBrief}>
                {imageGenLoading ? <Loader2 size={14} className="spin" /> : <ImageIcon size={14} />}
                Generer l'image
              </button>
            </div>

            {showLibraryPicker && (
              <div className="library-picker-overlay" onClick={() => setShowLibraryPicker(false)}>
                <div className="library-picker" onClick={(e) => e.stopPropagation()}>
                  <div className="library-picker-header">
                    <h3>Choisir dans la bibliotheque</h3>
                    <button className="icon-btn" onClick={() => setShowLibraryPicker(false)}>
                      <X size={16} />
                    </button>
                  </div>
                  <div className="library-picker-grid">
                    {libraryImages.map((img) => (
                      <button
                        key={img.id}
                        className="library-picker-item"
                        onClick={() => { onSelectLibraryImage(img); setShowLibraryPicker(false); }}
                      >
                        <img src={img.thumbnail || img.data} alt={img.name} />
                        <span className="library-picker-item-name">{img.name || 'Sans nom'}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---- Step 2: Targets & Generation ---- */
interface TargetsStepProps {
  post: Post;
  tones: Tone[];
  templates: TemplatesMap;
  generating: Record<string, boolean>;
  expandedParams: Record<string, boolean>;
  setExpandedParams: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  onToggleTarget: (p: PlatformId) => void;
  onGenerateForPlatform: (p: PlatformId) => void;
  onCopy: (p: PlatformId) => void;
  onUpdatePerPlatform: (p: PlatformId, patch: Partial<PlatformConfig>) => void;
}

function TargetsStep({
  post, tones, templates, generating, expandedParams, setExpandedParams,
  onToggleTarget, onGenerateForPlatform, onCopy, onUpdatePerPlatform,
}: TargetsStepProps) {
  return (
    <section className="panel">
      <h2 className="section-title">Sélection des cibles</h2>
      <p className="section-sub">Choisissez les plateformes pour cette publication.</p>
      <div className="target-grid">
        {(Object.entries(PLATFORM_META) as [PlatformId, typeof PLATFORM_META[PlatformId]][]).map(([id, meta]) => {
          const Icon = meta.icon;
          const active = post.targets.includes(id);
          return (
            <button key={id} className={`target-card ${active ? 'on' : ''}`} onClick={() => onToggleTarget(id)}>
              <div
                className="target-card-icon"
                style={{ color: meta.accent }}
              >
                <Icon size={44} />
              </div>
              <div className="target-card-name">{meta.name}</div>
              {active && <Check size={14} className="target-check" />}
            </button>
          );
        })}
      </div>

      {post.targets.length > 0 && (
        <>
          <div className="generate-bar" style={{ marginTop: 32 }}>
            <div>
              <h2 className="section-title" style={{ margin: 0 }}>Paramètres & édition</h2>
              <p className="section-sub" style={{ marginBottom: 0 }}>Paramètres repliables au-dessus de chaque éditeur.</p>
            </div>
          </div>

          <div
            className="columns"
            style={{ gridTemplateColumns: `repeat(${post.targets.length}, minmax(0, 1fr))` }}
          >
            {(['linkedin', 'x', 'instagram'] as PlatformId[]).filter((p) => post.targets.includes(p)).map((platform) => {
              const cfg = post.perPlatform[platform];
              if (!cfg) return null;
              const tone = tones.find((t) => t.id === cfg.toneId);
              const Icon = PLATFORM_META[platform].icon;
              const expanded = expandedParams[platform] ?? false;
              return (
                <div className="column" key={platform}>
                  <div className="column-header" style={{ borderTopColor: PLATFORM_META[platform].accent }}>
                    <div className="column-platform">
                      <Icon size={16} style={{ color: PLATFORM_META[platform].accent }} />
                      <span>{PLATFORM_META[platform].name}</span>
                    </div>
                    <div className="column-tone">{tone?.name}</div>
                  </div>

                  <button
                    className="params-toggle"
                    onClick={() => setExpandedParams((e) => ({ ...e, [platform]: !expanded }))}
                  >
                    <span className="params-toggle-left">
                      <Settings size={12} />
                      <span>Paramètres</span>
                      <span className="params-summary">
                        {tone?.name} · {cfg.length}{platform === 'x' ? ' car.' : ' mots'}
                        {cfg.opts.emojis ? ' · 😊' : ''}
                        {cfg.opts.hashtags ? ' · #' : ''}
                      </span>
                    </span>
                    <ChevronRight
                      size={14}
                      style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.2s ease' }}
                    />
                  </button>

                  {expanded && (
                    <div className="params-panel">
                      <InlinePlatformConfig
                        platform={platform}
                        config={cfg}
                        tones={tones}
                        template={templates[platform]}
                        onUpdate={(patch) => onUpdatePerPlatform(platform, patch)}
                      />
                    </div>
                  )}

                  <div className="column-actions">
                    <button
                      className="btn-small"
                      onClick={() => onGenerateForPlatform(platform)}
                      disabled={generating[platform]}
                    >
                      {generating[platform] ? <Loader2 size={12} className="spin" /> : <RefreshCw size={12} />}
                      {cfg.content ? 'Régénérer' : 'Générer'}
                    </button>
                    <button className="btn-small" onClick={() => onCopy(platform)} disabled={!cfg.content}>
                      <Copy size={12} /> Copier
                    </button>
                  </div>

                  <PlatformEditor
                    content={cfg.content}
                    onChange={(text) => onUpdatePerPlatform(platform, { content: text })}
                    platform={platform}
                    length={cfg.length}
                  />
                </div>
              );
            })}
          </div>
        </>
      )}

      {post.targets.length === 0 && (
        <div className="empty-inline" style={{ marginTop: 24 }}>
          Sélectionnez au moins une plateforme pour commencer.
        </div>
      )}

    </section>
  );
}


