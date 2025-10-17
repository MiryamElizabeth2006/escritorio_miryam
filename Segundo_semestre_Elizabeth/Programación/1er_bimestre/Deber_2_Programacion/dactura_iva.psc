Proceso factura_iva
	Definir cantidad Como Entero;
	Definir precio, subtotal, iva, total Como Real;
	Escribir "Ingrese la cantidad del producto: ";
	Leer cantidad;
	Escribir "Ingrese el precio del producto: ";
	Leer precio;
	subtotal <- cantidad * precio;
	iva <- (cantidad * precio)*0.15;
	total <- subtotal * iva;
	Escribir "Subtotal: ", subtotal;
	Escribir "Iva: ", iva;
	Escribir "Total: ", total;
FinProceso
