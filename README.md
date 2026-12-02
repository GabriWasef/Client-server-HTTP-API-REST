# Client-server-HTTP-API-REST

Laboratorio **04.02 — Angular chiama un'API: fatti sui gatti e foto della NASA** (Modulo 04 · Full stack, Quinta Informatica).

L'app `api-lab` è un'applicazione Angular 22 con due pagine, navbar Bootstrap e routing:

| Pagina | API | Cosa fa |
| --- | --- | --- |
| **Gatti** (`/gatti`) | `https://catfact.ninja/fact` | mostra un fatto curioso sui gatti, con pulsante per chiederne un altro |
| **NASA** (`/nasa`) | `https://api.nasa.gov/planetary/apod` | mostra la foto astronomica del giorno (APOD), con scelta della data; richiede una chiave API |

I componenti non chiamano mai la rete direttamente: chiedono i dati a un servizio (`CatService`, `NasaService`) che usa `HttpClient`.
I tre stati di una richiesta (dato, caricamento, errore) sono gestiti con i `signal`.

Le risposte alle domande del laboratorio sono in [`RISPOSTE.md`](./RISPOSTE.md).

## Come avviare l'app (per chi clona il repository)

Servono Node.js 22+ (meglio 24) e Angular CLI 22 (`npm install -g @angular/cli`).

```bash
cd api-lab
npm install
```

La chiave API della NASA è una credenziale personale e **non è nel repository**: i file
`src/environments/environment.ts` e `src/environments/environment.development.ts` sono esclusi dal `.gitignore`.
Chi clona deve crearli a partire dal file di esempio:

```bash
cp src/environments/environment.example.ts src/environments/environment.ts
cp src/environments/environment.example.ts src/environments/environment.development.ts
```

Poi apri **entrambi** i file e sostituisci `DEMO_KEY` con la tua chiave personale, che si ottiene gratis (nome, cognome, email) su <https://api.nasa.gov>.
`DEMO_KEY` funziona, ma ha un limite basso di richieste all'ora per indirizzo IP e prima o poi risponde `429 Too Many Requests`.

Avvio in sviluppo (usa `environment.development.ts`):

```bash
ng serve
```

In Codespaces, se compare `Blocked request. This host (...) is not allowed.`:

```bash
ng serve --host 0.0.0.0 --allowed-hosts
```

Poi apri <http://localhost:4200>.

Altri comandi utili: `ng build` (usa `environment.ts`) e `ng test` (test unitari con Vitest, la rete è simulata).

## Struttura

```
api-lab/src/app/
├── app.ts / app.html / app.routes.ts / app.config.ts   navbar, rotte, provideHttpClient()
├── gatti/            pagina Gatti (+ cronologia degli ultimi 5 fatti)
├── nasa/             pagina NASA (+ settimana di foto)
├── citazioni/        pagina Citazioni (prova in autonomia, livello 1)
└── services/         CatService, NasaService, QuoteService
api-lab/src/environments/
└── environment.example.ts   unico file di environment nel repository
```
