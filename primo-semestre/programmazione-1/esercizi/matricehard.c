#include<stdio.h>
int main(){

    int d,k,h;

    printf("inserisci la dimensione della matrice : ");
    scanf("%d", &d);
    int a[d][d];

    for(int i=0; i<d; i++){

        for (int j=0; j<d; j++){

            printf("popola la matrice alla posizione %d, %d :",i,j);
            scanf("%d", &a[i][j]);
        }
    }

        printf("stampo matrice\n");
      for(int i=0; i<d; i++){

            printf("\n");

        for (int j=0; j<d; j++){

            printf("%d ", a[i][j]);
    }}

    printf("\n");
    
    printf("inserisci le coordinate : ");
    scanf("%d %d", &h, &k);


    for(int i=0; i<d; i++){

        for (int j=0; j<d; j++){

        if(i>=h-1 && i<=h+1 && j>=k-1 && j<=k+1 && (i!=h || j!=k)){
            a[i][j]=0;
        }
        }
    }
        printf("stampo matrice\n");
      for(int i=0; i<d; i++){

            printf("\n");

        for (int j=0; j<d; j++){

            printf("%d ", a[i][j]);
    }}

}