import { supabase } from './supabase';
import type { Post, Tone, Template, LibraryImage } from './types';

// ── Posts ──────────────────────────────────────────────────────────────────

function rowToPost(r: Record<string, unknown>): Post {
  return {
    id: r.id as string,
    title: r.title as string,
    sourceType: r.source_type as Post['sourceType'],
    sourceText: r.source_text as string,
    sourceUrl: r.source_url as string,
    sourceFileName: r.source_file_name as string,
    imageMode: r.image_mode as Post['imageMode'],
    imageData: r.image_data as string,
    imagePrompt: r.image_prompt as string,
    imageBrief: r.image_brief as string,
    targets: r.targets as Post['targets'],
    perPlatform: r.per_platform as Post['perPlatform'],
    status: r.status as Post['status'],
    author: r.author as string,
    createdAt: r.created_at as number,
    updatedAt: r.updated_at as number,
    publishedAt: (r.published_at as number) ?? null,
  };
}

function postToRow(post: Post, userId: string) {
  return {
    id: post.id,
    user_id: userId,
    title: post.title,
    source_type: post.sourceType,
    source_text: post.sourceText,
    source_url: post.sourceUrl,
    source_file_name: post.sourceFileName,
    image_mode: post.imageMode,
    image_data: post.imageData,
    image_prompt: post.imagePrompt,
    image_brief: post.imageBrief,
    targets: post.targets,
    per_platform: post.perPlatform,
    status: post.status,
    author: post.author,
    created_at: post.createdAt,
    updated_at: post.updatedAt,
    published_at: post.publishedAt,
  };
}

export async function dbLoadPosts(): Promise<Post[]> {
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => rowToPost(r as Record<string, unknown>));
}

export async function dbUpsertPost(post: Post, userId: string): Promise<void> {
  const { error } = await supabase.from('posts').upsert(postToRow(post, userId));
  if (error) throw error;
}

export async function dbDeletePost(id: string): Promise<void> {
  const { error } = await supabase.from('posts').delete().eq('id', id);
  if (error) throw error;
}

// ── Tones ──────────────────────────────────────────────────────────────────

function rowToTone(r: Record<string, unknown>): Tone {
  return {
    id: r.id as string,
    name: r.name as string,
    icon: r.icon as string,
    color: r.color as string,
    systemPrompt: r.system_prompt as string,
    defaults: r.defaults as Tone['defaults'],
  };
}

function toneToRow(tone: Tone, userId: string) {
  return {
    id: tone.id,
    user_id: userId,
    name: tone.name,
    icon: tone.icon,
    color: tone.color,
    system_prompt: tone.systemPrompt,
    defaults: tone.defaults,
  };
}

export async function dbLoadTones(): Promise<Tone[]> {
  const { data, error } = await supabase.from('tones').select('*');
  if (error) throw error;
  return (data ?? []).map((r) => rowToTone(r as Record<string, unknown>));
}

export async function dbSaveTones(tones: Tone[], userId: string): Promise<void> {
  const { error: delErr } = await supabase.from('tones').delete().eq('user_id', userId);
  if (delErr) throw delErr;
  if (tones.length === 0) return;
  const { error } = await supabase.from('tones').insert(tones.map((t) => toneToRow(t, userId)));
  if (error) throw error;
}

// ── Templates ──────────────────────────────────────────────────────────────

function rowToTemplate(r: Record<string, unknown>): Template {
  return {
    id: r.id as string,
    name: r.name as string,
    structure: r.structure as string,
    instructions: r.instructions as string,
    minLength: r.min_length as number,
    maxLength: r.max_length as number,
    defaultLength: r.default_length as number,
    presets: r.presets as Template['presets'],
  };
}

function templateToRow(tmpl: Template, userId: string) {
  return {
    id: tmpl.id,
    user_id: userId,
    name: tmpl.name,
    structure: tmpl.structure,
    instructions: tmpl.instructions,
    min_length: tmpl.minLength,
    max_length: tmpl.maxLength,
    default_length: tmpl.defaultLength,
    presets: tmpl.presets,
  };
}

export async function dbLoadTemplates(): Promise<Template[]> {
  const { data, error } = await supabase.from('templates').select('*');
  if (error) throw error;
  return (data ?? []).map((r) => rowToTemplate(r as Record<string, unknown>));
}

export async function dbSaveTemplates(templates: Template[], userId: string): Promise<void> {
  const { error: delErr } = await supabase.from('templates').delete().eq('user_id', userId);
  if (delErr) throw delErr;
  if (templates.length === 0) return;
  const { error } = await supabase.from('templates').insert(templates.map((t) => templateToRow(t, userId)));
  if (error) throw error;
}

// ── User settings ──────────────────────────────────────────────────────────

export async function dbLoadSettings(userId: string): Promise<{ author: string; imagePrompt: string } | null> {
  const { data } = await supabase
    .from('user_settings')
    .select('author, image_prompt')
    .eq('user_id', userId)
    .maybeSingle();
  if (!data) return null;
  return { author: data.author as string, imagePrompt: data.image_prompt as string };
}

export async function dbSaveSettings(userId: string, author: string, imagePrompt: string): Promise<void> {
  const { error } = await supabase.from('user_settings').upsert({ user_id: userId, author, image_prompt: imagePrompt });
  if (error) throw error;
}

// ── Image Library ─────────────────────────────────────────────────────────

function rowToLibraryImage(r: Record<string, unknown>): LibraryImage {
  return {
    id: r.id as string,
    name: r.name as string,
    tags: (r.tags as string[]) ?? [],
    data: r.data as string,
    thumbnail: r.thumbnail as string,
    width: r.width as number,
    height: r.height as number,
    createdAt: new Date(r.created_at as string).getTime(),
  };
}

export async function dbLoadLibraryImages(): Promise<LibraryImage[]> {
  const { data, error } = await supabase
    .from('image_library')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => rowToLibraryImage(r as Record<string, unknown>));
}

export async function dbAddLibraryImage(userId: string, img: Omit<LibraryImage, 'id' | 'createdAt'>): Promise<LibraryImage> {
  const { data, error } = await supabase
    .from('image_library')
    .insert({
      user_id: userId,
      name: img.name,
      tags: img.tags,
      data: img.data,
      thumbnail: img.thumbnail,
      width: img.width,
      height: img.height,
    })
    .select()
    .single();
  if (error) throw error;
  return rowToLibraryImage(data as Record<string, unknown>);
}

export async function dbUpdateLibraryImage(id: string, patch: { name?: string; tags?: string[] }): Promise<void> {
  const { error } = await supabase.from('image_library').update(patch).eq('id', id);
  if (error) throw error;
}

export async function dbDeleteLibraryImage(id: string): Promise<void> {
  const { error } = await supabase.from('image_library').delete().eq('id', id);
  if (error) throw error;
}
