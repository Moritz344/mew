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
  public showAboutDialog = signal<boolean>(false);

  getBetterDateFormat() {
        return new Date(this.currentCatImageData().created_at).toLocaleDateString()
  }

  initRandomCat() {
    this.api.getRandomCatImage().subscribe({
      next: (response: any) => {
        this.currentCatImageData.set(response);
        console.log(response);
      },
      error: (error: any) => {
        this.isLoading.set(false);
        console.log(error);
      }
    })
  }
}
