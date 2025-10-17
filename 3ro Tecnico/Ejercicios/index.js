function agregarEstudiante() {
    const nombre = document.getElementById('Nombre').value;
    const fecha = document.getElementById('Codigo').value;
    const curso = document.getElementById('Stock').value;
    const cedula = document.getElementById('Precio').value;
    const file = document.getElementById("Archivo");
    const imagenSeleccionada = file.files[0];
  
    const table = document.getElementById('studentTable');
    const row = table.insertRow(-1);
    const cellNombre = row.insertCell(0);
    const cellCodigo = row.insertCell(1);
    const cellStock = row.insertCell(2);
    const cellPrecio = row.insertCell(3);
    const filaImagen = row.insertCell(4);
    const cellAcciones = row.insertCell(5);
  
    cellNombre.innerHTML = nombre;
    cellCodigo.innerHTML = fecha;
    cellStock.innerHTML = curso;
    cellPrecio.innerHTML = cedula;
    filaImagen.innerHTML = '<img  src="" id="img" class="ImagendelProducto"/>';
    cellAcciones.innerHTML = '<button onclick="eliminarFila(this)">Eliminar</button>';
    
  
    document.getElementById('Nombre').value = '';
    document.getElementById('Codigo').value = '';
    document.getElementById('Stock').value = '';
    document.getElementById('Precio').value = '';
    document.getElementById('Acciones').value = '';
    document.getElementById('Archivo').value = '';
  
    
    if (imagenSeleccionada) {
      const imagen = document.createElement("img");
      imagen.src = URL.createObjectURL(imagenSeleccionada);
      imagen.width = 100;
      filaImagen.appendChild(imagen);
    }
   
  
    const estudiantesDropdown = document.getElementById('estudiantesDropdown');
    const option = document.createElement('option');
    option.text = nombre;
    estudiantesDropdown.add(option.text);
  
    
  }
  
  function eliminarFila(button) {
    const row = button.parentNode.parentNode;
    row.parentNode.removeChild(row);
  }