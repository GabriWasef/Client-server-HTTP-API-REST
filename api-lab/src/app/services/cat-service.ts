import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface CatFact {
  fact: string;
  length: number;
}

@Service()
export class CatService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://catfact.ninja/fact';

  getFact(): Observable<CatFact> {
    return this.http.get<CatFact>(this.url);
  }
}
