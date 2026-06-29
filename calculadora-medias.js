const notas = [10, 6, 8, 7, 5, 9, 4, 3, 2, 1];

function calcularMedia(notas) {
  const soma = notas.reduce((acc, nota) => acc + nota, 0);
  const media = soma / notas.length;
  return media;
}

function classificarMedia(media) {
  if (media > 0 && media <= 4) {
    console.log("Ruim, muito ruim");
  } else if (media > 4 && media <= 7) {
    console.log("Bom, mas pode melhorar");
  } else if (media > 7 && media <= 10) {
    console.log("Interessante");
  }
}

const media = calcularMedia(notas);

console.log("Média:", media);

classificarMedia(media);