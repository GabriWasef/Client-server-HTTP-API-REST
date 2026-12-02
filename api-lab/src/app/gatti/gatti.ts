import { Component, inject, signal } from '@angular/core';
import { CatService, CatFact } from '../services/cat-service';

@Component({
  imports: [],
  selector: 'app-gatti',
  styleUrl: './gatti.css',
  templateUrl: './gatti.html',
})
export class Gatti {
  private readonly catService = inject(CatService);

  readonly fatto = signal<CatFact | null>(null);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);

  constructor() {
    this.nuovoFatto();
  }

  nuovoFatto(): void {
    this.loading.set(true);
    this.errore.set(null);
    this.catService.getFact().subscribe({
      next: (dati) => {
        this.fatto.set(dati);
        this.loading.set(false);
      },
      error: (err) => {
        this.errore.set('Impossibile caricare il fatto: ' + err.message);
        this.loading.set(false);
      },
    });
  }
}
