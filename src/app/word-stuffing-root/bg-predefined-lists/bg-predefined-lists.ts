import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BiLanguageWord } from '../BiLangageWord';
import { PREDEFINED_WORD_LISTS, PredefinedWordList } from '../../data/predefined-word-lists';

@Component({
  selector: 'app-bg-predefined-lists',
  imports: [CommonModule],
  templateUrl: './bg-predefined-lists.html',
  styleUrl: './bg-predefined-lists.css',
})
export class BgPredefinedLists {
  @Output() wordsChange = new EventEmitter<BiLanguageWord[]>();
  
  predefinedLists: PredefinedWordList[] = PREDEFINED_WORD_LISTS;
  selectedList: PredefinedWordList | null = null;

  selectList(list: PredefinedWordList) {
    this.selectedList = list;
  }

  loadList() {
    if (this.selectedList) {
      this.wordsChange.emit(this.selectedList.words);
    }
  }
}
