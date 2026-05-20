import {
  GraduationCap, Megaphone, BookOpen, Award, Coffee, Zap,
} from 'lucide-react';
import { LinkedinLogo, XLogo, InstagramLogo } from './PlatformIcons';
import type { Tone, TemplatesMap } from './types';

export const DEFAULT_TONES: Tone[] = [
  {
    id: 'scientifique',
    name: 'Scientifique',
    icon: 'GraduationCap',
    color: '#2d4a3e',
    systemPrompt: "Tu écris avec une rigueur scientifique. Faits, données chiffrées, vocabulaire précis. Pas d'hyperbole, pas de marketing speak. Cite les mécanismes, les ordres de grandeur. Ton neutre et factuel.",
    defaults: { emojis: false, hashtags: true, jargon: 'high' },
  },
  {
    id: 'marketing',
    name: 'Marketing',
    icon: 'Megaphone',
    color: '#b85450',
    systemPrompt: "Tu écris pour persuader. Bénéfices clients d'abord, formulations actives, verbes forts. Crée du désir sans tomber dans la caricature. Termine par un call-to-action subtil mais clair.",
    defaults: { emojis: true, hashtags: true, jargon: 'low' },
  },
  {
    id: 'storytelling',
    name: 'Storytelling',
    icon: 'BookOpen',
    color: '#8b6f47',
    systemPrompt: "Tu racontes une histoire. Pose une scène, un personnage ou un moment. Tension narrative, détails sensoriels, arc qui mène à un insight. Style littéraire mais accessible.",
    defaults: { emojis: false, hashtags: false, jargon: 'low' },
  },
  {
    id: 'expert',
    name: 'Expert',
    icon: 'Award',
    color: '#3a4a6b',
    systemPrompt: "Tu écris en autorité de domaine. Position tranchée, prise de recul, références implicites au métier. Ton posé, pas démonstratif. Le lecteur sent que tu maîtrises sans que tu l'expliques.",
    defaults: { emojis: false, hashtags: true, jargon: 'high' },
  },
  {
    id: 'decontracte',
    name: 'Décontracté',
    icon: 'Coffee',
    color: '#c08552',
    systemPrompt: "Tu écris comme tu parlerais à un ami autour d'un café. Phrases courtes, registre familier mais propre, un peu d'auto-dérision possible. Pas de jargon, pas de posture.",
    defaults: { emojis: true, hashtags: false, jargon: 'low' },
  },
  {
    id: 'punchy',
    name: 'Punchy',
    icon: 'Zap',
    color: '#a8341f',
    systemPrompt: "Tu vas droit au but. Phrases courtes. Une idée par ligne. Ruptures de rythme. Tu provoques la réaction. Pas de remplissage, pas de modalisateurs (« peut-être », « je pense »).",
    defaults: { emojis: false, hashtags: true, jargon: 'low' },
  },
];

export const DEFAULT_TEMPLATES: TemplatesMap = {
  linkedin: {
    name: 'LinkedIn',
    structure: 'Accroche (1-2 lignes) → Corps argumenté (3-5 paragraphes courts, espacés) → CTA → Hashtags (3-5)',
    defaultLength: 220,
    minLength: 80,
    maxLength: 600,
    presets: { court: 120, moyen: 220, long: 400 },
    instructions: "Format LinkedIn natif. Première ligne doit donner envie de cliquer sur 'voir plus'. Pas de liens externes en début de texte (l'algorithme les pénalise). Aération avec sauts de ligne fréquents. Hashtags en fin uniquement.",
  },
  x: {
    name: 'X (Twitter)',
    structure: 'Post unique (≤280 car.) OU thread numéroté (1/n, 2/n…). Première phrase = hook absolu.',
    defaultLength: 50,
    minLength: 20,
    maxLength: 280,
    presets: { court: 40, moyen: 80, long: 200 },
    instructions: "Compte les caractères, pas les mots. Si le contenu dépasse 280 caractères, structure en thread numéroté. Hook violent en première phrase. Pas de remplissage. Hashtags : 1 ou 2 maximum, placés naturellement dans la phrase.",
  },
  instagram: {
    name: 'Instagram',
    structure: "Hook (première ligne) → Corps narratif (avec sauts de ligne et émojis si tone le permet) → CTA → Bloc hashtags (jusqu'à 15-20)",
    defaultLength: 180,
    minLength: 50,
    maxLength: 500,
    presets: { court: 80, moyen: 180, long: 350 },
    instructions: "Légende Instagram. Première ligne = hook avant le 'voir plus'. Style plus chaleureux, visuel. Bloc de hashtags en fin de post séparé par quelques sauts de ligne ou points.",
  },
};

export const PLATFORM_META = {
  linkedin: { name: 'LinkedIn', icon: LinkedinLogo, accent: '#0a66c2' },
  x: { name: 'X', icon: XLogo, accent: '#0f0f0f' },
  instagram: { name: 'Instagram', icon: InstagramLogo, accent: '#c13584' },
} as const;

export const DEFAULT_IMAGE_PROMPT = `Create one square editorial still-life photograph for Instagram, 1080x1080.

Subject requirements:
- Only inanimate objects, textures, architectural elements, or natural landscapes
- Zero humans, zero hands, zero fingers, zero body parts, zero silhouettes of people
- Objects arranged on surfaces, floating, or in natural environments

Style:
- High-end editorial still-life photography
- Feels like Kinfolk / Cereal magazine aesthetic
- Asymmetric composition with intentional negative space
- Palette: black #121212, white, warm cherrywood #B88B63 accent
- Natural directional lighting, shallow depth of field
- Clean, minimal, sophisticated

Content: {message}

Output: a single photographic image with absolutely zero text, zero letters, zero typography, zero logos embedded in the composition.`;

export const TONE_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  GraduationCap,
  Megaphone,
  BookOpen,
  Award,
  Coffee,
  Zap,
};
