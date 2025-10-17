Proceso nota_final_ponderada
	Definir tareas, total_tareas, parcial, total_parcial, proyecto, total_proyecto, nota_final Como Real;
	Escribir "Ingresar la nota total de tareas: ";
	Escribir "Ponderación 30%";
	Leer tareas;
	Escribir "Ingresar la nota total de parcial: ";
	Escribir "Ponderación 30%";
	Leer parcial;
	Escribir "Ingresar la nota total de proyecto: ";
	Escribir "Ponderación 40%";
	Leer proyecto;
	total_tareas <- tareas * 0.30;
	total_parcial <- parcial * 0.30;
	total_proyecto <- proyecto * 0.40;
	nota_final <- total_tareas + total_parcial + total_proyecto;
	Escribir "Ponderación 100%";
	Escribir "Notal final: ", nota_final, "/10";
FinProceso
