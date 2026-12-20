#include <stdio.h>
#include <string.h>
#include <stdlib.h>

unsigned int derive_seed(const char *password){
unsigned int seed = 0;
for(int i = 0; password[i] != '\0'; i++){
    seed = seed * 31 + (unsigned char)password[i];
}
return seed;
}

void build_map(unsigned char map[256], unsigned int seed) {

    for(int i = 0; i < 256; i++){
        map[i] = i;
    }
    srand(seed);

    for(int i = 255; i > 0; i--){
    int j = rand() % (i + 1);
        unsigned char temp = map[i];
        map[i] = map[j];
        map[j] = temp;
    }



}

void build_reverse_map(unsigned char map[256], unsigned char inv_map[256]) {

    for(int i = 0; i < 256; i++){
        inv_map[map[i]] = i;
    }

}


int main(){


char modalita;
char password[256];
char testo[1000];
unsigned char map[256];
unsigned char inv_map[256];

while (1){
      printf("C = codifica\n");
     printf("D = decodifica\n");
         scanf(" %c", &modalita);
         getchar();

         if(modalita == 'c' || modalita == 'd' || modalita == 'C' || modalita == 'D' ){

            printf("Inserisci la password : ");
            fgets(password, 256, stdin);
            password[strcspn(password, "\n")] = '\0';
 
            while (password[0] == '\0') {
            printf("Errore: password vuota.\n");
             printf("Inserisci la password (max 255 car.): ");
             fgets(password, 256, stdin);
              password[strcspn(password, "\n")] = '\0';
}
break;
         }else{
             printf("Errore\n");
         }

}
            printf("Inserisci la frase : ");
            fgets(testo, 1000, stdin);
            testo[strcspn(testo, "\n")] = '\0';
           unsigned int seed = derive_seed(password);

           build_map(map, seed);
           build_reverse_map(map, inv_map);

            if(modalita == 'c' || modalita == 'C'){
                for(int i = 0; testo[i] != '\0'; i++){
                    testo[i]= map[(unsigned char)testo[i]];
                }

            }  else if(modalita == 'd' || modalita == 'D' ){
                    for(int i = 0; testo[i] != '\0'; i++){
                    testo[i]= inv_map[(unsigned char)testo[i]];
                }
            }

            for(int i = 0; testo[i] != '\0'; i++){
                   printf(" %c",testo[i]);
                }
    
           
      








}