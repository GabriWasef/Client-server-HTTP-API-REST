import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { CatService } from './cat-service';

describe('CatService', () => {
  let service: CatService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CatService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('chiama GET https://catfact.ninja/fact e restituisce il fatto', () => {
    let risultato: unknown;
    service.getFact().subscribe((f) => (risultato = f));

    const req = httpMock.expectOne('https://catfact.ninja/fact');
    expect(req.request.method).toBe('GET');
    req.flush({ fact: 'Cats sleep a lot.', length: 17 });

    expect(risultato).toEqual({ fact: 'Cats sleep a lot.', length: 17 });
  });
});
