#include <stdio.h>


void modifica(int *x, int *y){
*x = 10;
*y = 30;
}
int main(){
    int a=5;
    int b=20;   

    int *x = &a;
      int *y = &b;
    modifica(&a, &b);
      printf("a : %d\n", *x);
        printf("b : %d\n", *y);
    



}