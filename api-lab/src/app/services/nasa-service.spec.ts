import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { NasaService } from './nasa-service';

describe('NasaService', () => {
  let service: NasaService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(NasaService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('senza data invia solo api_key', () => {
    service.getApod().subscribe();
    const req = httpMock.expectOne((r) => r.url === 'https://api.nasa.gov/planetary/apod');
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('api_key')).toBe(environment.nasaKey);
    expect(req.request.params.has('date')).toBe(false);
    req.flush({});
  });

  it('con data invia api_key e date', () => {
    service.getApod('2026-01-01').subscribe();
    const req = httpMock.expectOne((r) => r.url === 'https://api.nasa.gov/planetary/apod');
    expect(req.request.params.get('api_key')).toBe(environment.nasaKey);
    expect(req.request.params.get('date')).toBe('2026-01-01');
    req.flush({});
  });

  it('getSettimana invia start_date ed end_date in un\'unica richiesta', () => {
    service.getSettimana('2026-01-01', '2026-01-07').subscribe();
    const req = httpMock.expectOne((r) => r.url === 'https://api.nasa.gov/planetary/apod');
    expect(req.request.params.get('start_date')).toBe('2026-01-01');
    expect(req.request.params.get('end_date')).toBe('2026-01-07');
    expect(req.request.params.get('api_key')).toBe(environment.nasaKey);
    req.flush([]);
  });
});
