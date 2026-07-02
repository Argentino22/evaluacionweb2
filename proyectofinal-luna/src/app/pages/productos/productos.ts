import { Component } from '@angular/core';
import { ProductoCard } from '../../components/producto-card/producto-card';
import { Producto } from '../../models/producto/producto';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos',
  imports: [ProductoCard,CommonModule],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class Productos {
  
  productos: Producto[] = [
{ id: 1, nombre: 'Pitbull', precio: 850000, descripcion: 'Cachorro-Adulto', imagen: 'img/pit.jpg' },
{ id: 2, nombre: 'Rottweiler', precio: 850000 , descripcion: 'Cachorro-Adulto', imagen: 'img/rott.jpg' },
{ id: 3, nombre: 'Cane Corso', precio:1200000 , descripcion: 'Cachorro-Adulto', imagen: 'img/cane.webp' },
{ id: 4, nombre: 'Pastor Aleman', precio: 1000000, descripcion: 'Cachorro-Adulto', imagen: 'img/mastor.jpg' },
{ id: 5, nombre: 'Pastar Belga', precio: 1000000, descripcion: 'Cachorro-Adulto', imagen: 'img/belga.webp' },
{ id: 6, nombre: 'Doberman', precio: 950000, descripcion: 'Cachorro-Adulto', imagen: 'img/doberman.webp' },
{ id: 7, nombre: 'Dogo Argentino', precio: 850000, descripcion: 'Cachorro-Adulto', imagen: 'img/arge.jpg' },
{ id: 8, nombre: 'Dogo de Burdeos', precio: 1000000, descripcion: 'Cachorro-Adulto', imagen: 'img/dogo messi.webp' },
{ id: 9, nombre: 'Bull Terrier', precio: 500000 , descripcion: 'Cachorro-Adulto', imagen: 'img/bull-t.webp' },
];


onAgregar(producto: Producto) {
    console.log('Producto agregado:', producto);
  }
}
