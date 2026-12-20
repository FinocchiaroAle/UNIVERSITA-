#include <stdio.h>

int main(){

    int l;
    double m;
    printf("digita la dimensione dell'array : ");
    scanf("%d", &l);
        double a[l];

    for(int i=0; i<l; i++){
        printf("popola l'array alla posizione %d : ", i);
        scanf("%lf", &a[i]);
        m = m + a[i];
    }
    m = m/2;

    printf("la media e' : %lf\n", m);

}