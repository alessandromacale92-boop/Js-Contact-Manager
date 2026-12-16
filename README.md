# Js Contact Manager

## Descrizione
Un gestore di contatti interattivo sviluppato in JavaScript, progettato per funzionare direttamente tramite console del browser e le relative finestre di dialogo. 

## Struttura del progetto
Js-Contact-Manager/
│
├── index.html
├── script.js
└── README.md

## Funzionalità
Il programma gestisce una lista di contatti (strutturata come un array di oggetti) e permette di scegliere tra diverse modalità tramite un menu gestito tramite switch:

* **Modalità A - Visualizzazione del primo contatto**

Permette di visualizzare rapidamente il primo contatto presente nell'elenco, mostrando nome, numero di telefono e indirizzo email.

* **Modalità B - Visualizzazione dell'ultimo contatto**

Permette di visualizzare rapidamente l'ultimo contatto presente nell'elenco, mostrando nome, numero di telefono e indirizzo email.

* **Modalità C - Visualizzazione di tutti i contatti**

Permette di visualizzare rapidamente tutti i contatti presenti nell'elenco, mostrando nome, numero di telefono e indirizzo email.

* **Modalità D - Aggiunta di un nuovo contatto**

Permette di aggiungere un nuovo contatto nell'elenco, richiedendo all'utente nome, numero di telefono e indirizzo email.

* **Modalità E - Ordinamento dei contatti**

Permette di ordinare l'elenco dei contatti in base alla proprietà scelta dall'utente: nome, numero di telefono e indirizzo email.

* **Modalità F - Ricerca di un contatto**

Permette di cercare un contatto all'interno dell'elenco in base alla proprietà scelta dall'utente: nome, numero di telefono e indirizzo email.

* **Modalità G - Uscita dal programma**

Permette all'utente di terminare l'esecuzione del programma e di uscire dal menu principale. 

## Come avviarlo
1. Clona o scarica questo repository sul tuo computer.
2. Apri file 'index.html' con un qualsiasi browser (Chrome, Firefox, Edge, ecc.).
3. Apri gli strumenti per sviluppatori premendo 'F12' (o 'Ctrl + Shift + I').
4. Seleziona la scheda console per visualizzare i risultati 

## Note dello sviluppo
* **Logica JavaScript ('script.js'):** il progetto è stato sviluppato interamente da zero con l'obiettivo di consolidare le conoscenze e le basi del linguaggio JavaScript attraverso l'applicazione pratica.

Durante lo sviluppo sono stati utilizzati i seguenti concetti fondamentali: 
- Variabili e operatori.
- Array e oggetti.
- Funzioni e parametri.
- Strutture condizionali (if/else, switch).
- Cicli (while, for...of).
- Metodi degli array ( push(), sort(), find() ).
- Interazione con l'utente tramite prompt().
- Output tramite console.log().

Il progetto rappresenta un primo esercizio pratico di applicazione e di concetti fondamentali di JavaScript.

* **Interfaccia ('index.html'):** template HTML/CSS di base utilizzato esclusivamente come supporto tecnico per eseguire facilmente lo script del browser.

## Sviluppi futuri
* **Differenziazione tra uscita e annullamento:** distinguere la mondalità G, che termina l'esecuzione del programma, dall'annullamento di una singola operazione tramite prompt(), che permette all'utente di interrompere l'operazione corrente senza uscire dal programma.
* **Eliminazione di un contatto:** introdurre una funzionalità che permette di selezionare ed eliminare un contatto dall'elenco.
* **Refactoring e ottimizzazione del codice:** migliorare l'organizzazione del codice, riducendo le ripetizioni di codice e la quantità di codice attraverso soluzioni più semplici, leggibili ed efficienti.
* **Persistenza dei dati tramite LocalStorage:** implementare il salvataggio permanente dei contatti nel browser attraverso localStorage, consentendo di conservare l'elenco anche dopo la chiusura o il riavvio del browser.
* **Sviluppo di un'interfaccia grafica tramite DOM:** realizzare un'interfaccia utente direttamente dalla pagina web, utilizzando la manipolazione del DOM (Document Object Model) per visualizzare e gestire dinamicamente i contatti, sostituendo l'interazione basata principalmente su console.log() e prompt().

* ## Stato del progetto
* **Versione 1.0 - Prima versione funzionante**
Il progetto è in fase di sviluppo e verrà aggiornato progressivamente con nuove funzionalità e miglioramenti.

## Autore
Progetto realizzato da Alessandro Macale.

