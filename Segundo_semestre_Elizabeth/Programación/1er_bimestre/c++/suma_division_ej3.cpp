#include <iostream>
using namespace std;

int main(){
	//Ingresar 4 valores, 2 de ellos con decimales y dos enteros, sumar los decimales (2) mostrar la suma
	//dividir los entero y mostrar su rsultado.
	float n1, n2;
	int n3, n4;
	
	cout << "Ingrese primer numero decimal: ";
	cin >> n1;
	cout << "Ingrese segundo numero decimal: ";
	cin >> n2;
	cout << "Ingrese tercer numero entero: ";
	cin >> n3;
	cout << "Ingrese cuarto numero entero: ";
	cin >> n4;
	
	cout << "Resultado suma de decimales: " << n1 + n2 << endl;
	cout << "Resultado divisiom enteros: "<< n3 / n4 <<endl;
	return 0;
}
