#include <stdio.h>
int main(){

    int a[5];


    for(int i=0; i<5; i++){

        printf("inserisci il  %d valore :\n", i+1);
        scanf("%d", &a[i]);
        
     }
         int *ptr = a; 
         int max = *ptr;
            int somma = 0; 

          for(int i=0; i<5; i++){
        if(max < *ptr){
            max = *ptr;
        }
        somma += *ptr;
*ptr++;
     }

      printf("somma = %d :\n", somma);
          printf("max = %d :\n", max);
}