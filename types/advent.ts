export interface Gospel {
  reference: string;
  text: string;
  adapted: boolean;
}

export interface Song {
  title: string;
  artist: string;
  youtubeId: string | null;
  youtubeUrl: string | null;
}

export interface AdventDay {
  id: number;
  date: string;
  title: string;
  liturgicalCelebration?: string;
  challenge: string;
  alternativeChallenge?: string;
  gospel: Gospel;
  reflection: string;
  prayer: string;
  prayerSource: "pdf" | "original";
  song: Song;
  image?: string;
  liturgicalColor: "purple" | "rose" | "white";
  isSunday: boolean;
  isChristmasEve: boolean;
  isChristmas: boolean;
}

export interface ChristmasEve {
  date: string;
  unlockTime: string;
  timeZone: "Europe/Madrid";
  title: string;
  gospel: Gospel;
  reflection: string;
  prayer: string;
  prayerSource: "pdf" | "original";
  song: Song;
}
