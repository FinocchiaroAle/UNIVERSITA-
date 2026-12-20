#include <stdio.h>

int main(){


    int sales[5][4];
    int agente=0;
    int prodotto=0;
    int vendita=0;
    int totagente=0;
    int totprodotto=0;
    int c;



    for(int i=0; i<4; i++){

        for(int j=0; j<5; j++){
      sales[j][i]=0;

        }

    }

        printf("entra nel menu: ");
          scanf("%d", &c);
while(c!=0){

       printf("1. Inserisci una nuova distinta\n");
    printf("2. Termina inserimento\n");

    scanf("%d", &c);

switch (c){

 

    case 1:

            printf("inserisci numero prodotto, numero agente e totale vendita :");
            scanf("%d %d %d", &prodotto, &agente, &vendita);
            sales[prodotto-1][agente-1] += vendita;
            break;



    case 2:

    for(int i=0; i<5; i++){
    printf("%d   ", i+1);
}
printf("\n");
     for(int i=0; i<4; i++){
    
        for(int j=0; j<5; j++){

                   printf("%d   ", sales[j][i]);

        }
          printf("A%d\n", i+1);
        
    }

       printf("    \n");
    for(int i=0; i<4; i++){
        for(int j=0; j<5; j++){
            totagente = totagente + sales[j][i];
        }
        printf("agente %d ha totalizzato %d dollari \n", i+1, totagente);
        totagente=0;
        
    }
    c=0;
  printf("\n");

    for(int i=0; i<5; i++){
        for(int j=0; j<4; j++){
               totprodotto = totprodotto + sales [i][j];
        }
        printf("Prodotto %d ha fatto %d dollari \n", i+1, totprodotto);
        totprodotto=0;
        
    }
    c=0;
}         
}

}
