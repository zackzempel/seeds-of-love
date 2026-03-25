export type VerseWeek = {
  reference: string;
  text: string;
  shortText: string; // First 3 words
  lastLine: string;  // Last phrase to hide on nights 3-4
};

export const VERSE_WEEKS: VerseWeek[] = [
  {
    reference: "Psalm 4:8",
    text: "In peace I will lie down and sleep,\nfor you alone, Lord,\nmake me dwell in safety.",
    shortText: "In peace I...",
    lastLine: "make me dwell in safety.",
  },
  {
    reference: "Numbers 6:24-26",
    text: "The Lord bless you and keep you;\nthe Lord make his face shine on you\nand be gracious to you.",
    shortText: "The Lord bless...",
    lastLine: "and be gracious to you.",
  },
  {
    reference: "Psalm 23:1",
    text: "The Lord is my shepherd,\nI lack nothing.",
    shortText: "The Lord is...",
    lastLine: "I lack nothing.",
  },
  {
    reference: "Isaiah 41:10",
    text: "Do not fear, for I am with you;\ndo not be dismayed,\nfor I am your God.",
    shortText: "Do not fear...",
    lastLine: "for I am your God.",
  },
];

export const PRAYER_PROMPTS = [
  "Thank God for one good thing today.",
  "Ask God for help with one thing.",
  "Pray for someone you love.",
  "Thank God for your family.",
  "Ask God to help someone who needs it.",
  "Tell God what made you smile today.",
  "Ask God to give you peace as you sleep.",
];

export const LORDS_PRAYER = [
  "Our Father, who art in heaven,",
  "hallowed be thy name.",
  "Thy kingdom come,",
  "thy will be done,",
  "on earth as it is in heaven.",
  "Give us this day our daily bread,",
  "and forgive us our trespasses,",
  "as we forgive those who trespass against us.",
  "And lead us not into temptation,",
  "but deliver us from evil.",
  "For thine is the kingdom,",
  "and the power, and the glory,",
  "forever and ever. Amen.",
];

export const BLESSINGS = [
  "May you sleep peacefully.\nMay God watch over you.\nYou are loved.",
  "May God's peace surround you.\nMay you rest in His care.\nYou are safe and loved.",
  "Sleep well, little one.\nGod holds you through the night.\nYou are a blessing.",
  "May the Lord bless you and keep you.\nMay you wake up full of joy.\nYou are deeply loved.",
];

export function getVerseWeek(): number {
  const start = new Date('2026-01-01').getTime();
  const now = new Date().getTime();
  const weeksSinceStart = Math.floor((now - start) / (7 * 24 * 60 * 60 * 1000));
  return weeksSinceStart % VERSE_WEEKS.length;
}

export function getNightOfWeek(): number {
  return new Date().getDay(); // 0 = Sunday, 6 = Saturday
}

export function getVerseDisplay(verse: VerseWeek, night: number): string {
  if (night <= 1) return verse.text; // Nights 1-2: full verse
  if (night <= 3) {
    // Nights 3-4: hide last line
    return verse.text.replace(verse.lastLine, '_____');
  }
  if (night <= 5) return verse.shortText + '\n_____'; // Nights 5-6: first few words
  return ''; // Night 7: no text
}

export function getPrayerPrompt(): string {
  const day = new Date().getDay();
  return PRAYER_PROMPTS[day % PRAYER_PROMPTS.length];
}

export function getBlessing(): string {
  const week = getVerseWeek();
  return BLESSINGS[week % BLESSINGS.length];
}
