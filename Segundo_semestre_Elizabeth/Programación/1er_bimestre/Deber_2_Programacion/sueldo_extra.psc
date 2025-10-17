Proceso sueldo_extra
	Definir horas Como Entero;
	Definir pago_hora, extra, pago Como Real;
	
	Escribir "Ingrese las horas trabajadas: ";
	Leer horas;
	Escribir "Ingrese el pago por hora: ";
	Leer pago_hora;
	
	Si horas > 40 Entonces
		extra <- (horas - 40)*(2*(pago_hora));
		pago <- (40 * (pago_hora))+extra;
		Escribir "Total de pago: ", pago;
	SiNo
		pago <- horas * pago_hora;
		Escribir "Total de pago: ", pago;
	FinSi
	
FinProceso
