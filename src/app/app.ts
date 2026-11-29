import { Component, signal,inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Settings } from './settings';
import { About } from './about/about';

@Component({
  imports: [RouterOutlet,About],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  public settings = inject(Settings);
  protected readonly title = signal('mew');
}
