#include <stdio.h>
#include <stdlib.h>

typedef struct nodo{
    int dato;
    struct nodo *next;
}nodo;



int main(){

nodo *n1;
nodo *n2;

n1 = malloc(sizeof(nodo));
n2 = malloc(sizeof(nodo));

n1->dato = 10;
n2->dato = 20;

n1->next = n2;
n2 -> next = NULL;

nodo *temp = n1;

while(temp != NULL){
    printf("%d\n", temp->dato);
    temp = temp->next;
}





}