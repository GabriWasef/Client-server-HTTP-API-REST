import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Nasa } from './nasa';

const URL = 'https://api.nasa.gov/planetary/apod';

describe('Nasa', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nasa],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  const apod = (media_type: string) => ({
    title: 'Nebulosa',
    explanation: 'Una bella nebulosa.',
    url: 'https://example.com/foto',
    date: '2026-01-01',
    media_type,
  });

  it('mostra l\'immagine quando media_type è image', async () => {
    const fixture = TestBed.createComponent(Nasa);
    const el = fixture.nativeElement as HTMLElement;
    httpMock.expectOne((r) => r.url === URL).flush(apod('image'));
    await fixture.whenStable();

    expect(el.querySelector('img.card-img-top')?.getAttribute('src')).toBe('https://example.com/foto');
    expect(el.querySelector('.card-title')?.textContent).toContain('Nebulosa');
    expect(el.querySelector('.badge')?.textContent).toContain('2026-01-01');
  });

  it('mostra un link quando il contenuto è un video', async () => {
    const fixture = TestBed.createComponent(Nasa);
    const el = fixture.nativeElement as HTMLElement;
    httpMock.expectOne((r) => r.url === URL).flush(apod('video'));
    await fixture.whenStable();

    expect(el.querySelector('img')).toBeNull();
    expect(el.querySelector('a[target="_blank"]')?.getAttribute('href')).toBe('https://example.com/foto');
  });

  it('carica la data scelta', async () => {
    const fixture = TestBed.createComponent(Nasa);
    httpMock.expectOne((r) => r.url === URL).flush(apod('image'));
    fixture.componentInstance.carica('2020-05-05');
    const req = httpMock.expectOne((r) => r.url === URL);
    expect(req.request.params.get('date')).toBe('2020-05-05');
    req.flush(apod('image'));
  });

  const casi: [number, string][] = [
    [400, 'Data non valida'],
    [403, 'Chiave API non valida'],
    [404, 'Nessuna foto per questa data'],
    [429, 'Troppe richieste'],
    [0, 'Nessuna risposta dal server'],
    [500, 'Errore 500'],
  ];

  for (const [status, testo] of casi) {
    it(`traduce l'errore ${status} in un messaggio comprensibile`, async () => {
      const fixture = TestBed.createComponent(Nasa);
      const el = fixture.nativeElement as HTMLElement;
      const req = httpMock.expectOne((r) => r.url === URL);
      if (status === 0) {
        req.error(new ProgressEvent('error'), { status: 0 });
      } else {
        req.flush({}, { status, statusText: 'x' });
      }
      await fixture.whenStable();

      expect(fixture.componentInstance.loading()).toBe(false);
      expect(el.querySelector('.alert-warning')?.textContent).toContain(testo);
    });
  }
});
