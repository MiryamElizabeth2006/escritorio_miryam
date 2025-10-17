Proceso calcular_iva
	Definir nombreProducto Como Caracter;
	Definir precio, iva, total Como Real;
	
	Escribir "Ingrese el nombre del producto: ";
	Leer nombreProducto;
	
	Escribir "Ingrese el precio del producto: ";
	Leer precio;
	
	iva <- precio *0.12;
	total <- precio + iva;
	
	Escribir "Producto: ", nombreProducto;
	Escribir "Total a pagar: ", total;
FinProceso
