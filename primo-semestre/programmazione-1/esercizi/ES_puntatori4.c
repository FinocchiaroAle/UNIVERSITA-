#include <stdio.h>



void modifica(int *x, int *y, int *z){
    int t;
    t = *y;
    *y = *x;
    *x = t;
    *z = *x + *y;
    }


int main(){
int a,b,c;


        printf("inserisci a :\n");
        scanf("%d", &a);
          printf("inserisci b :\n");
        scanf("%d", &b);
          printf("inserisci c :\n");
        scanf("%d", &c);
int *x = &a;
int *y = &b;
int *z = &c;
        modifica(&a ,&b ,&c);

          printf("a %d:\n",*x);
          printf("b %d:\n",*y);
          printf("c %d:\n",*z);

        
        

}