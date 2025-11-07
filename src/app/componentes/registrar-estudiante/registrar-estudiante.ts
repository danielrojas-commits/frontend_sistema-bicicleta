
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Estudiante } from '../../servicios/estudiantes';
import { inject } from '@angular/core';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-registrar-estudiante',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, HeaderComponent],
  templateUrl: './registrar-estudiante.html',
  styleUrls: ['./registrar-estudiante.css']
})
export class RegistrarEstudiante {
  private estudianteService = inject(Estudiante);

  estudianteForm: FormGroup = new FormGroup({
    nombre: new FormControl('', Validators.required),
    apellido: new FormControl('', Validators.required),
    rut: new FormControl('', Validators.required),
    correo: new FormControl('', [Validators.required, Validators.email])
  });

  enviar() {
    if (this.estudianteForm.valid) {
      const data = this.estudianteForm.value;
      this.estudianteService.crearEstudiante(data).subscribe({
        next: (res) => {
          alert('Estudiante registrado con éxito');
          this.estudianteForm.reset();
        },
        error: (err) => {
          console.error('Error al registrar estudiante', err);
          alert('Error al registrar estudiante');
        }
      });
    } else {
      this.estudianteForm.markAllAsTouched();
    }
  }
}
