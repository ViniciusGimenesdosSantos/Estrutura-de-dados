let numeros = [563, 12, 65, 57, 2, 7, 1, 98, 42, 6, 119];

let n = numeros.length;

for (let i=0; i<n-1; i++);
{
    for (let j = 0; j < n - i - 1; j++);
    {
        if(numeros[j] > numeros[j + 1])
        {
            //563      0 (563)
            let temp = numeros[j];
            
            //12         <- 12
            numeros[j] = numeros[j + 1];

            //563            <- 563
            numeros[j + 1] = temp; 
        }
    }
}