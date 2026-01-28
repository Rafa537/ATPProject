import { Component, OnInit } from '@angular/core';
import {Tenista, TenistaService } from 'src/app/services/tenista.service';

@Component({
  selector: 'app-tenista-list',
  templateUrl: './tenista-list.component.html',
  styleUrls: ['./tenista-list.component.css']
})
export class TenistaListComponent implements OnInit {

  listaTenista: Tenista[] = [];
  nuevoTenista: Tenista = {id: 0, nombre: '', nacionalidad: '', numeroGrandSlams: 0, peso: 0, altura: 0, golpeDominante: ''};
  tenistaEditado: Tenista | null = null;

  constructor(private tenistaService: TenistaService){}

  ngOnInit(): void{
    this.cargarTenistas();
  }

  cargarTenistas(){
    this.listaTenista = this.tenistaService.obtenerTenista();
  }

  agregarTenista(): void {
    if (this.nuevoTenista.nombre && this.nuevoTenista.nacionalidad && this.nuevoTenista.numeroGrandSlams > 0 && this.nuevoTenista.peso > 0 && this.nuevoTenista.altura > 0 && this.nuevoTenista.golpeDominante) {
      this.tenistaService.anadirTenista({...this.nuevoTenista});
      this.nuevoTenista = {id: 0, nombre: '', nacionalidad: '', numeroGrandSlams: 0, peso: 0, altura: 0, golpeDominante: ''};
      this.cargarTenistas();
    }
  }

  eliminarTenista(id: number): void {
    this.tenistaService.eliminarTenista(id);
    this.cargarTenistas();
  }

  iniciarEdicion(listaTenista: Tenista): void {
    this.tenistaEditado = {...listaTenista};
  }

  cancelarEdicion(): void {
    this.tenistaEditado = null;
  }

  actualizarTenista(): void {
    if (this.tenistaEditado) {
      this.tenistaService.actualizarTenista(this.tenistaEditado.id, this.tenistaEditado);
      this.tenistaEditado = null;
      this.cargarTenistas();
    }
  }

}
