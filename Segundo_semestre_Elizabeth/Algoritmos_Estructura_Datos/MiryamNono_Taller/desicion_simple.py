#Solicitaral usuario que ingrese en número condicion if
numero = int(input("Ingrese un número: "))
if numero == 1000:
    print ("Ganaste el premio")

# condición if compuesto
numero = int(input("Ingrese un número: "))
if numero == 1000:
    print ("Ganaste el premio")
else :
    print("No ganaste, lo sentimos")

#6.	Crear un programa que pida al usuario que ingrese una 
# nota y si la nota es mayor o igual a 7 aprueba caso 
# contrario reprueba.

nota = float (input("Ingrese nota 1: "))

if nota >= 7 :
    print("Aprobaste")
else:
    print("Reprobaste")

#Nota techo de 10
nota = float (input("Ingrese nota 1: "))
if nota >= 7 and nota <=10:
    print("Aprobaste")
else:
    print("Reprobaste")

#mas validaciones
nota = float (input("Ingrese nota 1: "))
if nota >= 7 and nota <=10:
    print("Aprobaste")
elif nota < 7 and nota >= 0:
    print("Reprobaste")
else:
    print("Nota fuera de rango, ingresa notas hasta el 10")

#

edad = int(input("Ingrese edad: "))

if edad <= 12 and edad >=0:
    print("Puede ver peliculas animadas")
elif edad > 12 and edad<=18:
    print("Puede ver comedias")
elif edad > 18 and edad <=100:
    print("Pude ver más peliculas")
else :
    print ("Edad fuera de rango")