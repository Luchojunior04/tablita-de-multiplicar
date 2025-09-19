const tabla = document.getElementById('tabla')

for(let x = 1; x <= 10; x++){
 
 const filas = document.createElement('tr')
 tabla.appendChild(filas)
 filas.textContent



 for(let y = 1; y <= 10; y++){
  const columna = document.createElement('td')
  filas.appendChild(columna)
  columna.textContent = x * y
  }

}