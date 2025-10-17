calificacion = 0
parcial = 0
print ("Calculo de la nota final de un estudiante")
print ("Parciales: 40% de la nota final \n Examen final: 30% de la nota final \n Trabajo final: 30% de la nota final")
parcial1 = float(input("Ingrese la nota del primer parcial: "))
parcial2 = float(input("Ingrese la nota del segundo parcial: "))
parcial3 = float(input("Ingrese la nota del tercer parcial: "))
examen_final = float(input("Ingrese la nota del examen final: "))
trabajo_final = float(input("Ingrese la nota del trabajo final: "))
parcial = (parcial1 + parcial2 + parcial3) / 3
calificacion = (parcial * 0.4) + (examen_final * 0.3) + (trabajo_final * 0.3)
print ("La nota final del estudiante es: ", calificacion)   