import { Component, EventEmitter,Output,inject } from '@angular/core';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  @Output() close = new EventEmitter<void>();
  @Output() download = new EventEmitter<void>();
  @Output() about = new EventEmitter<void>();

  constructor() {}

  onAbout() {
    this.about.emit();
    this.close.emit();
  }

  onExit() {}

  onDownload() {
    this.download.emit();
    this.close.emit();
  }



}
