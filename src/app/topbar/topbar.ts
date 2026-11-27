import { Component,signal,inject } from '@angular/core';
import { Electron } from '../electron';
import { Menu } from './menu/menu';
import { Api } from '../api'
import { Settings } from '../settings';

@Component({
  imports: [Menu],
  selector: 'app-topbar',
  styleUrl: './topbar.css',
  templateUrl: './topbar.html',
})
export class Topbar {
  public electron = inject(Electron)
  public api = inject(Api);
  public settings = inject(Settings);

  public menuSelected = signal<boolean>(false);
  public showLeftOptions = signal<boolean>(false);

  constructor() {}

  ngOnInit(): void {}

  onMinimize() {}

  async onRandomImage() {
    this.settings.isLoading.set(true)
    this.settings.initRandomCat();
  }

  onInfo() {}

  onMenu() {
    this.menuSelected.update(x => !x);
  }

  onClose() {
    this.electron.exit();
  }
}
