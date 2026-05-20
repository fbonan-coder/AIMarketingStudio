import type { Tone, Template, ToneDefaults } from './types';

const PROXY_BASE = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ai-proxy`;
const PROXY_HEADERS = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
};

export async function callClaude(systemPrompt: string, userPrompt: string): Promise<string> {
  const response = await fetch(`${PROXY_BASE}/claude`, {
    method: 'POST',
    headers: PROXY_HEADERS,
    body: JSON.stringify({
      model: 'claude-opus-4-5',
      max_tokens: 1500,
      system: systemPrompt,
      messages: [{ role: 'user', content: userPrompt }],
    }),
  });
  if (!response.ok) {
    const t = await response.text();
    throw new Error(`API error: ${response.status} ${t}`);
  }
  const data = await response.json();
  const blocks: Array<{ type: string; text: string }> = data?.content ?? [];
  return blocks
    .filter((b) => b.type === 'text')
    .map((b) => b.text)
    .join('\n')
    .trim();
}

export async function callImagen(prompt: string, aspectRatio = '1:1'): Promise<string> {
  const response = await fetch(`${PROXY_BASE}/imagen`, {
    method: 'POST',
    headers: PROXY_HEADERS,
    body: JSON.stringify({ prompt, aspectRatio }),
  });
  if (!response.ok) {
    const t = await response.text();
    throw new Error(`Imagen error: ${response.status} ${t}`);
  }
  const data = await response.json();
  if (!data.imageBytes) throw new Error('Aucune image retournée');
  return `data:image/png;base64,${data.imageBytes}`;
}

export async function fetchUrlContent(url: string): Promise<string> {
  const response = await fetch(`${PROXY_BASE}/fetch-url`, {
    method: 'POST',
    headers: PROXY_HEADERS,
    body: JSON.stringify({ url }),
  });
  if (!response.ok) {
    const t = await response.text();
    throw new Error(`Fetch URL error: ${response.status} ${t}`);
  }
  const data = await response.json();
  return data.text || '';
}

interface BuildPromptArgs {
  source: string;
  sourceTitle: string;
  platform: string;
  template: Template;
  tone: Tone;
  length: number;
  opts: ToneDefaults;
}

export function buildPrompt({ source, sourceTitle, platform, template, tone, length, opts }: BuildPromptArgs) {
  const platformBlock = `PLATEFORME : ${template.name}
STRUCTURE ATTENDUE : ${template.structure}
INSTRUCTIONS PLATEFORME : ${template.instructions}`;

  const params = [
    `Longueur cible : environ ${length} ${platform === 'x' ? 'caractères' : 'mots'}`,
    `Emojis : ${opts.emojis ? 'oui, avec parcimonie' : 'non'}`,
    `Hashtags : ${opts.hashtags ? 'oui, pertinents et ciblés' : 'non'}`,
    `Niveau de jargon : ${opts.jargon === 'high' ? 'technique assumé' : opts.jargon === 'medium' ? 'modéré' : 'accessible, peu de jargon'}`,
  ].join('\n');

  const system = `${tone.systemPrompt}

Tu produis du contenu pour une publication sur les réseaux sociaux. Respecte scrupuleusement la plateforme cible et son format natif.`;

  const user = `${platformBlock}

PARAMÈTRES DE CE POST :
${params}

${sourceTitle ? `TITRE / SUJET : ${sourceTitle}\n\n` : ''}SOURCE À REFORMULER :
"""
${source}
"""

Génère uniquement le texte du post final, prêt à publier. Pas de commentaire méta, pas de "Voici votre post :", pas de guillemets autour. Juste le post.`;

  return { system, user };
}

export function buildTitlePrompt(source: string) {
  return {
    system: "Tu es rédacteur. À partir d'un texte source, génère un titre court et percutant (5 à 8 mots maximum) pour une publication. Réponds uniquement avec le titre, sans ponctuation finale, sans guillemets, sans commentaire.",
    user: `SOURCE :\n"""\n${source.slice(0, 800)}\n"""\n\nGénère le titre.`,
  };
}

export function buildImageBriefPrompt(source: string, title: string) {
  return {
    system: `Tu es directeur artistique. À partir d'un texte source, tu écris un brief d'illustration en anglais, en 2 phrases concises, décrivant une image éditoriale photoréaliste qui illustre le sujet de façon métaphorique et élégante.

RÈGLES STRICTES pour le brief :
- JAMAIS de personnes, mains, doigts, bras, silhouettes humaines ou parties du corps
- JAMAIS de verbes impliquant une action humaine (holding, reaching, grasping, presenting)
- Privilégie : objets seuls, natures mortes, paysages, textures, compositions abstraites, jeux de lumière, architecture, éléments naturels
- Style : photographie éditoriale still-life ou paysage, lumière naturelle, composition épurée
- Pas de texte dans l'image, pas de logo`,
    user: `${title ? `TITRE : ${title}\n\n` : ''}SOURCE :\n"""\n${source.slice(0, 3000)}\n"""\n\nÉcris le brief d'illustration en anglais, 2 phrases maximum. Rappel : aucun humain, aucune main, uniquement des objets ou scènes.`,
  };
}
