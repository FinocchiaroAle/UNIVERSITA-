#include <stdio.h>

typedef struct{
   char titolo[50];
   char autore[30];
   int anno;
   double prezzo;
}libro;


double calmedia(libro l[], int n){
double somma = 0;
int i = n-1;
    for(int i=0; i<n; i++){
        somma = somma + l[i].prezzo;
    }
    return somma/n;

}

int main(){
int n;
    printf("inserisci quanti libri :");
    scanf("%d", &n);
libro l[n];
for(int i=0; i<n; i++){
                printf("inserisci titolo :\n");
            scanf("%s", l[i].titolo);
                printf("inserisci autore :\n");
            scanf("%s", l[i].autore);
                printf("inserisci anno :\n");
            scanf("%d", &l[i].anno);
                printf("inserisci prezzo :\n");
            scanf("%lf", &l[i].prezzo);
    }

    double media = calmedia(l, n);
                    printf("media :%lf", media);


}