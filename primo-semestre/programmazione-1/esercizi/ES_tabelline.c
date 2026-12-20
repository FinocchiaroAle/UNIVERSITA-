#include <stdio.h>

int main(){
    int a,b,r;
    printf("inserisci un numero :");
    scanf("%d", &a);
    printf("quante volte vuoi moltiplicato : %d? :", a);
    scanf("%d", &b);

    for(int i=0; i<b; i++){
        r=a*i;
        printf("%d  x %d = %d\n", a ,i, r);
        r=0;
    }




}