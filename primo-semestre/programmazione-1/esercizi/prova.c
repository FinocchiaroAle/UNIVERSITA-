/* =====================================================
   TEORIA DI PROGRAMMAZIONE 1 - VERSIONE SEMPLICE

   COME CERCARE UN ARGOMENTO:
   premi Ctrl+F e scrivi la sigla, ad esempio  @FOR
   (ogni argomento ha una sigla che inizia con @)

   INDICE
   @LIBRERIE      librerie da includere
   @MACRO         #define
   @VARIABILI     int, float, char, bool
   @PRINTF        stampare a schermo
   @CONFRONTI     ==  !=  >  <  >=  <=
   @LOGICI        &&  ||  !
   @IF            if, else if, else
   @MODULO        resto della divisione %
   @TERNARIO      ? :
   @WHILE         ciclo while
   @DOWHILE       ciclo do while
   @FOR           ciclo for
   @BREAK         break e continue
   @RETURN        fine del programma
   ===================================================== */


/* @LIBRERIE
   Servono per usare funzioni gia' pronte.
   stdio.h   -> printf (stampare)
   stdbool.h -> bool (vero/falso)                              */
#include <stdio.h>
#include <stdbool.h>


/* @MACRO
   #define da' un nome a un valore o a una condizione.
   Si scrive FUORI dal main e SENZA punto e virgola.
   Ogni volta che il compilatore trova COND, scrive (x == y). */
#define COND (x == y)


int main() {

    /* @VARIABILI
       Una variabile e' una scatola che contiene un valore.
       int   = numero intero      (es. 5)
       float = numero decimale    (es. 2.5f)
       char  = un carattere       (es. 'A')
       bool  = vero o falso       (true / false)                 */
    int x = 2;
    int y = 3;


    /* @PRINTF
       Stampa a schermo. Dentro le virgolette si mette
       un segnaposto per ogni valore da stampare:
       %d = intero    %f = decimale    %c = carattere
       %s = testo     \n = vai a capo                            */
    printf("x = %d\n", x);
    printf("y = %d\n", y);


    /* @CONFRONTI
       ==  uguale        !=  diverso
       >   maggiore      <   minore
       >=  maggiore o uguale     <=  minore o uguale
       Il risultato e' 1 (vero) oppure 0 (falso).
       ATTENZIONE:  =  assegna    ==  confronta                  */
    printf("x == y: %d\n", x == y);

    bool condition = (x == y);        // salva vero/falso in una variabile
    printf("condition = %d\n", condition);


    /* @LOGICI
       &&  AND : vero se TUTTE e due sono vere
       ||  OR  : vero se ALMENO UNA e' vera
       !   NOT : inverte (vero diventa falso)                    */
    printf("AND: %d\n", x < y && y == 3);
    printf("OR:  %d\n", x > y || y == 3);
    printf("NOT: %d\n", !(x == y));


    /* @IF
       if      -> se la condizione e' vera, esegue il blocco
       else if -> altrimenti, prova un'altra condizione
       else    -> altrimenti, se nessuna era vera                */
    if (x > y) {
        printf("x e' maggiore di y\n");
    } else if (x == y) {
        printf("x e' uguale a y\n");
    } else {
        printf("x e' minore di y\n");
    }


    /* @MODULO
       % da' il RESTO di una divisione.
       Esempio: 7 / 3 = 2 con resto 1, quindi 7 % 3 = 1.
       Se n % 2 == 0 il numero e' pari, altrimenti e' dispari.   */
    int numero = 7;
    printf("7 %% 3 = %d\n", 7 % 3);

    if (numero % 2 == 0) {
        printf("Il numero e' pari\n");
    } else {
        printf("Il numero e' dispari\n");
    }


    /* @TERNARIO
       E' un if/else scritto in una riga:
       condizione ? valore_se_vera : valore_se_falsa             */
    int h = 5;
    int k = 7;
    int massimo = (h > k) ? h : k;    // se h > k prende h, altrimenti k
    printf("Massimo: %d\n", massimo);

    printf("COND: %d\n", COND);       // usa la macro definita sopra


    /* @WHILE
       Ripete MENTRE la condizione e' vera.
       La condizione si controlla PRIMA di ogni giro.
       Se e' subito falsa, non entra mai nel ciclo.
       Ricorda di cambiare la variabile (i++), altrimenti
       il ciclo non finisce mai!                                 */
    int i = 1;
    printf("\nWHILE: ");
    while (i <= 5) {
        printf("%d ", i);
        i++;                          // i++ significa i = i + 1
    }


    /* @DOWHILE
       Come il while, ma la condizione si controlla DOPO.
       Quindi il blocco viene eseguito SEMPRE almeno una volta.
       Dopo while(...) c'e' il punto e virgola.                  */
    int j = 10;
    printf("\nDO WHILE: ");
    do {
        printf("%d ", j);             // stampa 10 anche se la condizione e' falsa
        j++;
    } while (j <= 5);


    /* @FOR
       Mette tutto in una riga:  for (inizio; condizione; passo)
       1) inizio:     int n = 1   (si fa una volta sola)
       2) condizione: n <= 5      (se e' vera, entra)
       3) passo:      n++         (si fa alla fine di ogni giro)
       Si usa quando sai quante volte ripetere.                  */
    printf("\nFOR: ");
    for (int n = 1; n <= 5; n++) {
        printf("%d ", n);
    }


    /* @BREAK
       break    -> esce subito dal ciclo
       continue -> salta questo giro e passa al successivo       */
    printf("\nBREAK e CONTINUE: ");
    for (int n = 1; n <= 10; n++) {
        if (n == 3) {
            continue;                 // salta il 3
        }
        if (n == 6) {
            break;                    // si ferma al 6
        }
        printf("%d ", n);
    }
    printf("\n");


    /* @RETURN
       return 0 = il programma e' finito senza errori.           */
    return 0;
}