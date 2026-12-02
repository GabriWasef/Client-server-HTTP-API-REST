import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Citazioni } from './citazioni';

const URL = 'https://dummyjson.com/quotes/random';

describe('Citazioni', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Citazioni],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('mostra la citazione con l\'autore in corsivo', async () => {
    const fixture = TestBed.createComponent(Citazioni);
    const el = fixture.nativeElement as HTMLElement;
    expect(fixture.componentInstance.loading()).toBe(true);

    httpMock.expectOne(URL).flush({ id: 1, quote: 'Sii te stesso.', author: 'Oscar Wilde' });
    await fixture.whenStable();

    expect(fixture.componentInstance.loading()).toBe(false);
    expect(el.querySelector('.card-text')?.textContent).toContain('Sii te stesso.');
    expect(el.querySelector('em')?.textContent).toBe('Oscar Wilde');
  });

  it('mostra un alert in caso di errore', async () => {
    const fixture = TestBed.createComponent(Citazioni);
    const el = fixture.nativeElement as HTMLElement;
    httpMock.expectOne(URL).error(new ProgressEvent('error'), { status: 0 });
    await fixture.whenStable();

    expect(el.querySelector('.alert-danger')?.textContent).toContain('Impossibile caricare la citazione');
  });
});
