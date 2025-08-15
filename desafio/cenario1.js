const x = 10;
const y = 5;

function somar() {
  const r = x + y + 10; // Inclui x + 10 na soma
  return r;
}

console.log(somar()); // Isso imprimirá 25, pois 10 + 5 + 10 = 25
