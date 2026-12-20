#include <stdio.h>


double calculateCharges (int ore){
    double costo;
    if(ore <3){
        costo = 0;
        costo = costo + ore;
    }else{
        costo = 2;
        double oreextra = ore - 3;
        costo = costo+(oreextra*0.50);
    }
    return costo;
}

int main(){
    float costotot = 0;
    float costo = 0;
    int totcl = 3;
    int i = 1;
    int ore;
    int storico_ore[3];
    double storico_risultati[3];

    while(i <= 3){
        printf("inserisci numero ore del cliente %d: ", i);
        scanf("%d", &ore);
        costo = calculateCharges(ore);
        costotot = costotot + costo;
          
             storico_ore[i] = ore;
             storico_risultati[i] = costo;
             i = i + 1;
  
     
}
  printf("cliente:   ore:    prezzo:\n");
for(int i = 1; i <= 3 ; i++){

    printf(" %d      |    %d    |   %lf\n", i, storico_ore[i], storico_risultati[i]);
}

  printf("totale guadagno : %f\n", costotot);


}
