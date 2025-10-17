Proceso notas_promedio
	Definir nombre Como Cadena;
	Definir n1, n2, n3, n4, promedio Como Real;
	Escribir "Ingrese el nombre: ";
	Leer nombre;
	Escribir 'Ingresar nota 1: ';
	Leer n1;
	Escribir 'Ingrese nota 2: ';
	Leer n2;
	Escribir 'Ingrese nota 3: ';
	Leer n3;
	Escribir 'Ingrese nota 4:';
	Leer n4;
	promedio <- (n1+n2+n3+n4)/4;
	Si promedio>=7 Entonces
		Escribir "Nombre: ", nombre;
		Escribir "Nota: ", promedio," -> Aprueba";
	SiNo
		Escribir "Nombre: ", nombre;
		Escribir "Nota: ", promedio, " -> Reprueba";
	FinSi
FinProceso
