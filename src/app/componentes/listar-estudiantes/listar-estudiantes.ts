
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Estudiante, EstudianteModel } from '../../servicios/estudiantes';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-listar-estudiantes',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './listar-estudiantes.html',
  styleUrls: ['./listar-estudiantes.css']
})
export class ListarEstudiantes implements OnInit {
  private estudianteService = inject(Estudiante);

  estudiantes: EstudianteModel[] = [];
  cargando = false;
  error: string | null = null;
  // Controles para buscar/editar/eliminar
  searchRut: string = '';
  selected: EstudianteModel | null = null;
  editMode = false;
  // campos de edición (rut no editable)
  editNombre = '';
  editApellido = '';
  editCorreo = '';

  ngOnInit(): void {
    this.cargarEstudiantes();
  }

  cargarEstudiantes() {
    this.cargando = true;
    this.error = null;
    this.estudianteService.getEstudiantes().subscribe({
      next: (data) => {
        this.estudiantes = data || [];
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al obtener estudiantes', err);
        this.error = 'No se pudo cargar la lista de estudiantes.';
        this.cargando = false;
      }
    });
  }

  buscar() {
    if (!this.searchRut) return;
    this.cargando = true;
    this.estudianteService.buscarPorRut(this.searchRut).subscribe({
      next: (res) => {
        this.cargando = false;
        if (res && res.rut) {
          this.selected = res;
          // llenar campos de edición
          this.editNombre = res.nombre;
          this.editApellido = res.apellido;
          this.editCorreo = res.correo;
          this.editMode = false;
        } else {
          this.selected = null;
          this.error = 'Estudiante no encontrado';
        }
      },
      error: (err) => {
        this.cargando = false;
        this.error = 'Error buscando estudiante';
        console.error(err);
      }
    });
  }

  iniciarEdicion() {
    if (!this.selected) return;
    this.editMode = true;
  }

  actualizar() {
    if (!this.selected) return;
    const rut = this.selected.rut;
    const datos: Partial<EstudianteModel> = {
      nombre: this.editNombre,
      apellido: this.editApellido,
      correo: this.editCorreo
    };
    this.estudianteService.actualizarEstudiante(rut, datos).subscribe({
      next: (updated) => {
        // sincronizar vista local: service ya actualiza el cache, refrescaremos la lista
        this.cargarEstudiantes();
        this.editMode = false;
        this.selected = updated;
      },
      error: (err) => {
        console.error('Error actualizando', err);
        this.error = 'Error actualizando estudiante';
      }
    });
  }

  eliminar() {
    if (!this.selected) return;
    if (!confirm(`Eliminar estudiante ${this.selected.nombre} ${this.selected.apellido} (RUT: ${this.selected.rut})?`)) {
      return;
    }
    this.estudianteService.eliminarEstudiante(this.selected.rut).subscribe({
      next: () => {
        this.cargarEstudiantes();
        this.selected = null;
        this.searchRut = '';
      },
      error: (err) => {
        console.error('Error eliminando', err);
        this.error = 'Error eliminando estudiante';
      }
    });
  }
}
