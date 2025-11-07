import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [RouterLink, HeaderComponent],
  templateUrl: './inicio.html',
  styleUrls: ['./inicio.css']
})
export class Inicio {
  // Componente simplificado que solo sirve como HUD de navegación
}


