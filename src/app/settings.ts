import { Service,signal,inject } from '@angular/core';
import { Api } from './api'


@Service()
export class Settings {
  public api = inject(Api);

  public currentCatImageData= signal<any>({});
  public isLoading = signal<boolean>(true);

  initRandomCat() {
    this.api.getRandomCatImage().subscribe({
      next: (response: any) => {
        this.currentCatImageData.set(response);
      },
      error: (error: any) => {
        console.log(error);
      }
    })
  }
}
