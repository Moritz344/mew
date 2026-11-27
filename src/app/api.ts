import { HttpClient, HttpParams } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';

export interface CatImage {
  url: string;
  pageUrl: string;
  license?: string;
  artist?: string;
}

@Service()
export class Api {
  private readonly http = inject(HttpClient);
  public readonly baseUrl = signal<string>('https://cataas.com');

  getRandomCatImage() {
    return this.http.get(this.baseUrl() + "/cat?position=center")
  }
}
