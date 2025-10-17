Proceso promedio_notas_condicion
	Definir n1, n2, n3, promedio Como Real;
	Escribir "Ingrese su nota 1: ";
	Leer n1;
	Si n1 >= 0  y n1 <= 20 Entonces
		Escribir "Ingrese su nota 2: ";
		Leer n2;
		Si n2 >= 0 y n2 <= 20 Entonces
			Escribir "Ingrese su nota 3:";
			Leer n3;
			Si n3 >= 0 y n3 <= 20 Entonces
				promedio <- (n1+n2+n3)/3;
				Escribir "El promedio total de las notas es: ", promedio;
			SiNo
				Escribir "Ingrese nota correcta entre 0 y 20";
			FinSi
		SiNo
			Escribir "Ingrese nota correcta entre 0 y 20";
		FinSi
	SiNo
		Escribir "Ingrese nota correcta ingrese nota correcta entre 0 y 20";
	FinSi
	
	
	
FinProceso
