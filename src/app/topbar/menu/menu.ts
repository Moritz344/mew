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

  constructor() {}

  onAbout() {}

  onExit() {}

  onDownload() {
    this.download.emit();
    this.close.emit();
  }



}
