#include <stdio.h>

int main(void){
  
   int a = 10;
   int b = 20;
   int c = 30;

   int *x = &a;
   int *y = &b;
   int *z = &c;


   *x = *y;
   *y = *x + *z;

   printf("a : %d\n", *x);
      printf("b : %d\n", *y);
         printf("c : %d\n", *z);

}

