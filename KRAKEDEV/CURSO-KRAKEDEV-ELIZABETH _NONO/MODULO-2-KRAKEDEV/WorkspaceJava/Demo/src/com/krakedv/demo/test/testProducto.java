package com.krakedv.demo.test;

import com.krakedev.demo.Producto;

public class testProducto {

	public static void main(String[] args) {
		Producto producto1 = new Producto(12345, "Jabones");
		
		producto1.setDescripcion("Azules de Baño");
		producto1.setPeso(1.25);
		
		System.out.println("Producto");
		System.out.println("Praducto 1: ");
		producto1.getCodigo();
		producto1.getNombre();
		producto1.getDescripcion();
		producto1.getPeso();
		
	}

}
