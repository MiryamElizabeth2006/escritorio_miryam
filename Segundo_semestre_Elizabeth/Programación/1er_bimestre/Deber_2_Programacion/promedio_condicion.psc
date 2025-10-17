Proceso promedio_condicion
	Definir n1, n2, n3, promedio Como Real;
	Escribir 'Ingrese nota 1: ';
	Leer n1;
	Escribir 'Ingrese nota 2: ';
	Leer n2;
	Escribir 'Ingrese nota 3: ';
	Leer n3;
	promedio <- (n1+n2+n3)/3;
	Si promedio<0 Entonces
		Escribir "Ingrese solo valores positivos";
	SiNo
		Escribir "Promedio: ", promedio;
	FinSi
FinProceso
