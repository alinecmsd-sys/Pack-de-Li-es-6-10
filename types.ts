export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  tts: string;
}

export interface PhraseItem {
  id: string;
  text: string;
  translation: string;
  type: 'affirmative' | 'negative' | 'interrogative';
  tts: string;
}

export interface ExerciseItem {
  id: string;
  scrambled_words: string[];
  answer: string;
  translation: string;
  tts: string;
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  description: string;
  vocabulary: VocabularyItem[];
  phrases: PhraseItem[];
  exercises: ExerciseItem[];
}