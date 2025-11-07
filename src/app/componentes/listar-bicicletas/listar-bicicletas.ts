
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Bicicleta, BicicletaModel } from '../../servicios/bicicleta';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-listar-bicicletas',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, HeaderComponent],
  templateUrl: './listar-bicicletas.html',
  styleUrls: ['./listar-bicicletas.css']
})
export class ListarBicicletas implements OnInit {
  private bicicletaService = inject(Bicicleta);
  bicicletas: BicicletaModel[] = [];
  error: string = '';
  cargando: boolean = true;
  rutBusqueda: string = '';

  // Edición inline
  editingId: string | null = null;
  editColor: string = '';
  editEstacionamiento: string = '';
  savingEdit: boolean = false;

  ngOnInit() {
    this.cargarBicicletas();
  }

  cargarBicicletas() {
    this.cargando = true;
    this.error = '';
    
    this.bicicletaService.obtenerTodasLasBicicletas().subscribe({
      next: (data) => {
        console.log('Datos recibidos:', data);
        this.bicicletas = data;
        this.cargando = false;
      },
      error: (e) => {
        console.error('Error detallado:', e);
        this.error = 'Error al cargar las bicicletas: ' + (e.message || e);
        this.cargando = false;
      }
    });
  }

  buscarPorRut() {
    const rut = this.rutBusqueda?.trim();
    if (!rut) {
      this.cargarBicicletas();
      return;
    }

    this.cargando = true;
    this.error = '';
    this.bicicletaService.getBicicletaPorEstudianteRut(rut).subscribe({
      next: (data) => {
        console.log('Bicicletas por RUT encontradas:', data);
        this.bicicletas = data || [];
        this.cargando = false;
      },
      error: (e) => {
        console.error('Error buscando por RUT:', e);
        this.error = 'No se encontraron bicicletas para ese RUT o ocurrió un error';
        this.bicicletas = [];
        this.cargando = false;
      }
    });
  }

  startEdit(bic: BicicletaModel) {
    if (!bic || !bic._id) {
      this.error = 'Error: No se puede identificar la bicicleta a editar';
      return;
    }

    this.editingId = bic._id;
    this.editColor = bic.color;
    this.editEstacionamiento = bic.estacionamiento;
    this.error = '';
  }

  cancelEdit() {
    this.editingId = null;
    this.editColor = '';
    this.editEstacionamiento = '';
    this.savingEdit = false;
    this.error = '';
  }

  saveEdit(bic: BicicletaModel) {
    if (!bic._id || !this.editColor.trim() || !this.editEstacionamiento.trim()) {
      this.error = 'El color y el estacionamiento son obligatorios';
      return;
    }

    this.savingEdit = true;
    this.error = '';

    this.bicicletaService.actualizarBicicletaPorId(bic._id, {
      color: this.editColor.trim(),
      estacionamiento: this.editEstacionamiento.trim()
    } as BicicletaModel).subscribe({
      next: (response: any) => {
        console.log('Respuesta de actualización:', response);
        
        // Actualizar la bicicleta en la lista local
        const idx = this.bicicletas.findIndex(b => b._id === bic._id);
        if (idx !== -1) {
          this.bicicletas[idx] = {
            ...this.bicicletas[idx],
            color: this.editColor,
            estacionamiento: this.editEstacionamiento
          };
        }

        this.savingEdit = false;
        this.editingId = null;
        this.error = '';
        this.cargarBicicletas(); // Recargar la lista completa
      },
      error: (err: any) => {
        console.error('Error actualizando bicicleta:', err);
        this.error = 'Error al actualizar la bicicleta. Detalles: ' + 
                     (err.error?.message || err.message || 'Error desconocido');
        this.savingEdit = false;
      }
    });
  }
}
