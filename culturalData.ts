import { CulturalRegion } from '../types';

export const CULTURAL_REGIONS: CulturalRegion[] = [
  {
    id: 'east-asia',
    region: 'East Asia (Japan, Korea, China)',
    flag: '🌏',
    originsIncluded: ['Japanese', 'Korean', 'Chinese'],
    namingCustoms: 'Names are ordered with Family Name first, followed by Given Name. Kanji/Hanja characters are selected for profound meaning, tonal balance, and stroke-count auspiciousness.',
    ceremonies: 'In Japan, "Oshichiya" (7th night celebration) introduces the newborn\'s name written in fine calligraphy. In Korea, "Baek-il" marks 100 days with rice cakes.',
    taboos: 'Strictly avoid naming children after living immediate ancestors or using characters associated with misfortune, grief, or discordant phonetics.',
    popularExamples: ['Kenzo', 'Ren', 'Sora', 'Mei', 'Yuki', 'Aoi', 'Min-jun', 'Soo-jin']
  },
  {
    id: 'south-asia',
    region: 'South Asia (India, Nepal, Sri Lanka)',
    flag: '🛕',
    originsIncluded: ['Sanskrit', 'Hindi', 'Tamil', 'Punjabi', 'Bengali'],
    namingCustoms: 'Often guided by "Nakshatra" (lunar astrological mansion at birth) which determines the starting syllable. Names reflect cosmic harmony, deities, or virtues.',
    ceremonies: 'The "Namakarana" ceremony is conducted by family elders on the 11th or 12th day, whispering the sacred name three times into the child\'s right ear.',
    taboos: 'Using harsh-sounding phonetics or names associated with hubris or ungrounded vanity is discouraged.',
    popularExamples: ['Aarav', 'Ananya', 'Arjun', 'Diya', 'Kaelen', 'Devi', 'Rohan', 'Priya']
  },
  {
    id: 'nordic-celtic',
    region: 'Nordic & Gaelic Cultures (Norway, Ireland, Scotland, Iceland)',
    flag: '⚔️',
    originsIncluded: ['Nordic', 'Gaelic', 'Old Norse', 'Irish', 'Scottish'],
    namingCustoms: 'Deep ties to natural elements (rivers, oak groves, wolves, storm winds), patronymic roots (-sson / -dóttir in Iceland), and mythological bravery.',
    ceremonies: 'Ancient "Vatni Ausa" (water sprinkling in Viking lore) and traditional baptism feast with communal storytelling of ancestor deeds.',
    taboos: 'Ignoring clan heritage or changing traditional phonetic spellings without honoring root etymology.',
    popularExamples: ['Astrid', 'Freya', 'Soren', 'Eamon', 'Kaelen', 'Maeve', 'Ronan', 'Ingrid']
  },
  {
    id: 'africa',
    region: 'African Continent (Yoruba, Igbo, Swahili, Amharic)',
    flag: '🌍',
    originsIncluded: ['Yoruba', 'Igbo', 'Swahili', 'Hausa', 'Zulu'],
    namingCustoms: 'Names are deeply circumstantial, reflecting the exact emotional state of parents, birth circumstances, day of the week, or spiritual gratitude.',
    ceremonies: 'Yoruba "Ikmo" (Naming Ceremony) on the 8th day involves tasting honey (for sweet life), salt, water, and oil while bestowing ancestral titles.',
    taboos: 'Giving a name with negative emotional weight or failing to conduct the proper elder blessings.',
    popularExamples: ['Amara', 'Nia', 'Zuberi', 'Kofi', 'Amina', 'Tariq', 'Makena', 'Zuri']
  },
  {
    id: 'middle-east',
    region: 'Middle East & North Africa (Arabic, Persian, Hebrew, Turkish)',
    flag: '🕌',
    originsIncluded: ['Arabic', 'Persian', 'Hebrew', 'Turkish'],
    namingCustoms: 'Rooted in triconsonantal linguistic families (e.g. s-l-m for peace), poetic metaphors, celestial bodies, and noble ancestral virtues.',
    ceremonies: 'The "Aqiqah" celebration includes charity distribution equal to the newborn\'s hair weight, bringing together family and community.',
    taboos: 'Using titles reserved strictly for divine attributes or names conveying arrogance.',
    popularExamples: ['Zayd', 'Soraya', 'Yara', 'Zayn', 'Layla', 'Miriam', 'Farah', 'Idris']
  },
  {
    id: 'americas',
    region: 'The Americas & Indigenous Heritage (Maya, Nahuatl, Hawaiian, Tupi)',
    flag: '🌺',
    originsIncluded: ['Hawaiian', 'Nahuatl', 'Maya', 'Tupi', 'Navajo'],
    namingCustoms: 'Inseparable from ecological connection—flora, ocean tides, stars, timber trees, and sacred fauna.',
    ceremonies: 'Hawaiian naming often involves a dream ("Moeʻuhane") sent by ancestors ("ʻAumākua") guiding the exact vocal cadence.',
    taboos: 'Bestowing a sacred name without understanding its ecological responsibility or ancestral weight.',
    popularExamples: ['Ailani', 'Koa', 'Xochitl', 'Itzel', 'Kai', 'Malia', 'Yara', 'Keanu']
  }
];
