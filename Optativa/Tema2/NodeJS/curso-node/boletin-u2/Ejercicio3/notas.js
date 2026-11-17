function media(lista) {
  let suma = 0;
  for (let i = 0; i < lista.length; i++) {
    suma = suma + lista[i].nota;
  }
  return suma / lista.length;
}

function aprobados(lista) {
  let resultado = [];
  for (let i = 0; i < lista.length; i++) {
    if (lista[i].nota >= 5) {
      resultado.push(lista[i]);
    }
  }
  return resultado;
}

function mejor(lista) {
  let mejorAlumno = lista[0];
  for (let i = 1; i < lista.length; i++) {
    if (lista[i].nota > mejorAlumno.nota) {
      mejorAlumno = lista[i];
    }
  }
  return mejorAlumno;
}

module.exports = {
  media: media,
  aprobados: aprobados,
  mejor: mejor
};