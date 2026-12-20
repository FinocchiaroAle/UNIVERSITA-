
#include <stdio.h>   // printf, scanf, FILE, fopen, fclose, fprintf...
#include <stdlib.h>  // malloc, free, exit, EXIT_SUCCESS, EXIT_FAILURE
#include <string.h>  // strlen, strchr, snprintf

// =====================================================
// STRUTTURE DATI
// =====================================================

// Contiene i nomi dei due file.
// Gli array hanno 20 posti: massimo 15 caratteri + ".txt" + '\0'.
typedef struct {
    char input[20];
    char output[20];
} Parametri;


// Contiene tutte le informazioni relative a un artigiano.
typedef struct {
    char nome[11];       // Massimo 10 caratteri + terminatore '\0'
    char cognome[11];    // Massimo 10 caratteri + terminatore '\0'
    int eta;
    int ordini;
    int pezzi;
    char turno;          // Un solo carattere
} Artigiano;


// Struttura autoreferenziale: ogni nodo contiene un artigiano
// e un puntatore al nodo successivo.
typedef struct Nodo {
    Artigiano dati;       // Informazioni dell'artigiano
    struct Nodo *next;   // Indirizzo del nodo successivo
} Nodo;


// =====================================================
// LIBERAZIONE DELLA MEMORIA
// =====================================================

static void libera(Nodo *a) {

    // Continuiamo finché esiste un nodo.
    while (a) {

        // Salviamo l'indirizzo del nodo successivo.
        // Ci serve perché tra poco libereremo quello attuale.
        Nodo *next = a->next;

        // Liberiamo la memoria occupata dal nodo corrente.
        free(a);

        // Passiamo al nodo successivo.
        a = next;
    }
}


// =====================================================
// PUNTO 1: LETTURA DEI PARAMETRI
// =====================================================

Parametri getParams(int argc, char *argv[]) {

    // Creiamo una variabile della struttura Parametri.
    Parametri p;

    // Controlliamo che siano stati inseriti esattamente
    // due argomenti dopo il nome del programma.
    // Controlliamo anche che i nomi non siano vuoti
    // e non superino 15 caratteri.
    if (argc != 3 || strlen(argv[1]) == 0 || strlen(argv[1]) > 15 ||
        strlen(argv[2]) == 0 || strlen(argv[2]) > 15) {

        // Scriviamo un messaggio di errore sullo standard error.
        // argv[0] contiene il nome del programma.
        fprintf(stderr,
                "Uso: %s input output (nomi senza estensione, max 15 caratteri)\n",
                argv[0]);

        // Terminiamo il programma segnalando un errore.
        exit(EXIT_FAILURE);
    }

    // Copiamo il primo argomento dentro p.input,
    // aggiungendo automaticamente l'estensione .txt.
    // sizeof p.input indica la dimensione massima dell'array.
    snprintf(p.input, sizeof p.input, "%s.txt", argv[1]);

    // Stessa operazione per il file di output.
    snprintf(p.output, sizeof p.output, "%s.txt", argv[2]);


    // Verifichiamo che il file di input esista e sia apribile.
    FILE *f = fopen(p.input, "r");

    // Se fopen restituisce NULL, significa che non è riuscito
    // ad aprire il file.
    if (!f) {
        perror(p.input);
        exit(EXIT_FAILURE);
    }

    // Chiudiamo il file dopo aver verificato che sia apribile.
    if (fclose(f) == EOF) {
        perror(p.input);
        exit(EXIT_FAILURE);
    }

    // Restituiamo la struttura contenente i due nomi.
    return p;
}


// =====================================================
// CALCOLO DELLA MEDIA
// =====================================================

float media(Artigiano a) {

    // Convertiamo pezzi in float per ottenere una divisione
    // con eventuali cifre decimali.
    // ordini è sempre maggiore di zero grazie ai controlli
    // effettuati durante la lettura del file.
    return (float)a.pezzi / a.ordini;
}


// =====================================================
// PUNTO 2: LETTURA DEL FILE E CREAZIONE DELLA LISTA
// =====================================================

Nodo *readFile(const char *nome) {

    // Apriamo il file in modalità lettura.
    FILE *f = fopen(nome, "r");

    // a rappresenta la testa della lista.
    // NULL significa che inizialmente la lista è vuota.
    Nodo *a = NULL;

    // Array temporaneo in cui leggeremo una riga del file.
    char riga[256];

    // Contatore delle righe, utile per segnalare gli errori.
    unsigned numero = 0;

    // Controlliamo se il file è stato aperto correttamente.
    if (!f) {
        perror(nome);
        exit(EXIT_FAILURE);
    }

    // Leggiamo il file una riga alla volta.
    // fgets restituisce NULL quando non riesce più a leggere.
    while (fgets(riga, sizeof riga, f)) {

        // Struttura temporanea che conterrà i dati letti.
        Artigiano dati;

        // Variabile utilizzata per verificare che non ci siano
        // caratteri aggiuntivi dopo i campi previsti.
        char extra;

        // Incrementiamo il numero della riga.
        ++numero;

        // Controlliamo che la riga sia valida.
        if ((!strchr(riga, '\n') && !feof(f)) ||

            // sscanf legge i dati dalla stringa riga.
            // %10s legge al massimo 10 caratteri per nome e cognome.
            // %d legge i tre numeri interi.
            // %c legge il carattere del turno.
            // L'ultimo %c controlla se esiste un campo extra.
            // Devono essere letti esattamente 6 campi.
            sscanf(riga, "%10s %10s %d %d %d %c %c",
                   dati.nome, dati.cognome,
                   &dati.eta, &dati.ordini,
                   &dati.pezzi, &dati.turno, &extra) != 6 ||

            // Controlliamo che i valori numerici siano validi.
            dati.eta < 0 ||
            dati.ordini <= 0 ||
            dati.pezzi < 0) {

            // Segnaliamo il numero della riga non valida.
            fprintf(stderr, "Dati non validi alla riga %u\n", numero);

            // Chiudiamo il file.
            fclose(f);

            // Liberiamo tutti i nodi già creati.
            libera(a);

            // Terminiamo il programma.
            exit(EXIT_FAILURE);
        }


        // Allochiamo dinamicamente la memoria per un nuovo nodo.
        // sizeof *n equivale a sizeof(Nodo).
        Nodo *n = malloc(sizeof *n);

        // Controlliamo se malloc è riuscita.
        if (!n) {

            fprintf(stderr, "Memoria insufficiente\n");

            // In caso di errore chiudiamo il file.
            fclose(f);

            // Liberiamo la lista già costruita.
            libera(a);

            exit(EXIT_FAILURE);
        }

        // Copiamo tutta la struttura temporanea dati
        // dentro il campo dati del nuovo nodo.
        n->dati = dati;


        // -------------------------------------------------
        // INSERIMENTO ORDINATO NELLA LISTA
        // -------------------------------------------------

        // pos è un puntatore a un puntatore di tipo Nodo.
        // Inizialmente contiene l'indirizzo della testa a.
        Nodo **pos = &a;

        // Continuiamo finché:
        // 1. esiste un nodo nella posizione considerata;
        // 2. la sua età è minore o uguale a quella del nuovo artigiano.
        //
        // &(*pos)->next significa: prendiamo l'indirizzo
        // del campo next del nodo corrente.
        while (*pos && (*pos)->dati.eta <= dati.eta) {

            // Spostiamo pos sul collegamento successivo.
            // In questo modo continuiamo a cercare la posizione giusta.
            pos = &(*pos)->next;
        }

        // Il nuovo nodo deve puntare al nodo che si trova
        // attualmente nella posizione pos.
        n->next = *pos;

        // Modifichiamo il collegamento per far puntare
        // la posizione pos al nuovo nodo.
        *pos = n;
    }


    // Controlliamo se durante la lettura si è verificato
    // un errore del file.
    int errore = ferror(f);

    // Chiudiamo il file. Se fclose fallisce, segnaliamo l'errore.
    if (fclose(f) == EOF)
        errore = 1;

    // Se c'è stato un errore di lettura o chiusura...
    if (errore) {

        fprintf(stderr, "Errore di lettura/chiusura di %s\n", nome);

        // Liberiamo la lista prima di terminare.
        libera(a);

        exit(EXIT_FAILURE);
    }

    // Restituiamo la testa della lista ordinata.
    return a;
}


// =====================================================
// PUNTO 3: RICERCA DEL NODO CON MEDIA MASSIMA
// =====================================================

/* Ricerca senza estrazione, per il punto 3. */

static const Nodo *trovaMax(const Nodo *a) {

    // best indica il nodo con la media più alta trovato finora.
    // All'inizio ipotizziamo che sia il primo nodo.
    const Nodo *best = a;

    // Scorriamo tutta la lista.
    // a = a->next permette di passare al nodo successivo.
    for (; a; a = a->next) {

        // Se la media del nodo corrente è maggiore
        // della media del nodo migliore...
        if (media(a->dati) > media(best->dati)) {

            // ...aggiorniamo il nodo migliore.
            best = a;
        }
    }

    // Restituiamo l'indirizzo del nodo con la media massima.
    return best;
}


// =====================================================
// PUNTO 4: ESTRAZIONE DEL NODO CON MEDIA MASSIMA
// =====================================================

/* Scollega e restituisce il nodo originale:
   nessuna copia o allocazione. */

Nodo *getMax(Nodo **a) {

    // Se la lista è vuota, non possiamo estrarre nulla.
    if (!*a)
        return NULL;

    // best punta al collegamento che contiene
    // il nodo con la media massima.
    // Inizialmente è il collegamento della testa.
    Nodo **best = a;

    // p scorre i collegamenti della lista.
    // Ogni volta passa all'indirizzo del next del nodo corrente.
    for (Nodo **p = a; *p; p = &(*p)->next) {

        // Confrontiamo la media del nodo corrente
        // con quella del nodo migliore.
        if (media((*p)->dati) > media((*best)->dati)) {

            // Salviamo il collegamento del nuovo nodo migliore.
            best = p;
        }
    }

    // n è il nodo originale che vogliamo estrarre.
    Nodo *n = *best;

    // Saltiamo il nodo estratto:
    // il collegamento che prima puntava a n
    // ora punta al nodo successivo a n.
    *best = n->next;

    // Scolleghiamo completamente il nodo estratto.
    // Ora n non punta più ad altri nodi della vecchia lista.
    n->next = NULL;

    // Restituiamo il nodo estratto.
    return n;
}


// =====================================================
// STAMPA DEI DATI
// =====================================================

static void stampaRecord(Artigiano a) {

    // Stampiamo tutti i campi dell'artigiano.
    // %11s, %12s e %4d stabiliscono la larghezza dei campi.
    // %5.2f stampa la media con due cifre decimali.
    printf("%11s %12s %4d %4d %4d %c %5.2f\n",
           a.nome, a.cognome,
           a.eta, a.ordini, a.pezzi,
           a.turno, media(a));
}


static void stampaLista(const Nodo *a) {

    // Scorriamo tutta la lista.
    for (; a; a = a->next)

        // Stampiamo i dati contenuti in ogni nodo.
        stampaRecord(a->dati);
}


// =====================================================
// SCRITTURA DEL FILE DI OUTPUT
// =====================================================

/* Restituisce eventuali errori per permettere al main
   di restituire lo stato corretto. */

int writeFile(const char *nome, const Nodo *b) {

    // Apriamo il file in modalità scrittura.
    // Se non esiste, viene creato.
    // Se esiste già, il contenuto precedente viene sovrascritto.
    FILE *f = fopen(nome, "w");

    // Se il file non si apre, segnaliamo l'errore.
    if (!f) {
        perror(nome);
        return 0;
    }

    // ok indica se la scrittura è avvenuta correttamente.
    int ok = 1;

    // Scorriamo tutti i nodi della lista B.
    for (; b; b = b->next) {

        // Copiamo i dati dell'artigiano in una variabile temporanea.
        Artigiano a = b->dati;

        // Scriviamo i campi nel file.
        // fprintf restituisce un valore negativo se si verifica
        // un errore durante la scrittura.
        if (fprintf(f, "%s %s %d %d %d %c %5.2f\n",
                    a.nome, a.cognome,
                    a.eta, a.ordini, a.pezzi,
                    a.turno, media(a)) < 0) {

            // Segnaliamo che qualcosa è andato storto.
            ok = 0;
            break;
        }
    }

    // Chiudiamo il file e controlliamo eventuali errori.
    if (fclose(f) == EOF)
        ok = 0;

    // Se la scrittura o la chiusura sono fallite,
    // mostriamo un messaggio.
    if (!ok)
        fprintf(stderr, "Errore di scrittura/chiusura di %s\n", nome);

    // Restituiamo 1 se tutto è andato bene, 0 altrimenti.
    return ok;
}


// =====================================================
// MAIN: COORDINA TUTTE LE FUNZIONI
// =====================================================

int main(int argc, char *argv[]) {

    // Richiamiamo getParams per ottenere i nomi dei file.
    Parametri p = getParams(argc, argv);

    puts("=======PUNTO 1=======");

    // Stampiamo i nomi dei file.
    printf("input = %s, output = %s\n\n", p.input, p.output);


    // Leggiamo il file e creiamo la lista A.
    // La lista B viene inizializzata vuota.
    Nodo *a = readFile(p.input), *b = NULL;


    // -------------------------------------------------
    // PUNTO 2
    // -------------------------------------------------

    puts("=======PUNTO 2=======");

    // Stampiamo tutti gli artigiani della lista A.
    stampaLista(a);


    // -------------------------------------------------
    // PUNTO 3
    // -------------------------------------------------

    puts("\n=======PUNTO 3=======");

    // Cerchiamo il nodo con la media massima.
    // best è un puntatore costante a Nodo:
    // non useremo questo puntatore per modificare il nodo.
    const Nodo *best = trovaMax(a);

    // Se la lista non è vuota, stampiamo il nodo migliore.
    if (best)
        stampaRecord(best->dati);
    else
        puts("Lista vuota");


    // -------------------------------------------------
    // PUNTO 4
    // -------------------------------------------------

    // Estraiamo al massimo tre nodi dalla lista A.
    // Il ciclo continua se:
    // i è minore di 3 e la lista A non è vuota.
    for (int i = 0; i < 3 && a; ++i) {

        // getMax scollega dalla lista A il nodo con media massima.
        Nodo *n = getMax(&a);

        // Inseriamo il nodo estratto in testa alla lista B.
        n->next = b;

        // Aggiorniamo la testa della lista B.
        b = n;
    }


    // Stampiamo le due liste dopo le estrazioni.
    puts("\n=======PUNTO 4=======\nLista A:");
    stampaLista(a);

    puts("Lista B:");
    stampaLista(b);


    // Scriviamo il contenuto della lista B nel file di output.
    int ok = writeFile(p.output, b);


    // Liberiamo tutta la memoria occupata dalla lista A.
    libera(a);

    // Liberiamo tutta la memoria occupata dalla lista B.
    libera(b);

    // Se la scrittura è riuscita restituiamo EXIT_SUCCESS,
    // altrimenti restituiamo EXIT_FAILURE.
    return ok ? EXIT_SUCCESS : EXIT_FAILURE;
}
