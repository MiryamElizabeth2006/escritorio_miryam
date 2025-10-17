Proceso sueldo_extra
	Definir horas como Entero;
	Definir pago_horas, extra, pago como Real;
	Escribir "Ingrese horas trabajas: ";
	Leer horas;
	Escribir "Ingrese pago por hora: ";
	Leer pago_horas;
	Si horas > 40 Entonces
		extra <- horas - 40;
		pago <- (pago_horas * 40) + (extra*(2*pago_horas));
		Escribir "Su sueldo es: ", pago;
	SiNo
		pago <- pago_horas * horas;
		Escribir "Su sueldo es: ", pago;
	FinSi
FinProceso
