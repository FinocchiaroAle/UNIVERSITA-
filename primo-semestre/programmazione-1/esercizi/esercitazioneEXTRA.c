#include <stdio.h>

    int square(int number) {
        return number * number;
    }

int main (void){

    for ( int x = 2; x <= 10; ++x) {
        printf("%d ", square(x));
    }

    puts("");

}