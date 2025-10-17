#include <iostream>
using namespace std;

int main(){
	int edad, estado, linterna, onOff; 
	cout << "Ingrese su edad: " << endl;
	cin >> edad;
	if (edad > 18) {
		cout << "Es de noche? si(1) no(2)" << endl;
		cin >> estado;
		if (estado == 1) {
			cout << "Lleva linterna? si(1) no(2)" << endl;
			cin >> linterna;
			cout << "Llevas la linterna encendida si(1) no(2)"<< endl;
			cin >> onOff;
			if ((linterna == 1) && (onOff == 1)) {
					cout << "El guardia te permite cruzar el puente felicitaciones !!" << endl;
			}else {
				cout << "No puedes cruzar el puente porque no llevas linterna encendida o la llevas apagada"<< endl;
			}
		}else {
			cout << "No puedes cruzar el puente porque es de dia" << endl;
		}
	}else {
		cout << "No puedes cruzar el puente porque eres menor de edad" << endl;
	}
}
