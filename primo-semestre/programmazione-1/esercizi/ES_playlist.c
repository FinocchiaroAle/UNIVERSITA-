#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct{
    char nome[50];
    int durata;
}canzone;


typedef struct nodo{
    canzone c;
    struct nodo *next;
}nodo;



nodo *inserisci(nodo *head, canzone c1){                                 // INSERISCI CANZONI

 nodo *nuovo = malloc(sizeof(nodo));

 nuovo -> c = c1;
 nuovo -> next = head;
 head = nuovo;

 return nuovo;
}

void *visualizza(nodo *head){                                         //VISUALIZZA CANZONI
    nodo *temp = head;
        printf("PLAYLIST : \n");
    while (temp != NULL){
        printf("nome : %s durata: %d \n", temp->c.nome, temp->c.durata);
     temp = temp -> next;
    }
            printf("\n");
}

int cercacanzoni(nodo *head, char nome[]){
      nodo *temp = head;
      int r = 0;
    while (temp != NULL){
        if (strcmp(temp->c.nome, nome) == 0){
            return 1;
        }else{
            temp = temp -> next;
        }
    }
    if(r == 0){
        return 0;
    }
}

nodo *elimina(nodo *head, char nome[]){
    nodo *temp = head;
    nodo *prec = NULL;
 
    while (temp != NULL){
        if (strcmp(temp->c.nome, nome) == 0){

            if(temp == head){
                head = temp->next;
                free(temp);
                break;
            }else{
                prec->next = temp->next;
                free(temp);
                break;
            }
            
        }else{
            prec = temp;
            temp = temp->next;
        }
    }
    return head;

}


int main(){
    canzone c;
    int n = 0, s = 0;
    struct nodo *head = NULL;


    printf("trasi ");
    scanf("%d", &n);


    while (n){
           printf("1) inserisci \n ");
              printf("2) visualizza \n ");
                 printf("3) cerca canzone \n ");
                    printf("4) elimina una canciòn \n");
                        printf("5) ESCI\n");
    scanf("%d", &s);


        switch (s){
            case 1:

                printf("inserisci nome canzone e durata:\n");
                getchar();
                 fgets(c.nome, sizeof(c.nome), stdin);
                 scanf(" %d", &c.durata);
                 head = inserisci(head, c);
                 if(head != NULL){
                        printf("apposto\n");
                 }
                 break;
    
            case 2:
                visualizza(head);
                break;
            case 3:

            printf("inserisci nome canzone da cercare \n");
            getchar();
             fgets(c.nome, sizeof(c.nome), stdin);
             int cerca = cercacanzoni(head, c.nome);

             if(cerca == 1){
                printf("canzone trovata!\n");
             }else{
                 printf("non c'è bro\n");
             }break;

            case 4:
             printf("inserisci nome canzone da eliminare \n");
            getchar();
             fgets(c.nome, sizeof(c.nome), stdin);
             head = elimina(head, c.nome);

            case 5:
            exit(1);
        }
    }




}