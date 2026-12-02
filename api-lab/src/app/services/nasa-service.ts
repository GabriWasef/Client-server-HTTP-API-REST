import { Service, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Apod {
  title: string;
  explanation: string;
  url: string;
  date: string;
  media_type: string;
}

@Service()
export class NasaService {
  private readonly http = inject(HttpClient);
  private readonly url = 'https://api.nasa.gov/planetary/apod';

  getApod(data?: string): Observable<Apod> {
    let params = new HttpParams().set('api_key', environment.nasaKey);
    if (data) {
      params = params.set('date', data);
    }
    return this.http.get<Apod>(this.url, { params });
  }

  /** Livello 3: una sola richiesta con start_date ed end_date; l'API risponde con un array. */
  getSettimana(inizio: string, fine: string): Observable<Apod[]> {
    const params = new HttpParams()
      .set('api_key', environment.nasaKey)
      .set('start_date', inizio)
      .set('end_date', fine);
    return this.http.get<Apod[]>(this.url, { params });
  }
}
