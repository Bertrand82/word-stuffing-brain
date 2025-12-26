import { BiLanguageWord } from '../word-stuffing-root/BiLangageWord';

export interface PredefinedWordList {
  id: string;
  title: string;
  description: string;
  words: BiLanguageWord[];
}

export const PREDEFINED_WORD_LISTS: PredefinedWordList[] = [
  {
    id: 'three-wise-men-gifts',
    title: 'Les cadeaux des rois mages / The Three Wise Men Gifts',
    description: 'Les trois cadeaux offerts par les rois mages à Jésus selon la tradition chrétienne',
    words: [
      new BiLanguageWord('Gold', 'Or'),
      new BiLanguageWord('Frankincense', 'Encens'),
      new BiLanguageWord('Myrrh', 'Myrrhe')
    ]
  },
  {
    id: 'three-wise-men-names',
    title: 'Les noms des rois mages / The Three Wise Men Names',
    description: 'Les noms traditionnels des trois rois mages',
    words: [
      new BiLanguageWord('Melchior', 'Melchior'),
      new BiLanguageWord('Caspar', 'Gaspard'),
      new BiLanguageWord('Balthazar', 'Balthazar')
    ]
  }
];
