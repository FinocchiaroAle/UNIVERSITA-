#include <stdio.h>
#include <time.h>
#include <stdlib.h>

#define LANCI 30

int main(void){

    srand(time(NULL));

    int f1=0, f2=0, f3=0, f4=0, f5=0, f6=0;

    for(int i=0; i < LANCI; i++){
        
        int faccia = rand() % 6 + 1;

        switch(faccia){

            case 1:
            f1++;
            break;


            case 2:
            f2++;
            break;


            case 3:
            f3++;
            break;


            case 4:
            f4++;
            break;


            case 5:
            f5++;
            break;


            case 6:
            f6++;
            break;

        }

    }

    printf(" la faccia 1 è uscita %d volte \n", f1);
        printf(" la faccia 2 è uscita %d volte \n", f2);
            printf(" la faccia 3 è uscita %d volte \n", f3);
                printf(" la faccia 4 è uscita %d volte \n", f4);
                    printf(" la faccia 5 è uscita %d volte \n", f5);
                        printf(" la faccia 6 è uscita %d volte \n", f6);

                    

}