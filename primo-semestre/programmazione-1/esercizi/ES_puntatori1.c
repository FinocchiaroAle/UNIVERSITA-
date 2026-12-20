#include <stdio.h>

int main(){
    int a = 10;
    int b = 25;
    int *ptr1 = &a;
        int *ptr2 = &b;
    
    
    *ptr1 = *ptr2;
    *ptr2 = 100;

    printf("il valore di a dal puntatore è : %d\n", *ptr1);
        printf("il valore di b dal puntatore è : %d\n", *ptr2);


}