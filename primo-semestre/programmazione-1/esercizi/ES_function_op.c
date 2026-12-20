#include <stdio.h>
#include <stdbool.h>

int somma(int a, int b, double r){
r=a+b;
return r;
}

int sottrazione(int a, int b, double r){
r=a-b;
return r;
}

int moltiplicazione(int a, int b, double r){
r=a*b;
return r;
}

int divisione(int a, int b, double r){
    r=a/b;
return r;
}


int main(){
    int a,b,c;
    double r;

    printf("digita 1 per la calcoaltrice : ");
    scanf("%d", &c);

        printf("inserisci il primo numero : ");
         scanf("%d", &a);
            printf("inserisci il secondo numero  : ");
             scanf("%d", &b);

    while(c != 0){

               printf("1)somma  : \n");
                      printf("2) sottrazione  : \n");
                             printf("3)moltiplicazione  : \n");
                                    printf("4)divisione : \n");
                                      printf("0)esci : \n");
                                    scanf("%d", &c);
        switch(c){

            case 1:
            r=somma(a, b, r);
            printf("la somma è %lf\n", r);
            break;

               case 2:
            r=sottrazione(a, b, r);
            printf("la sottrazione è %lf\n", r);
            break;

               case 3:
            r=moltiplicazione(a, b, r);
            printf("la moltiplicazione è %lf\n", r);
            break;

               case 4:
               if(b == 0){
                printf("non si può dividere per zero coglione \n");
               }else if(a<b){
                printf("%d è più piccolo di %d coglione\n",a , b);
               }else{
            r=divisione(a, b, r);
            printf("la divisione è %lf\n", r);
               }
         
            break;

            
        }

    }

}