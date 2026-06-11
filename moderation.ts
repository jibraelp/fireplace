const INAPPROPRIATE_WORDS = [
  'damn',
  'hell',
  'shit',
  'fuck',
  'bitch',
  'asshole',
  'bastard',
  'dick',
  'crap',
  'idiot',
  'stupid',
  'hate you',
  'kill yourself',
  'kys',
];

export function containsInappropriateLanguage(text: string): boolean {
  const normalized = text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ');
  return INAPPROPRIATE_WORDS.some((word) => {
    const pattern = new RegExp(`\\b${word.replace(/\s+/g, '\\s+')}\\b`, 'i');
    return pattern.test(normalized);
  });
}
