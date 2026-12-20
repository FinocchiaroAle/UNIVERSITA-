#include <stdio.h>


void calcolaMinMax(int a, int b, int *min, int *max){

    if(a>b){
    *max = a;
        *min = b;
        printf("il maggiore è %d", *max);
        printf("il minore è %d ", *min);
           
    }else{
        *max = b;
        *min = a;
        printf("il maggiore è %d", *max);
        printf("il minore è %d ", *min);
    }

}

int main(){
    int a,b;
    int min,max;
 
    printf("inserisci a :");
    scanf(" %d", &a);
    printf("inserisci b :");
    scanf(" %d", &b);
    
 calcolaMinMax(a, b, &min, &max);

}