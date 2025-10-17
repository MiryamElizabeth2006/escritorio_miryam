Proceso determinarMayorMenor
	Definir valor1, valor2 Como Entero;
	
	Escribir "Ingrese el número 1: ";
	Leer valor1;
	Escribir "Ingrese el número 2: ";
	Leer valor2;
	
	Si valor1 > valor2 Entonces
		Escribir "El número 1 es mayor que el número 2";
	Sino 
		si valor1 < valor2 Entonces
			Escribir "El número 1 es menor que el número 2";
		SiNo 	
			Escribir "Ambos números son iguales";
		FinSi	
	FinSi
	
FinProceso
