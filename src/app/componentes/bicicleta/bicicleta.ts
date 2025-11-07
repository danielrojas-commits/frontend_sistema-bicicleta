import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-bicicleta',
  standalone: true,
  imports: [RouterLink, HeaderComponent],
  templateUrl: './bicicleta.html',
  styleUrls: ['./bicicleta.css']
})
export class Bicicleta {

}
