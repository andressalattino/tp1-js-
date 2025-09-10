let palabras=[];
for ( let i = 0; i<5; i++){
let palabra = prompt("ingrese una palabra");
palabras.push(palabra);}
console.log("Array inicial:", palabras);

palabras.unshift("primerPalabra");
palabras.push("ultimaPalabra");
palabras.splice(1,1);
console.log("Array modificado: ", palabras);

palabras.forEach(p => console.log(p, "→ longitud:", p.length));

let masLarga = palabras[0] || ""; // evita error si está vacío
for (let i = 1; i < palabras.length; i++) {
  if (palabras[i].length > masLarga.length) {
    masLarga = palabras[i];
  }
}
console.log(masLarga);

let contieneA = palabras.some(p => p.includes("a"));
console.log("¿Alguna palabra contiene 'a'?", contieneA);
let invertidas = palabras.map(p => p.split("").reverse().join(""));

console.log("Array invertido:", invertidas);
alert("Palabras invertidas: " + invertidas.join(", "));

let masDe4 = palabras.filter(p => p.length > 4).length;
console.log("Palabras con más de 4 caracteres:", masDe4);

let unidas = palabras.join("-");
console.log("String unido:", unidas);
