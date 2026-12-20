#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <math.h>

#define ROUND 5
#define DADOMIN 1
#define DADOMAX 6

int estrazione(int, int){
int VALORE_ESTRATTO = rand() % (DADOMIN - DADOMAX + 1) + DADOMIN;
return VALORE_ESTRATTO;
}

int PARTITA(void){

    int d1utente = estrazione(DADOMIN, DADOMAX);
     int d2utente = estrazione(DADOMIN, DADOMAX);
      int d1pc = estrazione(DADOMIN, DADOMAX);
       int d2pc = estrazione(DADOMIN, DADOMAX);
       
       int sommautente = d1utente + d2utente;
       int sommapc = d1pc + d2pc;

           printf("Tu: dadi %d e %d -> Totale: %d\n", d1utente, d2utente, sommautente);
    printf("PC: dadi %d e %d -> Totale: %d\n", d1pc, d2pc, sommapc);
 
      if (sommautente > sommapc) {
        printf(" Esito: Hai vinto tu!\n\n");
        return 1;
    } else if (sommautente < sommapc) {
        printf(" Esito: Ha vinto il PC!\n\n");
        return -1;
    } else {
        printf(" Esito: Pareggio!\n\n");
        return 0;
    }
        
       }

       int stampareport(int VU, int VPC, double percentualeut, double percentualepc, int pareggi){
  
        printf("UTENTE\n");
        printf("VITTORIE   : %d\n", VU);
        printf("SCONFITTE   : %d\n", ROUND-VU);
        printf("PERCENTUALE VITTORIE   : %lf\n", percentualeut);

        printf("MACCHINA\n");
        printf("VITTORIE   : %d\n", VPC);
        printf("SCONFITTE   : %d\n", ROUND-VPC);
        printf("PERCENTUALE VITTORIE   : %lf\n", percentualepc);

                printf("PAREGGI   : %d\n", pareggi);
    }


int main(){
    srand(time(NULL));
    int scelta = 0;
      int i=0;
      int VU = 0;
      int VPC = 0;
      int pareggi = 0;
       printf("1) gioca :");
    scanf("%d", &scelta);
    if(scelta == 1){

    while(i < ROUND){
          printf("-------PARTITA %d-------\n", i+1);

        int R = PARTITA(); 
       

             if ( R == 1) {
           VU++;
             } else if ( R == -1) {
           VPC++;
              } else if(R == 0){
                pareggi++;
         }
         i++;
        }
    }
            double percentualeut = ((double)VU / ROUND) * 100.0;
             double percentualepc = ((double)VPC / ROUND) * 100.0;
    int risultati = stampareport(VU, VPC, percentualeut, percentualepc, pareggi); 

    }

