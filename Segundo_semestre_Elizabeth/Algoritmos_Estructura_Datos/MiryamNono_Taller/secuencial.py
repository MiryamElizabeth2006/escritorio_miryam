import math 
from math import sqrt
# Escribir un programa que pregunte al usauario su nombre, 
# el curso


nombre = input("Ingrese su nombre: ")
curso = input("Ingrese su curso: ")
aula = input("Ingrese su aula: ")
horario = input("Ingrese su horario: ")

print ("Bienenida ", nombre, " al curso ", curso, " en el aula ", aula, " y su horario es ", horario)

#Calcular la hipotenusa de un triángulo rectángulo.

a = float(input("Ingrese el cateto Adyacente: "))
b = float(input("Ingrese el cateto Opuesto: "))

c = sqrt(a**2 + b**2)

print ("La hipotenusa es: ", c)


#Escribir un programa que calcule el área y perímetro de un círculo.
radio = float(input ("Ingrese el radio del circulo: "))

area = math.pi * (radio ** 2)

perimetro = 2 * math.pi * radio

redondeoArea = round(area, 2)
redondeoPerimetro = round(perimetro, 2)

print ("El area es: ", redondeoArea, "centimetro cuadrados")
print ("El perimetro es: ", redondeoPerimetro, " cm")

#Un vendedor recibe un sueldo base más un 10% extra por comisión de sus ventas, el 
# vendedor desea saber cuánto dinero obtendrá por concepto de comisiones por las tres 
# ventas que realiza en el mes y el total que recibirá en el mes tomando en cuenta su 
# sueldo base y comisiones.

nombre = input("Ingrese su nombre: ")
sueldo_base = float(input("Ingrese su sueldo base: "))
ventas = float(input("Ingrese las ventas: "))
comision = 0.1
sueldo = sueldo_base + (ventas * comision)

print ("Su suledo es: ", sueldo)
