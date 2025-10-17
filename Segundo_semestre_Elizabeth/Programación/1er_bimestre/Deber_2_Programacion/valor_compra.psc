Proceso descuento_compra
	Definir valor_compra Como Real;
	Escribir "Ingresar el valor del compra: ";
	Leer valor_compra;
	
	Si valor_compra >= 100 Entonces
		Escribir "Aplica a un descuento del 10%";
	SiNo
		Escribir "Pague el precio total";
	FinSi
FinProceso
