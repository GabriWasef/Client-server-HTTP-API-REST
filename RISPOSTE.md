# Risposte alle domande del laboratorio 04.02

**1. A che cosa serve `provideHttpClient()` e in quale file si scrive?**
Registra nell'injector dell'applicazione il client HTTP (`HttpClient`) con la sua configurazione: è il punto in cui si imposta il client di tutta l'app (qui ci si aggiungeranno, per esempio, gli interceptor che allegano il token a ogni richiesta). Senza questo provider `inject(HttpClient)` nei servizi darebbe errore. Si scrive nell'array `providers` di `src/app/app.config.ts`, accanto a `provideRouter(routes)`.

**2. Perché `getFact()` restituisce un `Observable<CatFact>` e non direttamente un `CatFact`? In quale momento parte davvero la richiesta?**
Perché la risposta HTTP non è disponibile subito: arriva più tardi, quando il server risponde, e il codice non può bloccarsi ad aspettarla. L'`Observable` è la "promessa" di un dato che arriverà; ha il tipo `CatFact` così il compilatore conosce la forma della risposta. L'`Observable` di `HttpClient` è *freddo* (lazy): la richiesta parte solo quando qualcuno chiama `subscribe()` (nel componente, in `nuovoFatto()`), non quando si chiama `getFact()`.

**3. Perché `fatto`, `loading` ed `errore` sono signal? Che cosa rischieresti usando proprietà semplici?**
Perché sono valori che cambiano nel tempo (prima si sta caricando, poi arriva il dato o l'errore) e il template deve aggiornarsi ogni volta che cambiano: il template legge i signal e Angular sa quali parti della pagina ridisegnare. I componenti sono `OnPush` e l'app è zoneless: se la risposta HTTP venisse salvata in una proprietà semplice (`this.fatto = dati`), Angular non se ne accorgerebbe e la pagina resterebbe ferma (spinner infinito o dato non mostrato) finché qualcos'altro, per esempio un clic, non provoca un nuovo controllo.

**4. Descrivi la richiesta a `catfact.ninja` vista nella scheda Network: metodo, stato, `Content-Type`, durata. Che cosa è cambiato in modalità Offline e che cosa significa lo stato `0`?**
Nel filtro Fetch/XHR compare una riga `fact`: metodo `GET`, URL `https://catfact.ninja/fact`, stato `200 OK`, header di risposta `Content-Type: application/json`, body `{"fact": "...", "length": N}`; la durata (scheda Timing) è tipicamente di qualche decina o centinaio di millisecondi, a seconda della rete. In modalità **Offline** la richiesta non arriva a nessun server: la riga risulta fallita, la pagina mostra l'alert rosso *"Impossibile caricare il fatto: Http failure response for https://catfact.ninja/fact: 0 undefined"* e il pulsante torna attivo. Lo stato `0` non è un codice HTTP vero: significa "nessuna risposta", cioè la richiesta non è mai arrivata a un server (rete assente, DNS, CORS bloccato…).

**5. Perché `ng g environments` crea due file? Quale usa `ng serve` e quale `ng build`?**
Perché le configurazioni sono due: sviluppo e produzione. `environment.ts` è il file predefinito, usato da `ng build` (configurazione production); `environment.development.ts` è usato da `ng serve`, perché `angular.json` nella configurazione `development` ha una sostituzione `fileReplacements` che al posto di `environment.ts` compila `environment.development.ts`. Nel codice si importa sempre e solo `environment`, e Angular sceglie il file giusto. Per questo la chiave va scritta in **entrambi**.

**6. Perché i due file di environment sono nel `.gitignore` e `environment.example.ts` no? Che cosa deve fare chi clona il tuo repository per avviare l'app?**
I due file contengono la chiave personale (una credenziale): se finissero su GitHub i bot che scandiscono i repository pubblici la troverebbero in pochi minuti e la userebbero al posto nostro, e anche cancellandola dopo resterebbe nella cronologia dei commit. `environment.example.ts` contiene solo il segnaposto `DEMO_KEY`, non è un segreto, e serve a far sapere a chi clona quali valori servono, quindi va committato. Chi clona deve: `npm install`, copiare il file di esempio in `environment.ts` e in `environment.development.ts` (`cp src/environments/environment.example.ts src/environments/environment.ts`, e lo stesso per `.development.ts`), sostituire `DEMO_KEY` con la propria chiave ottenuta su api.nasa.gov (le istruzioni sono nel README) e poi lanciare `ng serve`.

**7. Che cosa fa `HttpParams` e perché si scrive `params = params.set(...)` invece di `params.set(...)`?**
`HttpParams` costruisce la query string (`?api_key=...&date=...`) e codifica correttamente i caratteri speciali, al posto della concatenazione a mano di stringhe. È **immutabile**: `set` non modifica l'oggetto su cui è chiamato ma ne restituisce uno nuovo; scrivendo solo `params.set('date', data)` il nuovo oggetto andrebbe perso e il parametro `date` non verrebbe mai inviato. Per questo si riassegna: `params = params.set(...)`.

**8. Quali codici di stato gestisce la pagina NASA e quale situazione corrisponde a ciascuno?**
- `0`: nessuna risposta, il server non è raggiungibile (offline, rete assente).
- `400` Bad Request: data non valida (fuori dall'intervallo 16 giugno 1995 – oggi o formato sbagliato).
- `403` Forbidden: chiave API non valida o mancante (`nasaKey` sbagliata nei file di environment).
- `404` Not Found: nessuna foto per quella data (per esempio non ancora pubblicata).
- `429` Too Many Requests: superato il limite orario di richieste della chiave.
- Qualsiasi altro codice (per esempio `500`): messaggio generico "Errore *stato*: *messaggio*".

**9. Perché a scuola la `DEMO_KEY` si esaurisce molto prima che a casa?**
Perché il limite della `DEMO_KEY` è per **indirizzo IP**, non per utente. A scuola tutti i computer escono su Internet con lo stesso indirizzo IP pubblico, quindi le richieste di tutta la classe (e della scuola) si sommano sullo stesso contatore e in pochi minuti si arriva al `429 Too Many Requests`; a casa il contatore è consumato solo da te. Con una chiave personale il limite è tuo e molto più alto.

**10. La tua chiave è fuori da GitHub ma visibile nella scheda Network. È un problema? In quali casi sì e come si risolve?**
Dipende da quanto vale la chiave. Il frontend gira nel browser dell'utente, quindi ogni valore che il codice Angular invia in una richiesta (query string o header) è leggibile da chiunque apra la scheda Network, anche se non è nel repository: il `.gitignore` protegge dal repository, non dal browser. Per una chiave gratuita e con limiti bassi come quella della NASA il danno è modesto (qualcuno può consumare la quota), ed è accettabile. È invece un problema serio quando la chiave è davvero segreta o a pagamento (chiavi di servizi a consumo, token con permessi di scrittura, password di database, chiavi di un LLM): chiunque la copi può spendere a nostre spese o accedere ai dati. La soluzione è non metterla mai nel frontend, ma tenerla in un **backend che fa da intermediario** (per esempio il server Flask): l'app Angular chiama il nostro backend, che aggiunge la chiave (letta da variabili d'ambiente o da un file escluso dai commit) e inoltra la richiesta al servizio esterno; la chiave non viaggia mai fino al browser. Se una chiave è già finita su GitHub o in chiaro va considerata pubblica: va revocata e rigenerata (`git rm --cached` e un nuovo commit non bastano, perché resta nella cronologia).

---

## Prove in autonomia

**Livello 1 — Citazioni.** Pagina `/citazioni` con `QuoteService` (`https://dummyjson.com/quotes/random`), interfaccia `Quote { id; quote; author }`, rotta, link nella navbar, tre signal e card con la citazione e l'autore in corsivo.

**Livello 2 — Cronologia nella pagina Gatti.** Signal `cronologia = signal<CatFact[]>([])` aggiornato in `next` con `update(l => [dati, ...l].slice(0, 5))`, mostrato con `list-group` e `@for (f of cronologia(); track $index)`; un `computed` calcola la lunghezza media dei fatti in cronologia.

**Livello 3 — Una settimana di foto.** `NasaService.getSettimana(inizio, fine): Observable<Apod[]>` usa i parametri `start_date` ed `end_date` e restituisce un array; la data di inizio si calcola sottraendo 6 giorni alla data scelta (in UTC, per evitare problemi di fuso orario). Le sette foto sono mostrate in una griglia di card `row row-cols-1 row-cols-md-3 g-3`.

*Domanda: se invece usassi `forkJoin` di RxJS con sette chiamate a `getApod`, quante richieste consumeresti dal limite della chiave?*
Sette: `forkJoin` lancia in parallelo sette richieste HTTP distinte (una per giorno) e ognuna conta nel limite orario della chiave. Con `start_date`/`end_date` ne basta **una** sola, quindi si consuma un settimo della quota (e c'è anche un solo round-trip di rete, invece di sette). Con la `DEMO_KEY` condivisa a scuola la differenza è molto pesante, perché si arriva molto prima al `429`.
