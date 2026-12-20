#include <stdio.h>

#define POSTI_TOTALI 10
#define PRIMA 0, 4       // Indici prima classe: da 0 a 4
#define ECONOMICA 5, 9   // Indici economica: da 5 a 9
#define FFLUSHIN while(getchar() != '\n')
// PROTOTIPI
int assegnaPosto(int aereo[], int da, int a);
void stampaAereo(const int aereo[], int dimensione);

int main(void) {
    // Array di 10 posti, tutti inizialmente a 0 (liberi)
    int aereo[POSTI_TOTALI] = {0}; 
    int sceltaposto = 0;
    int i=0;
    int posto;
    char scelta;

    while(i < POSTI_TOTALI){
   printf("1) per stare in prima classe \n");
     printf("2) per stare in economica \n");
        printf("3) visualizza stato \n");
        scanf("%d", &sceltaposto);
        FFLUSHIN;

        switch(sceltaposto){
            case 1:
                  posto = assegnaPosto(aereo, PRIMA);
            if(posto != -1){
                  printf("posto prenotato! \n");
                  i++; 

            }else{
                printf("posti pieni, vuoi stare in economica? s/n \n"); 
                scanf("%c", &scelta);
                FFLUSHIN;

                if(scelta == 's'){
                             posto = assegnaPosto(aereo, ECONOMICA);
                      if(posto != -1){
                         printf("posto prenotato! \n");
                        i++;
            }else{printf("tutto occupato pagliaccio\n"); }
                    
                }else if(scelta == 'n'){
                    printf("prossimo aereo tra 3 ore pagliaccio\n"); 
                }
            };
            break;

            case 2:
                   posto = assegnaPosto(aereo, ECONOMICA);
            if(posto != -1){
                  printf("posto prenotato! \n");
                  i++; 
            }else{
                printf("posti pieni, vuoi stare in prima? s/n \n"); 
                scanf("%c", &scelta);
                FFLUSHIN;

                if(scelta == 's'){
                             posto = assegnaPosto(aereo, PRIMA);
                      if(posto != -1){
                        i++;
            }else{printf("tutto occupato pagliaccio\n"); }
                    
                }else if(scelta == 'n'){
                    printf("prossimo aereo tra 3 ore pagliaccio\n"); 
                }
            };
            break;

            case 3:
                stampaAereo(aereo, POSTI_TOTALI);

        }
          
    }
 stampaAereo(aereo, POSTI_TOTALI);
}

/* 
 * ESERCIZIO 1:
 * Cerca il primo posto con valore 0 tra l'indice 'da' e l'indice 'a'.
 * Se lo trova:
 *   - imposta la cella a 1 (occupato)
 *   - restituisce il numero del posto reale (cioè indice + 1)
 * Se non trova nessun posto libero nell'intervallo:
 *   - restituisce -1
 */

int assegnaPosto(int aereo[], int da, int a) {
    for(int i = da; i<= a; i++){
        if(aereo[i] == 0){
            aereo[i] = 1;
            return i+1;
        }
    } return -1;
}

/* 
 * ESERCIZIO 2:
 * Scorre tutto l'array da 0 a dimensione-1.
 * Per ogni posto stampa una riga come questa:
 * "Posto 1: Occupato" oppure "Posto 1: Libero"
 * SUGGERIMENTO: usa l'operatore ternario per decidere tra "Occupato" e "Libero"!
 */
void stampaAereo(const int aereo[], int dimensione) {
    for(int i=0; i<dimensione; i++){
        if(aereo[i]!=0){
        printf("posto %d occupato\n", i+1);
        }else printf("posto %d libero\n", i+1);

    }
   
}