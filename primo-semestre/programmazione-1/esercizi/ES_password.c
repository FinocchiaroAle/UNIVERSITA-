#include <stdio.h>
#include <string.h>

int main(){
       int a;
       char p[10],p2[10];
      printf("digita 1 ed entra nel menu : ");
      scanf("%d", &a);
    while(a != 0){

        printf("1) seleziona una password :\n");
            printf("2) cambia la password o inseriscila la prima volta:\n");
                    printf("0) esci\n");
        scanf("%d", &a);
    switch(a){
        case 1:    
        printf("digita la password corretta : ");
        scanf("%9s", p2);
        if(strcmp(p, p2) == 0){
            printf("password corretta\n");
        }else{printf("password errata\n");
            if(p[0] == '\0'){
             printf("devi ancora impostare una password :\n");
        }
            break;

        case 2:
          printf("cambia o aggiungi la password: ");
          scanf("%9s", p);
          printf("password salvata correttamante \n");
          break;
}
}
}
}