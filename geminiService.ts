import { GoogleGenAI, Type } from '@google/genai';
import { CURATED_NAMES } from '../data/curatedNames';
import { NameItem } from '../types';

export interface GenerateOptions {
  origin?: string;
  gender?: string;
  style?: string;
  startLetter?: string;
  syllables?: string;
  prompt?: string;
  nameLength?: string;
  vibeChip?: string;
}

/**
 * Filter local curated names when API key is missing or as a fallback
 */
export function filterLocalNames(options: GenerateOptions): NameItem[] {
  let results = [...CURATED_NAMES];

  if (options.origin && options.origin !== 'All Origins') {
    const originLower = options.origin.toLowerCase();
    const matched = results.filter((n) => n.origin.toLowerCase().includes(originLower));
    if (matched.length > 0) {
      results = matched;
    }
  }

  if (options.gender && options.gender !== 'Any Gender') {
    results = results.filter(
      (n) => n.gender === options.gender || n.gender === 'Unisex'
    );
  }

  if (options.style && options.style !== 'All Styles') {
    results = results.filter((n) =>
      n.style.some((s) => s.toLowerCase() === options.style!.toLowerCase())
    );
  }

  if (options.startLetter && options.startLetter.trim() !== '') {
    const letter = options.startLetter.trim().toUpperCase();
    results = results.filter((n) => n.name.toUpperCase().startsWith(letter));
  }

  if (options.syllables && options.syllables !== 'Any') {
    const sylNum = parseInt(options.syllables, 10);
    if (!isNaN(sylNum)) {
      results = results.filter((n) => n.syllables === sylNum);
    }
  }

  if (options.nameLength && options.nameLength !== 'Any') {
    if (options.nameLength === 'Short') {
      results = results.filter((n) => n.name.length <= 5);
    } else if (options.nameLength === 'Medium') {
      results = results.filter((n) => n.name.length >= 6 && n.name.length <= 7);
    } else if (options.nameLength === 'Long') {
      results = results.filter((n) => n.name.length >= 8);
    }
  }

  if (options.prompt || options.vibeChip) {
    const combinedSearch = [options.prompt, options.vibeChip].filter(Boolean).join(' ').trim().toLowerCase();
    if (combinedSearch !== '') {
      const matches = results.filter(
        (n) =>
          n.meaning.toLowerCase().includes(combinedSearch) ||
          n.culturalStory.toLowerCase().includes(combinedSearch) ||
          n.personalityTraits.some((t) => t.toLowerCase().includes(combinedSearch)) ||
          n.style.some((s) => s.toLowerCase().includes(combinedSearch))
      );
      if (matches.length > 0) results = matches;
    }
  }

  return results;
}

/**
 * Helper to initialize the Gemini client securely from server environment variable
 */
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

/**
 * Server-Side Gemini Name Generation
 */
export async function generateNamesWithGemini(options: GenerateOptions) {
  const ai = getGeminiClient();

  if (!ai) {
    console.log('GEMINI_API_KEY is missing or unconfigured. Serving curated fallback.');
    const fallback = filterLocalNames(options).slice(0, 8);
    return {
      success: true,
      source: 'curated',
      names: fallback.length > 0 ? fallback : CURATED_NAMES.slice(0, 8),
      warning: 'GEMINI_API_KEY is not set. Displaying curated fallback database.',
    };
  }

  try {
    const promptText = `Generate 8 authentic, beautiful names based on these criteria:
- Culture/Origin preference: ${options.origin || 'Global'}
- Gender style: ${options.gender || 'Unisex/Any'}
- Aesthetic Style: ${options.style || 'Modern & Timeless'}
- Quick Vibe: ${options.vibeChip || 'None'}
- Name Length preference: ${options.nameLength && options.nameLength !== 'Any' ? `${options.nameLength} (Short: <=5 letters, Medium: 6-7 letters, Long: >=8 letters)` : 'Any'}
- Starting Letter constraint: ${options.startLetter ? options.startLetter : 'Any'}
- Target Syllables: ${options.syllables ? options.syllables : 'Any'}
- Theme / User Vibe / Keywords: "${options.prompt || 'Authentic meaning, deep roots, global charm'}"

Provide accurate IPA phonetic spelling, clear etymological meaning, cultural origin background, popularity score (1-100), personality traits, famous figures/bearers, and similar names.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        systemInstruction:
          'You are NameAtlas, an elite global etymologist and cultural identity researcher. Generate high quality name results with historical, linguistic, and cultural precision.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              phonetic: { type: Type.STRING },
              meaning: { type: Type.STRING },
              origin: { type: Type.STRING },
              gender: { type: Type.STRING },
              style: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              popularity: { type: Type.NUMBER },
              syllables: { type: Type.NUMBER },
              culturalStory: { type: Type.STRING },
              personalityTraits: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              famousBearers: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              similarNames: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              'id',
              'name',
              'phonetic',
              'meaning',
              'origin',
              'gender',
              'style',
              'popularity',
              'syllables',
              'culturalStory',
              'personalityTraits',
              'similarNames',
            ],
          },
        },
      },
    });

    const jsonText = response.text ? response.text.trim() : '[]';
    const parsed = JSON.parse(jsonText);

    if (!Array.isArray(parsed) || parsed.length === 0) {
      throw new Error('Invalid or empty response from Gemini API.');
    }

    const formatted: NameItem[] = parsed.map((item: any, idx: number) => ({
      id: item.id || `gen-${Date.now()}-${idx}`,
      name: item.name || 'Unknown',
      phonetic: item.phonetic || `/${item.name?.toLowerCase() || 'name'}/`,
      meaning: item.meaning || 'A name rich in cultural heritage.',
      origin: item.origin || options.origin || 'Global',
      gender: ['Female', 'Male', 'Unisex', 'Non-binary'].includes(item.gender)
        ? item.gender
        : 'Unisex',
      style: Array.isArray(item.style) && item.style.length > 0 ? item.style : ['Classic'],
      popularity: Math.min(100, Math.max(1, Math.round(item.popularity || 85))),
      syllables: typeof item.syllables === 'number' ? item.syllables : 2,
      culturalStory: item.culturalStory || 'Deeply rooted in traditional naming traditions.',
      personalityTraits: Array.isArray(item.personalityTraits) ? item.personalityTraits : ['Authentic'],
      famousBearers: Array.isArray(item.famousBearers) ? item.famousBearers : [],
      similarNames: Array.isArray(item.similarNames) ? item.similarNames : [],
    }));

    return {
      success: true,
      source: 'ai',
      names: formatted,
    };
  } catch (error: any) {
    console.error('Gemini API Generation Error:', error.message || error);
    const fallback = filterLocalNames(options).slice(0, 8);
    return {
      success: true,
      source: 'fallback',
      names: fallback.length > 0 ? fallback : CURATED_NAMES.slice(0, 8),
      error: 'Failed to contact Gemini API. Loaded local curated database.',
    };
  }
}

/**
 * Server-Side Gemini Etymology Lookup
 */
export async function lookupNameWithGemini(query: string) {
  const cleanQuery = query ? query.trim() : '';
  if (!cleanQuery) {
    return {
      success: false,
      error: 'Query string is required.',
      results: [],
    };
  }

  const ai = getGeminiClient();

  if (!ai) {
    const localMatches = filterLocalNames({ prompt: cleanQuery });
    if (localMatches.length > 0) {
      return { success: true, source: 'curated', results: localMatches };
    }
    const mockItem: NameItem = {
      id: `lookup-${Date.now()}`,
      name: cleanQuery.charAt(0).toUpperCase() + cleanQuery.slice(1).toLowerCase(),
      phonetic: `/${cleanQuery.toLowerCase()}/`,
      meaning: `A renowed name signifying strength, individuality, and character.`,
      origin: 'Global Heritage',
      gender: 'Unisex',
      style: ['Classic', 'Modern'],
      popularity: 82,
      syllables: 2,
      culturalStory: `The name "${cleanQuery}" carries a unique resonance across international cultures.`,
      personalityTraits: ['Resourceful', 'Adaptable', 'Authentic'],
      similarNames: ['Aria', 'Koa', 'Sora', 'Milan'],
    };
    return { success: true, source: 'curated', results: [mockItem] };
  }

  try {
    const promptText = `Provide deep etymology and cultural background for the name: "${cleanQuery}".
Return an object with accurate phonetic IPA, meaning, origin, gender association, aesthetic style tags, popularity score (1-100), syllable count, rich cultural history, personality traits, famous bearers, and similar sounding or themed names.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: promptText,
      config: {
        systemInstruction:
          'You are NameAtlas, an expert etymologist. Analyze the provided name with scholarly accuracy and high cultural sensitivity.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            phonetic: { type: Type.STRING },
            meaning: { type: Type.STRING },
            origin: { type: Type.STRING },
            gender: { type: Type.STRING },
            style: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            popularity: { type: Type.NUMBER },
            syllables: { type: Type.NUMBER },
            culturalStory: { type: Type.STRING },
            personalityTraits: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            famousBearers: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            similarNames: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
        },
      },
    });

    const parsed = JSON.parse(response.text?.trim() || '{}');
    const resultItem: NameItem = {
      id: `ai-lookup-${Date.now()}`,
      name: parsed.name || cleanQuery,
      phonetic: parsed.phonetic || `/${cleanQuery}/`,
      meaning: parsed.meaning || 'A name of enduring beauty and purpose.',
      origin: parsed.origin || 'International',
      gender: ['Female', 'Male', 'Unisex', 'Non-binary'].includes(parsed.gender)
        ? parsed.gender
        : 'Unisex',
      style: Array.isArray(parsed.style) ? parsed.style : ['Classic'],
      popularity: parsed.popularity || 80,
      syllables: parsed.syllables || 2,
      culturalStory: parsed.culturalStory || `A distinguished name rich in cultural history.`,
      personalityTraits: Array.isArray(parsed.personalityTraits)
        ? parsed.personalityTraits
        : ['Graceful', 'Strong'],
      famousBearers: Array.isArray(parsed.famousBearers) ? parsed.famousBearers : [],
      similarNames: Array.isArray(parsed.similarNames) ? parsed.similarNames : [],
    };

    return { success: true, source: 'ai', results: [resultItem] };
  } catch (err: any) {
    console.error('Lookup Gemini Error:', err.message || err);
    return {
      success: true,
      source: 'fallback',
      results: filterLocalNames({ prompt: cleanQuery }),
      error: 'Failed to complete AI lookup.',
    };
  }
}
