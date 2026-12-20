#include <stdio.h>

int main(void){

    FILE *files = NULL;

    files = fopen("spesa.txt", "w");

    if(files == NULL){
        printf("file non aperto ");
    }
    else{
        char nome[30];
        double prezzo;
        int quantita;
int i = 0;
        while(i<5){
        printf("inserisci nome prodotto, prezzo e quantità :");
        scanf("%29s %lf %d", nome, &prezzo, &quantita);
                fprintf(files, "%29s %lf %d\n", nome, prezzo, quantita);
        i++;
        }
    

    fclose(files);
 if(files == NULL){
        printf("file non aperto ");
    }
    
    files = fopen("spesa.txt", "r");
          while(fscanf(files, "%29s %lf %d\n", nome, &prezzo, &quantita) == 3){
              printf("%29s %lf %d\n", nome, prezzo, quantita);
    }
}



    
}
