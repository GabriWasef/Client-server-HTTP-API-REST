import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Gatti } from './gatti';

describe('Gatti', () => {
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Gatti],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('mostra lo spinner durante il caricamento e poi la card', async () => {
    const fixture = TestBed.createComponent(Gatti);
    const el = fixture.nativeElement as HTMLElement;
    const comp = fixture.componentInstance;

    expect(comp.loading()).toBe(true);
    await fixture.whenStable();
    expect(el.querySelector('.spinner-border')).not.toBeNull();
    expect(el.querySelector('button')?.disabled).toBe(true);

    httpMock.expectOne('https://catfact.ninja/fact').flush({ fact: 'Purring is nice.', length: 16 });
    await fixture.whenStable();

    expect(comp.loading()).toBe(false);
    expect(el.querySelector('.spinner-border')).toBeNull();
    expect(el.querySelector('.card-text')?.textContent).toContain('Purring is nice.');
    expect(el.textContent).toContain('Lunghezza: 16 caratteri');
    expect(el.querySelector('button')?.disabled).toBe(false);
  });

  it('mostra un alert rosso se la richiesta fallisce', async () => {
    const fixture = TestBed.createComponent(Gatti);
    const el = fixture.nativeElement as HTMLElement;

    httpMock.expectOne('https://catfact.ninja/fact').error(new ProgressEvent('error'), { status: 0 });
    await fixture.whenStable();

    expect(fixture.componentInstance.loading()).toBe(false);
    expect(el.querySelector('.alert-danger')?.textContent).toContain('Impossibile caricare il fatto');
  });

  it('Nuovo fatto carica un altro fatto', async () => {
    const fixture = TestBed.createComponent(Gatti);
    const el = fixture.nativeElement as HTMLElement;
    httpMock.expectOne('https://catfact.ninja/fact').flush({ fact: 'Uno', length: 3 });
    await fixture.whenStable();

    el.querySelector('button')!.click();
    httpMock.expectOne('https://catfact.ninja/fact').flush({ fact: 'Due', length: 3 });
    await fixture.whenStable();

    expect(el.querySelector('.card-text')?.textContent).toContain('Due');
  });
});
