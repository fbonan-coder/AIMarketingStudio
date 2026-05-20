import { useState, useRef } from 'react';
import { Plus, CreditCard as Edit3, Check, Trash2, RotateCcw, X, Upload, Image as ImageIcon, Tag } from 'lucide-react';
import { PLATFORM_META, TONE_ICONS, DEFAULT_IMAGE_PROMPT } from '../constants';
import type { Tone, TemplatesMap, LibraryImage } from '../types';

interface ConfigViewProps {
  tones: Tone[];
  setTones: React.Dispatch<React.SetStateAction<Tone[]>>;
  templates: TemplatesMap;
  setTemplates: React.Dispatch<React.SetStateAction<TemplatesMap>>;
  imagePrompt: string;
  setImagePrompt: React.Dispatch<React.SetStateAction<string>>;
  libraryImages: LibraryImage[];
  onAddLibraryImage: (img: Omit<LibraryImage, 'id' | 'createdAt'>) => Promise<void>;
  onUpdateLibraryImage: (id: string, patch: { name?: string; tags?: string[] }) => Promise<void>;
  onDeleteLibraryImage: (id: string) => Promise<void>;
  onClose: () => void;
}

export default function ConfigView({ tones, setTones, templates, setTemplates, imagePrompt, setImagePrompt, libraryImages, onAddLibraryImage, onUpdateLibraryImage, onDeleteLibraryImage, onClose }: ConfigViewProps) {
  const [tab, setTab] = useState<'tones' | 'templates' | 'image' | 'library'>('tones');

  return (
    <div className="config-view">
      <div className="config-modal-header">
        <div>
          <h1 className="page-title" style={{ fontSize: 26 }}>Configuration</h1>
          <p className="page-sub">Tones of voice, templates de plateforme et génération d'image.</p>
        </div>
        <button className="modal-close-btn" onClick={onClose} title="Fermer">
          <X size={18} />
        </button>
      </div>
      <div className="config-tabs">
        <button className={`config-tab ${tab === 'tones' ? 'on' : ''}`} onClick={() => setTab('tones')}>
          Tones of Voice
        </button>
        <button className={`config-tab ${tab === 'templates' ? 'on' : ''}`} onClick={() => setTab('templates')}>
          Templates plateforme
        </button>
        <button className={`config-tab ${tab === 'image' ? 'on' : ''}`} onClick={() => setTab('image')}>
          Prompt image
        </button>
        <button className={`config-tab ${tab === 'library' ? 'on' : ''}`} onClick={() => setTab('library')}>
          Bibliotheque
        </button>
      </div>
      <div className="config-body">
        {tab === 'tones' && <TonesConfig tones={tones} setTones={setTones} />}
        {tab === 'templates' && <TemplatesConfig templates={templates} setTemplates={setTemplates} />}
        {tab === 'image' && <ImagePromptConfig imagePrompt={imagePrompt} setImagePrompt={setImagePrompt} />}
        {tab === 'library' && (
          <ImageLibraryConfig
            images={libraryImages}
            onAdd={onAddLibraryImage}
            onUpdate={onUpdateLibraryImage}
            onDelete={onDeleteLibraryImage}
          />
        )}
      </div>
    </div>
  );
}

/* ---- Tones ---- */
function TonesConfig({ tones, setTones }: Pick<ConfigViewProps, 'tones' | 'setTones'>) {
  const [editingId, setEditingId] = useState<string | null>(null);

  const updateTone = (id: string, patch: Partial<Tone>) =>
    setTones((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));

  const addTone = () => {
    const id = 'custom-' + Date.now();
    setTones((prev) => [...prev, {
      id, name: 'Nouveau tone', icon: 'Award', color: '#3a4a6b',
      systemPrompt: '', defaults: { emojis: false, hashtags: true, jargon: 'medium' },
    }]);
    setEditingId(id);
  };

  const deleteTone = (id: string) => {
    if (!confirm('Supprimer ce tone ?')) return;
    setTones((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
        <button className="btn-primary" onClick={addTone}><Plus size={14} /> Nouveau tone</button>
      </div>
      <div className="tone-stack">
        {tones.map((tone) => {
          const TIcon = TONE_ICONS[tone.icon] || TONE_ICONS['Award'];
          const editing = editingId === tone.id;
          return (
            <div className="tone-card" key={tone.id}>
              <div className="tone-card-header">
                <div className="tone-card-name">
                  <span className="tone-card-bullet" style={{ background: tone.color }}>
                    <TIcon size={13} />
                  </span>
                  {editing ? (
                    <input
                      className="inline-input"
                      value={tone.name}
                      onChange={(e) => updateTone(tone.id, { name: e.target.value })}
                    />
                  ) : (
                    <span>{tone.name}</span>
                  )}
                </div>
                <div className="tone-card-actions">
                  <button className="icon-btn" onClick={() => setEditingId(editing ? null : tone.id)}>
                    {editing ? <Check size={13} /> : <Edit3 size={13} />}
                  </button>
                  <button className="icon-btn" onClick={() => deleteTone(tone.id)}><Trash2 size={13} /></button>
                </div>
              </div>
              {editing ? (
                <div className="tone-edit">
                  <label className="pc-label">Prompt système</label>
                  <textarea
                    className="textarea-small"
                    style={{ minHeight: 120 }}
                    value={tone.systemPrompt}
                    onChange={(e) => updateTone(tone.id, { systemPrompt: e.target.value })}
                  />
                  <div className="tone-edit-row">
                    <div>
                      <label className="pc-label">Icône</label>
                      <select
                        className="status-select"
                        value={tone.icon}
                        onChange={(e) => updateTone(tone.id, { icon: e.target.value })}
                      >
                        {Object.keys(TONE_ICONS).map((k) => <option key={k} value={k}>{k}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="pc-label">Couleur</label>
                      <input
                        type="color"
                        value={tone.color}
                        onChange={(e) => updateTone(tone.id, { color: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="tone-edit-row">
                    <label className="opt-toggle">
                      <input
                        type="checkbox"
                        checked={tone.defaults.emojis}
                        onChange={(e) => updateTone(tone.id, { defaults: { ...tone.defaults, emojis: e.target.checked } })}
                      />
                      Emojis par défaut
                    </label>
                    <label className="opt-toggle">
                      <input
                        type="checkbox"
                        checked={tone.defaults.hashtags}
                        onChange={(e) => updateTone(tone.id, { defaults: { ...tone.defaults, hashtags: e.target.checked } })}
                      />
                      Hashtags par défaut
                    </label>
                    <div className="opt-jargon">
                      <span className="muted-tiny">Jargon :</span>
                      {(['low', 'medium', 'high'] as const).map((j) => (
                        <button
                          key={j}
                          className={`jchip ${tone.defaults.jargon === j ? 'on' : ''}`}
                          onClick={() => updateTone(tone.id, { defaults: { ...tone.defaults, jargon: j } })}
                        >
                          {j === 'low' ? 'Bas' : j === 'medium' ? 'Moyen' : 'Élevé'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="tone-card-preview">
                  {tone.systemPrompt.slice(0, 200) || <em className="muted">Aucun prompt configuré.</em>}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---- Image Prompt ---- */
function ImagePromptConfig({ imagePrompt, setImagePrompt }: { imagePrompt: string; setImagePrompt: React.Dispatch<React.SetStateAction<string>> }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <p className="pc-label" style={{ marginBottom: 4 }}>Prompt de génération · Nano Banana</p>
          <p className="muted" style={{ fontSize: 11 }}>
            Utilisez <code style={{ background: 'rgba(255,255,255,0.06)', padding: '1px 5px', borderRadius: 3 }}>{'{message}'}</code> pour insérer le brief généré depuis la source.
          </p>
        </div>
        <button
          className="btn-secondary"
          style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          onClick={() => { if (confirm('Restaurer le prompt par défaut ?')) setImagePrompt(DEFAULT_IMAGE_PROMPT); }}
        >
          <RotateCcw size={13} /> Restaurer
        </button>
      </div>
      <textarea
        className="textarea-small"
        style={{ minHeight: 420, fontFamily: 'monospace', fontSize: 12, lineHeight: 1.6 }}
        value={imagePrompt}
        onChange={(e) => setImagePrompt(e.target.value)}
        spellCheck={false}
      />
    </div>
  );
}

/* ---- Image Library ---- */
interface ImageLibraryConfigProps {
  images: LibraryImage[];
  onAdd: (img: Omit<LibraryImage, 'id' | 'createdAt'>) => Promise<void>;
  onUpdate: (id: string, patch: { name?: string; tags?: string[] }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

function ImageLibraryConfig({ images, onAdd, onUpdate, onDelete }: ImageLibraryConfigProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [tagInput, setTagInput] = useState('');

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      for (const file of Array.from(files)) {
        if (!file.type.startsWith('image/')) continue;
        const dataUri = await fileToDataUri(file);
        const { width, height } = await getImageDimensions(dataUri);
        const thumbnail = await createThumbnail(dataUri, 200);
        await onAdd({
          name: file.name.replace(/\.[^.]+$/, ''),
          tags: [],
          data: dataUri,
          thumbnail,
          width,
          height,
        });
      }
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm('Supprimer cette image de la bibliotheque ?')) return;
    onDelete(id);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <p className="pc-label" style={{ marginBottom: 4 }}>Bibliotheque d'images</p>
          <p className="muted" style={{ fontSize: 11 }}>
            {images.length} image{images.length !== 1 ? 's' : ''} enregistree{images.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            style={{ display: 'none' }}
            onChange={(e) => handleUpload(e.target.files)}
          />
          <button
            className="btn-primary"
            onClick={() => fileRef.current?.click()}
            disabled={uploading}
          >
            <Upload size={14} /> {uploading ? 'Import...' : 'Ajouter des images'}
          </button>
        </div>
      </div>

      {images.length === 0 ? (
        <div className="empty-inline" style={{ padding: '48px 0', textAlign: 'center' }}>
          <ImageIcon size={32} style={{ opacity: 0.3, marginBottom: 12 }} />
          <p>Aucune image dans la bibliotheque.</p>
          <p className="muted" style={{ fontSize: 12 }}>Importez des images pour les reutiliser dans vos publications.</p>
        </div>
      ) : (
        <div className="library-grid">
          {images.map((img) => {
            const isEditing = editingId === img.id;
            return (
              <div key={img.id} className="library-card">
                <div className="library-card-img">
                  <img src={img.thumbnail || img.data} alt={img.name} />
                </div>
                <div className="library-card-info">
                  {isEditing ? (
                    <div className="library-card-edit">
                      <input
                        className="inline-input"
                        value={img.name}
                        onChange={(e) => onUpdate(img.id, { name: e.target.value })}
                        placeholder="Nom..."
                      />
                      <div className="library-tags-edit">
                        <div className="library-tags-list">
                          {img.tags.map((tag, i) => (
                            <span key={i} className="library-tag">
                              {tag}
                              <button onClick={() => onUpdate(img.id, { tags: img.tags.filter((_, j) => j !== i) })}>
                                <X size={10} />
                              </button>
                            </span>
                          ))}
                        </div>
                        <div style={{ display: 'flex', gap: 4 }}>
                          <input
                            className="inline-input"
                            placeholder="Ajouter un tag..."
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && tagInput.trim()) {
                                onUpdate(img.id, { tags: [...img.tags, tagInput.trim()] });
                                setTagInput('');
                              }
                            }}
                            style={{ flex: 1, fontSize: 11 }}
                          />
                        </div>
                      </div>
                      <button className="icon-btn" onClick={() => setEditingId(null)}>
                        <Check size={13} />
                      </button>
                    </div>
                  ) : (
                    <div className="library-card-row">
                      <div className="library-card-meta">
                        <span className="library-card-name">{img.name || 'Sans nom'}</span>
                        {img.tags.length > 0 && (
                          <span className="library-card-tags">
                            <Tag size={10} /> {img.tags.join(', ')}
                          </span>
                        )}
                      </div>
                      <div className="library-card-actions">
                        <button className="icon-btn" onClick={() => { setEditingId(img.id); setTagInput(''); }}>
                          <Edit3 size={13} />
                        </button>
                        <button className="icon-btn" onClick={() => handleDelete(img.id)}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function fileToDataUri(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function getImageDimensions(src: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = src;
  });
}

function createThumbnail(src: string, maxSize: number): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ratio = Math.min(maxSize / img.naturalWidth, maxSize / img.naturalHeight);
      canvas.width = img.naturalWidth * ratio;
      canvas.height = img.naturalHeight * ratio;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.7));
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
}

/* ---- Templates ---- */
function TemplatesConfig({ templates, setTemplates }: Pick<ConfigViewProps, 'templates' | 'setTemplates'>) {
  const updateTemplate = (platform: keyof TemplatesMap, patch: Partial<TemplatesMap[typeof platform]>) =>
    setTemplates((prev) => ({ ...prev, [platform]: { ...prev[platform], ...patch } }));

  const updatePreset = (platform: keyof TemplatesMap, key: string, val: number) =>
    setTemplates((prev) => ({
      ...prev,
      [platform]: { ...prev[platform], presets: { ...prev[platform].presets, [key]: val } },
    }));

  return (
    <div className="template-stack">
      {(Object.entries(templates) as [keyof TemplatesMap, TemplatesMap[keyof TemplatesMap]][]).map(([id, tpl]) => {
        const Icon = PLATFORM_META[id].icon;
        return (
          <div className="template-card" key={id}>
            <div className="template-header" style={{ borderLeftColor: PLATFORM_META[id].accent }}>
              <Icon size={18} style={{ color: PLATFORM_META[id].accent }} />
              <span className="template-name">{tpl.name}</span>
            </div>
            <div className="template-body">
              <label className="pc-label">Structure attendue</label>
              <input
                className="input-line"
                value={tpl.structure}
                onChange={(e) => updateTemplate(id, { structure: e.target.value })}
              />
              <label className="pc-label" style={{ marginTop: 14 }}>Instructions spécifiques</label>
              <textarea
                className="textarea-small"
                value={tpl.instructions}
                onChange={(e) => updateTemplate(id, { instructions: e.target.value })}
              />
              <div className="preset-grid">
                {[
                  { label: 'Court', key: 'court', value: tpl.presets.court },
                  { label: 'Moyen', key: 'moyen', value: tpl.presets.moyen },
                  { label: 'Long', key: 'long', value: tpl.presets.long },
                  { label: 'Défaut', key: 'defaultLength', value: tpl.defaultLength },
                  { label: 'Min', key: 'minLength', value: tpl.minLength },
                  { label: 'Max', key: 'maxLength', value: tpl.maxLength },
                ].map(({ label, key, value }) => (
                  <div key={key}>
                    <label className="pc-label">{label}</label>
                    <input
                      type="number"
                      className="num-input"
                      value={value}
                      onChange={(e) => {
                        const v = parseInt(e.target.value, 10) || 0;
                        if (key === 'court' || key === 'moyen' || key === 'long') {
                          updatePreset(id, key, v);
                        } else {
                          updateTemplate(id, { [key]: v } as Partial<typeof tpl>);
                        }
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
