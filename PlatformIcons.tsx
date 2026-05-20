import { useState, useEffect, useRef } from 'react';
import { Settings, User, Loader2, LogOut } from 'lucide-react';
import { DEFAULT_TONES, DEFAULT_TEMPLATES, DEFAULT_IMAGE_PROMPT } from './constants';
import { useAuth } from './AuthContext';
import {
  dbLoadPosts, dbUpsertPost, dbDeletePost,
  dbLoadTones, dbSaveTones,
  dbLoadTemplates, dbSaveTemplates,
  dbLoadSettings, dbSaveSettings,
  dbLoadLibraryImages, dbAddLibraryImage, dbUpdateLibraryImage, dbDeleteLibraryImage,
} from './db';
import Styles from './components/Styles';
import { ListView } from './components/ListView';
import EditorView from './components/EditorView';
import ConfigView from './components/ConfigView';
import type { Post, Tone, TemplatesMap, PostStatus, LibraryImage } from './types';

type View = 'list' | 'editor';

export default function MarketingStudio() {
  const { user, loading: authLoading, signOut } = useAuth();
  const [view, setView] = useState<View>('list');
  const [configOpen, setConfigOpen] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [tones, setTones] = useState<Tone[]>(DEFAULT_TONES);
  const [templates, setTemplates] = useState<TemplatesMap>(DEFAULT_TEMPLATES);
  const [author, setAuthor] = useState('');
  const [imagePrompt, setImagePrompt] = useState(DEFAULT_IMAGE_PROMPT);
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [libraryImages, setLibraryImages] = useState<LibraryImage[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load data from Supabase when user logs in
  useEffect(() => {
    if (!user) { setLoaded(false); return; }
    (async () => {
      try {
        const [p, t, tpl, settings, lib] = await Promise.all([
          dbLoadPosts(),
          dbLoadTones(),
          dbLoadTemplates(),
          dbLoadSettings(user.id),
          dbLoadLibraryImages(),
        ]);
        setPosts(p);
        setTones(t.length ? t : DEFAULT_TONES);
        setTemplates(tpl.length ? Object.fromEntries(tpl.map((x) => [x.id, x])) as TemplatesMap : DEFAULT_TEMPLATES);
        setAuthor(settings?.author ?? user.email?.split('@')[0] ?? '');
        setImagePrompt(settings?.imagePrompt || DEFAULT_IMAGE_PROMPT);
        setLibraryImages(lib);
      } catch (e) {
        console.warn('Supabase unavailable, using defaults', e);
        setAuthor(user.email?.split('@')[0] ?? '');
      }
      setLoaded(true);
    })();
  }, [user]);

  // Persist settings debounced
  const settingsTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!loaded || !user) return;
    if (settingsTimer.current) clearTimeout(settingsTimer.current);
    settingsTimer.current = setTimeout(() => {
      dbSaveSettings(user.id, author, imagePrompt).catch(console.error);
    }, 600);
  }, [author, imagePrompt, loaded, user]);

  // Persist tones debounced
  const tonesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!loaded || !user) return;
    if (tonesTimer.current) clearTimeout(tonesTimer.current);
    tonesTimer.current = setTimeout(() => {
      dbSaveTones(tones, user.id).catch(console.error);
    }, 600);
  }, [tones, loaded, user]);

  // Persist templates debounced
  const templatesTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!loaded || !user) return;
    if (templatesTimer.current) clearTimeout(templatesTimer.current);
    templatesTimer.current = setTimeout(() => {
      dbSaveTemplates(Object.values(templates), user.id).catch(console.error);
    }, 600);
  }, [templates, loaded, user]);

  const openNew = () => {
    const post: Post = {
      id: crypto.randomUUID(),
      title: '',
      sourceType: 'text',
      sourceText: '',
      sourceUrl: '',
      sourceFileName: '',
      imageMode: 'none',
      imageData: null,
      imagePrompt: '',
      imageBrief: '',
      targets: [],
      perPlatform: {},
      status: 'brouillon',
      author,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      publishedAt: null,
    };
    setCurrentPost(post);
    setView('editor');
  };

  const openExisting = (post: Post) => {
    setCurrentPost(post);
    setView('editor');
  };

  const savePost = (post: Post) => {
    if (!user) return;
    const updated = { ...post, updatedAt: Date.now() };
    setPosts((prev) => {
      const idx = prev.findIndex((p) => p.id === updated.id);
      if (idx === -1) return [updated, ...prev];
      const next = [...prev];
      next[idx] = updated;
      return next;
    });
    dbUpsertPost(updated, user.id).catch(() => {});
  };

  const changePostStatus = (id: string, newStatus: PostStatus) => {
    if (!user) return;
    setPosts((prev) => prev.map((p) => {
      if (p.id !== id) return p;
      const updated = {
        ...p,
        status: newStatus,
        updatedAt: Date.now(),
        publishedAt: newStatus === 'publie' ? Date.now() : (p.publishedAt ?? null),
      };
      dbUpsertPost(updated, user.id).catch(console.error);
      return updated;
    }));
  };

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    if (currentPost?.id === id) setView('list');
    dbDeletePost(id).catch(console.error);
  };

  const addLibraryImage = async (img: Omit<LibraryImage, 'id' | 'createdAt'>) => {
    if (!user) return;
    try {
      const saved = await dbAddLibraryImage(user.id, img);
      setLibraryImages((prev) => [saved, ...prev]);
    } catch (e) {
      console.warn('DB unavailable, saving image locally only', e);
      const local: LibraryImage = { ...img, id: crypto.randomUUID(), createdAt: Date.now() };
      setLibraryImages((prev) => [local, ...prev]);
    }
  };

  const updateLibraryImage = async (id: string, patch: { name?: string; tags?: string[] }) => {
    try { await dbUpdateLibraryImage(id, patch); } catch (e) { console.warn('DB unavailable', e); }
    setLibraryImages((prev) => prev.map((img) => img.id === id ? { ...img, ...patch } : img));
  };

  const deleteLibraryImage = async (id: string) => {
    try { await dbDeleteLibraryImage(id); } catch (e) { console.warn('DB unavailable', e); }
    setLibraryImages((prev) => prev.filter((img) => img.id !== id));
  };

  // Close config modal on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') setConfigOpen(false); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);


  if (authLoading || (user && !loaded)) {
    return <div className="boot"><Loader2 className="spin" size={20} /> Chargement…</div>;
  }

  return (
    <div className="app">
      <Styles />
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">M</div>
          <div className="brand-text">
            <div className="brand-name">Marketing Studio</div>
            <div className="brand-sub">Multi-canal · Claude Opus 4.7</div>
          </div>
        </div>
        <div className="topbar-right">
          <button className={`navbtn ${configOpen ? 'on' : ''}`} onClick={() => setConfigOpen(true)}>
            <Settings size={14} /> Configuration
          </button>
          <div className="author-tag">
            <User size={13} />
            <input
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="author-input"
            />
            <button onClick={() => signOut()} title="Déconnexion" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'var(--ink-mute)', display: 'flex', alignItems: 'center' }}>
              <LogOut size={13} />
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        {view === 'list' && (
          <ListView
            posts={posts}
            onNew={openNew}
            onOpen={openExisting}
            onDelete={deletePost}
            onStatusChange={changePostStatus}
          />
        )}
        {view === 'editor' && currentPost && (
          <EditorView
            key={currentPost.id}
            post={currentPost}
            tones={tones}
            templates={templates}
            imagePrompt={imagePrompt}
            libraryImages={libraryImages}
            onSave={savePost}
            onDelete={deletePost}
            onBack={() => setView('list')}
          />
        )}
      </main>

      {configOpen && (
        <div className="modal-overlay" onClick={() => setConfigOpen(false)}>
          <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
            <ConfigView
              tones={tones}
              setTones={setTones}
              templates={templates}
              setTemplates={setTemplates}
              imagePrompt={imagePrompt}
              setImagePrompt={setImagePrompt}
              libraryImages={libraryImages}
              onAddLibraryImage={addLibraryImage}
              onUpdateLibraryImage={updateLibraryImage}
              onDeleteLibraryImage={deleteLibraryImage}
              onClose={() => setConfigOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
