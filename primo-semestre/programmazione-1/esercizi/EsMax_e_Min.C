#include <stdio.h>

int main(){
 
    int a,b;

    printf("inserisci due nuemri\n");
    scanf("%d %d", &a, &b);

    if(a > b){
        printf("il numero più grande è : %d\n", a);
        printf("il numero più piccolo è : %d\n", b);
        
    }
    else if (a == b){
         printf("i numeri sono uguali\n");
    }else 
    {
     printf("il numero più grande è : %d\n", b);
        printf("il numero più piccolo è : %d\n", a);
    }
    

}