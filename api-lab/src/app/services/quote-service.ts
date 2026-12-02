import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

@Service()
export class QuoteService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://dummyjson.com/quotes/random';

  getQuote(): Observable<Quote> {
    return this.http.get<Quote>(this.url);
  }
}
