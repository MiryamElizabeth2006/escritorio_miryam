package com.cmc.respaso.test;

import com.cmc.respaso.entidades.Validacion;

public class testValidacion {

	public static void main(String[] args) {
		Validacion validacion1 = new Validacion();

		validacion1.validarMonto(10);
		validacion1.validarMonto(-2);
	}

}
