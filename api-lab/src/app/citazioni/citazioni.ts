import { Component, inject, signal } from '@angular/core';
import { QuoteService, Quote } from '../services/quote-service';

@Component({
  imports: [],
  selector: 'app-citazioni',
  styleUrl: './citazioni.css',
  templateUrl: './citazioni.html',
})
export class Citazioni {
  private readonly quoteService = inject(QuoteService);

  readonly citazione = signal<Quote | null>(null);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);

  constructor() {
    this.nuovaCitazione();
  }

  nuovaCitazione(): void {
    this.loading.set(true);
    this.errore.set(null);
    this.quoteService.getQuote().subscribe({
      next: (dati) => {
        this.citazione.set(dati);
        this.loading.set(false);
      },
      error: (err) => {
        this.errore.set('Impossibile caricare la citazione: ' + err.message);
        this.loading.set(false);
      },
    });
  }
}
