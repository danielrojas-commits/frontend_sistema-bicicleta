
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Bicicleta, BicicletaModel } from '../../servicios/bicicleta';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-obtener-bicicleta',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent],
  templateUrl: './obtener-bicicleta.html',
  styleUrls: ['./obtener-bicicleta.css']
})
export class ObtenerBicicleta {
  private bicicletaService = inject(Bicicleta);
  private router = inject(Router);

  bicicleta: BicicletaModel = {
    rut: '',
    marca: '',
    modelo: '',
    color: '',
    estacionamiento: '',
    fechaRegistro: new Date()
  };

  mensaje: string = '';
  error: string = '';
  registrando: boolean = false;

  onSubmit() {
    this.registrando = true;
    this.error = '';
    this.mensaje = '';
    
    console.log('Enviando datos:', this.bicicleta);

    this.bicicletaService.registrarBicicleta(this.bicicleta).subscribe({
      next: (response) => {
        console.log('Respuesta exitosa:', response);
        this.mensaje = 'Bicicleta registrada exitosamente';
        this.registrando = false;
        setTimeout(() => {
          this.router.navigate(['/bicicleta']);
        }, 2000);
      },
      error: (e) => {
        console.error('Error al registrar:', e);
        this.error = 'Error al registrar la bicicleta: ' + (e.error?.message || e.message || 'Error desconocido');
        this.registrando = false;
      }
    });
  }
}
