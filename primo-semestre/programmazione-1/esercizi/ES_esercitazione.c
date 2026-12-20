#include <stdio.h>
#include <string.h>

#define SIZE 20

int main(){

    char testo[SIZE];
    char formato[20];

    snprintf(formato, sizeof(formato), "%%%zus", sizeof(testo) - 1);

    puts("inserisci una parola di max 19 caratteti :");
    scanf(formato, testo);
int j=0;
while(testo[j]){
   j++;
}

for(int i = j; i>=0; i--){
    printf("%c",testo[i]);
}
    printf("\n");
printf("%s ha %d caratteri ", testo, j);
}