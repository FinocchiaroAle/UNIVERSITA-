#include <stdio.h>
//scrivere una funzione in c che accetti come parametro double e la sua dimensione, deve restituire la media degli elementi dell'array

    double averageArray[] C, double array[],  int size[];

    int main(){
        printf("inserire la dimensione dell'array :");
        int size;
        scanf("%d", &size);
        double array[size] = {0};

        for(int i = 0; i < size ; i++){
            prinf("inserire elemento nella %d posizione \n", i);
            scanf("%f", &array[i]);
        
        }
        double average = averageArray(array, size);
        prinf("La media degli elementi dell'array : %f", average);
        
    }


    double averagearray(double *array, int size){
        double sums = 0;

        for(int  i=0; i < size; i++){
            sums += array[i];
        }
        return sums / size;
    }