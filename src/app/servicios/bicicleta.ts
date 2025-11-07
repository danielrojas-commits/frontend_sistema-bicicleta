import { Injectable, inject  } from '@angular/core';
//Nuevo agregado
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BicicletaModel {
  _id?: string;
  rut: string;
  marca: string;
  modelo: string;
  color: string;
  estacionamiento: string;
  fechaRegistro: Date;
}

@Injectable({
  providedIn: 'root'
})
export class Bicicleta {
  
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/bicicleta';
  private http = inject(HttpClient);

  // Método para obtener la URL base de la API
  getApiUrl(): string {
    return this.apiUrl;
  }

  registrarBicicleta(bicicleta: BicicletaModel): Observable<BicicletaModel> {
    // Enviar al endpoint /registrar tal como solicita el usuario
    return this.http.post<BicicletaModel>(`${this.apiUrl}/registrar`, bicicleta);
  }

  getBicicletaPorEstudianteRut(rut:string): Observable<BicicletaModel[]> {
    return this.http.get<BicicletaModel[]>(`${this.apiUrl}/estudiante/${rut}`);
  }

  obtenerTodasLasBicicletas(): Observable<BicicletaModel[]> {
    return this.http.get<BicicletaModel[]>(`${this.apiUrl}/listar`);
  }

  obtenerBicicletaPorId(id: string): Observable<BicicletaModel> {
    // Obtener la bicicleta directamente por su ID usando la URL /:id
    return this.http.get<BicicletaModel>(`${this.apiUrl}/${id}`);
  }
  actualizarBicicletaPorId(id: string, cambios: Partial<BicicletaModel>): Observable<any> {
    // Actualizamos usando PUT directamente en la URL /:id
    const url = `${this.apiUrl}/${id}`;
    console.log('Actualizando bicicleta:', { url, cambios });
    return this.http.put<any>(url, cambios);
  }

  eliminarBicicleta(id: string): Observable<any> {
    // Eliminar la bicicleta usando DELETE en la URL /:id
    const url = `${this.apiUrl}/${id}`;
    console.log('Eliminando bicicleta:', { url });
    return this.http.delete<any>(url);
  }
}