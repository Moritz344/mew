import { HttpClient, HttpParams,} from '@angular/common/http';
import { Service, inject, signal} from '@angular/core';
import { Observable } from 'rxjs';

export interface CatImageData {
  created_at: string,
  id: string,
  mimetype: string,
  tags: string[],
  url: string
}

@Service()
export class Api {
  private readonly http = inject(HttpClient);
  public readonly baseUrl = signal<string>('https://cataas.com');

  getRandomCatImage(): Observable<CatImageData> {
    return this.http.get<CatImageData>(this.baseUrl() + "/cat?position=center")
  }
}
