import { Service,signal,inject } from '@angular/core';
import { Api, CatImageData } from './api'


@Service()
export class Settings {
  public api = inject(Api);

  public currentCatImageData= signal<CatImageData>({
    created_at: "",
    id: "",
    mimetype: "",
    tags: [],
    url: ""
  });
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
