#include <stdio.h>
#include <time.h>
#include <stdlib.h>
#include <string.h>
#define MAX_N 100
#define MAX_L 50



int check_local_constraints(const char *pw){

int minuscola = 0;
int maiuscola = 0;
int cifra = 0;
int speciale = 0;
int consecutivo = 0;

  for(int i=0; i < strlen(pw); i++){
     if(pw[i] >= 'A' && pw[i] <= 'Z'){
        maiuscola = 1;
     }
     if(pw[i] >= 'a' && pw[i] <= 'z'){
        minuscola = 1;

     }
     if(pw[i] >= '0' && pw[i] <= '9'){
        cifra = 1;

     }
    
      if (pw[i] == '!' || pw[i] == '@' || pw[i] == '#' ||
        pw[i] == '$' || pw[i] == '%' || pw[i] == '&' ||
        pw[i] == '*' || pw[i] == '?')
        speciale = 1;
      }
     
         for (int i = 0; i < strlen(pw) - 2; i++){
        if(pw[i] == pw[i+1] && pw[i+1] == pw[i+2]){
        consecutivo = 1;
        }
    }
    
  if (minuscola && maiuscola && cifra && speciale && !consecutivo){
    return 1;
  }
else{
    return 0;
}
}


int is_duplicate(const char pw[][MAX_L+1], int N, int idx){

  for(int i=0; i < idx; i++){
 if (strcmp(pw[idx], pw[i]) == 0) {
        return 1;
    }
  }
    return 0;
}

int hamming_distance(const char *a, const char *b){
int distanza = 0;
    for(int i=0;  a[i] != '\0'; i++){

        if(a[i] != b[i]){
           distanza++;
        }

    }
    return distanza;


}


int main(){

int l=0;  //lunghezza password
int n=0;  //numero di password
int i=0;
char caratteri[] = "abcdefghijklmnopqrstuvwxyz"
                   "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                   "0123456789"
                   "!@#$%&*?";



while (i!=1){
printf("Inserisci la lunghezza L delle password (tra 6 e 50)\n");
printf("Inserisci la quantità di password (tra 1 e 100)\n");
scanf("%d %d", &l, &n);

if(l<6 || l>50 || n<1 || n>100){
printf("ERRORE\n");
}else{
    i=1;
}
}
char passwords[MAX_N][MAX_L+1];
   srand((unsigned int)time(NULL));


   do{
for(int i=0; i<n; i++){
       printf("%d) ", i);
    for(int j = 0; j < l; j++){

        int g = rand() % (sizeof(caratteri) - 1) ;
        passwords[i][j] = caratteri[g];
        printf(" %c", passwords[i][j]);

    }
          passwords[i][l] = '\0';
        printf("\n");
  check_local_constraints(passwords[i]);

  is_duplicate(passwords, n, i);



   }
}while( check_local_constraints(passwords[i]) == 0 && is_duplicate(passwords, n, i) == 1);

int m = 0;
   for (int i = 0; i < n; i++) {
    for (int j = i + 1; j < n; j++) {

        int distanza = hamming_distance(passwords[i], passwords[j]);

        if (2 * distanza < l) {
            m++;
        }
    }
}

printf("Password simili: %d\n", m);
}


