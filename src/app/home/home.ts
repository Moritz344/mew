import { Component,inject,signal } from '@angular/core';
import { Topbar } from '../topbar/topbar';
import { Api } from '../api';
import { Settings } from '../settings';

@Component({
  imports: [Topbar],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  public api = inject(Api);
  public settings = inject(Settings);

  constructor() {
    this.settings.initRandomCat();
  }

}
