import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Bicicleta, BicicletaModel } from '../../servicios/bicicleta';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-modificar-por-id',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent],
  templateUrl: './modificar-por-id.html',
  styleUrls: ['./modificar-por-id.css']
})
export class ModificarPorId {
  private bicicletaService = inject(Bicicleta);
  
  idBusqueda: string = '';
  bicicleta: BicicletaModel | null = null;
  error: string = '';
  mensaje: string = '';
  cargando: boolean = false;
  editColor: string = '';
  editEstacionamiento: string = '';

  buscarPorId() {
    if (!this.idBusqueda?.trim()) {
      this.error = 'Por favor, ingrese un ID';
      return;
    }

    this.cargando = true;
    this.error = '';
    this.mensaje = '';
    this.bicicleta = null;

    this.bicicletaService.obtenerBicicletaPorId(this.idBusqueda.trim()).subscribe({
      next: (data) => {
        this.bicicleta = data;
        this.editColor = data.color;
        this.editEstacionamiento = data.estacionamiento;
        this.cargando = false;
      },
      error: (e) => {
        console.error('Error al buscar bicicleta:', e);
        this.error = 'No se encontró la bicicleta o ocurrió un error';
        this.cargando = false;
      }
    });
  }

  guardarCambios() {
    if (!this.bicicleta?._id || !this.editColor.trim() || !this.editEstacionamiento.trim()) {
      this.error = 'El color y el estacionamiento son obligatorios';
      return;
    }

    this.cargando = true;
    this.error = '';
    this.mensaje = '';

    this.bicicletaService.actualizarBicicletaPorId(this.bicicleta._id, {
      color: this.editColor.trim(),
      estacionamiento: this.editEstacionamiento.trim()
    } as BicicletaModel).subscribe({
      next: (response) => {
        console.log('Bicicleta actualizada:', response);
        this.mensaje = 'Bicicleta actualizada exitosamente';
        this.cargando = false;
        
        // Actualizar los datos mostrados
        if (this.bicicleta) {
          this.bicicleta.color = this.editColor.trim();
          this.bicicleta.estacionamiento = this.editEstacionamiento.trim();
        }
      },
      error: (err) => {
        console.error('Error al actualizar:', err);
        this.error = 'Error al actualizar la bicicleta: ' + 
                     (err.error?.message || err.message || 'Error desconocido');
        this.cargando = false;
      }
    });
  }

  eliminarBicicleta() {
    if (!this.bicicleta?._id) {
      this.error = 'No hay una bicicleta seleccionada para eliminar';
      return;
    }

    // Confirmación de seguridad
    if (!confirm('¿Está seguro que desea eliminar esta bicicleta? Esta acción no se puede deshacer.')) {
      return;
    }

    this.cargando = true;
    this.error = '';
    this.mensaje = '';

    this.bicicletaService.eliminarBicicleta(this.bicicleta._id).subscribe({
      next: (response) => {
        console.log('Bicicleta eliminada:', response);
        this.mensaje = 'Bicicleta eliminada exitosamente';
        this.cargando = false;
        
        // Limpiar el formulario
        this.bicicleta = null;
        this.editColor = '';
        this.editEstacionamiento = '';
        this.idBusqueda = '';

        // Opcional: redirigir después de un tiempo
        setTimeout(() => {
          window.location.href = '/bicicleta';
        }, 2000);
      },
      error: (err) => {
        console.error('Error al eliminar:', err);
        this.error = 'Error al eliminar la bicicleta: ' + 
                     (err.error?.message || err.message || 'Error desconocido');
        this.cargando = false;
      }
    });
  }
}
