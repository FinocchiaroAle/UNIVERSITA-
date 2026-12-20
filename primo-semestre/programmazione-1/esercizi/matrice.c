#include <stdio.h>


int matricediagonale(int d, int a[d][d]){
int c = 0;
    for(int i=0; i<d; i++){

        for (int j=0; j<d; j++){
            if(i !=j && a[i][j]!=0){
        c = c+1;
    }}}

if(c == 0){
    return 1;
}else{
    return 0;
}
}


int main(){

    int d;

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
               printf("\n");

            int z = matricediagonale( d, a);
            if(z == 1){
                    printf("la matrice è diagonale\n");
            }else{
                    printf("la matrice  NON è diagonale\n");
            }

 
}