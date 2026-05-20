export type SourceType = 'text' | 'url' | 'pdf';
export type ImageMode = 'none' | 'attach' | 'generate' | 'library';

export interface LibraryImage {
  id: string;
  name: string;
  tags: string[];
  data: string;
  thumbnail: string;
  width: number;
  height: number;
  createdAt: number;
}
export type PostStatus = 'brouillon' | 'valide' | 'publie' | 'archive';
export type PlatformId = 'linkedin' | 'x' | 'instagram';
export type JargonLevel = 'low' | 'medium' | 'high';

export interface ToneDefaults {
  emojis: boolean;
  hashtags: boolean;
  jargon: JargonLevel;
}

export interface Tone {
  id: string;
  name: string;
  icon: string;
  color: string;
  systemPrompt: string;
  defaults: ToneDefaults;
}

export interface TemplatePresets {
  court: number;
  moyen: number;
  long: number;
}

export interface Template {
  name: string;
  structure: string;
  defaultLength: number;
  minLength: number;
  maxLength: number;
  presets: TemplatePresets;
  instructions: string;
}

export interface PlatformConfig {
  toneId: string;
  length: number;
  opts: ToneDefaults;
  content: string;
}

export interface Post {
  id: string;
  title: string;
  sourceType: SourceType;
  sourceText: string;
  sourceUrl: string;
  sourceFileName: string;
  imageMode: ImageMode;
  imageData: string | null;
  imagePrompt: string;
  imageBrief: string;
  targets: PlatformId[];
  perPlatform: Partial<Record<PlatformId, PlatformConfig>>;
  status: PostStatus;
  author: string;
  createdAt: number;
  updatedAt: number;
  publishedAt: number | null;
}

export type TemplatesMap = Record<PlatformId, Template>;
