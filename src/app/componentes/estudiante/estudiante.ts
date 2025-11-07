import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-estudiante',
  standalone: true,
  imports: [RouterLink, HeaderComponent],
  templateUrl: './estudiante.html',
  styleUrls: ['./estudiante.css']
})
export class Estudiante {

}
