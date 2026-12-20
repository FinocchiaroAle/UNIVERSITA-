#include <stdio.h>
#include <stdlib.h>
#include <string.h>


typedef struct{
    char nome[20];
    double prezzo;
    int quantita;
}prodotto;

int getproducts(FILE *f, prodotto prodotti[]){
    prodotto p;
    int i=0;
          while(fscanf(f, "%19s %lf %d\n", p.nome, &p.prezzo, &p.quantita) == 3){
          prodotti[i] = p;
            i++;
    }
    return i;
}

void totprod(prodotto prodotti[], int i, FILE *f2){
    prodotto p;
    double totale[i];
    double tot = 0;
    while(i > 0){
        i--;
        totale[i] = (prodotti[i].prezzo * prodotti[i].quantita);
        tot = tot + totale[i];
        fprintf(f2, "%19s %lf %d %lf\n", prodotti[i].nome, prodotti[i].prezzo, prodotti[i].quantita, totale[i]);
    }

    fprintf(f2, "%lf\n", tot);

}



int main(){

    FILE *f1 = fopen("prodotti.txt", "r");
    FILE *f2 = fopen("risultato.txt", "w");
    char riga[100];

    if(f1 == NULL){
        exit(1);
    }

    prodotto prodotti[20];
    int n = getproducts(f1, prodotti);
    printf("prodotti : \n");
int i = n;
while (n > 0){
        n--;
    printf("%19s %lf %d\n", prodotti[n].nome, prodotti[n].prezzo, prodotti[n].quantita);
}
printf("\n");
    totprod(prodotti, i, f2);

    fclose(f2);
    f2 = fopen("risultato.txt", "r");
     while(fgets(riga, sizeof(riga), f2) != NULL){
           printf("%s", riga);
    }

fclose(f1);
fclose(f2);

}


