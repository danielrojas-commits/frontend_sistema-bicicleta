import { Injectable, inject  } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, tap, catchError, of } from 'rxjs';


export interface EstudianteModel {
  _id?: string;
  nombre: string;
  apellido: string;
  rut: string;
  correo: string;
}


@Injectable({
  providedIn: 'root'
})
export class Estudiante {
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/estudiante'; 
  private http = inject(HttpClient);
  
  private estudiantesSubject = new BehaviorSubject<EstudianteModel[]>([]);
  estudiantes$ = this.estudiantesSubject.asObservable();

  
  getEstudiantes(): Observable<EstudianteModel[]> {
    return this.http.get<EstudianteModel[]>(`${this.apiUrl}/listar`).pipe(
      tap((list) => this.estudiantesSubject.next(list)),
      catchError((err) => {
        console.error('Error getEstudiantes, usando cache local si existe', err);
       
        return of(this.estudiantesSubject.getValue());
      })
    );
  }

 
  crearEstudiante(estudiante: EstudianteModel): Observable<EstudianteModel> {
    return this.http.post<EstudianteModel>(`${this.apiUrl}/crear`, estudiante).pipe(
      tap((created) => {
        
        const current = this.estudiantesSubject.getValue();
        this.estudiantesSubject.next([...current, created]);
      }),
      catchError((err) => {
        console.error('Error crearEstudiante', err);
        return of(estudiante as EstudianteModel);
      })
    );
  }

  eliminarEstudiante(rut: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/eliminar/${rut}`).pipe(
      tap(() => {
        const current = this.estudiantesSubject.getValue();
        this.estudiantesSubject.next(current.filter((e) => e.rut !== rut));
      }),
      catchError((err) => {
        console.error('Error eliminarEstudiante', err);
        return of(null);
      })
    );
  }

  buscarPorRut(rut: string): Observable<EstudianteModel> {
   
    const found = this.estudiantesSubject.getValue().find((e) => e.rut === rut);
    if (found) {
      return of(found);
    }
    return this.http.get<EstudianteModel>(`${this.apiUrl}/buscar/${rut}`).pipe(
      catchError((err) => {
        console.error('Error buscarPorRut', err);
        return of(null as unknown as EstudianteModel);
      })
    );
  }

  
  actualizarEstudiante(rut: string, datos: Partial<EstudianteModel>): Observable<EstudianteModel> {
   
    return this.http.put<EstudianteModel>(`${this.apiUrl}/actualizar/${rut}`, datos).pipe(
      tap((updated) => {
        const current = this.estudiantesSubject.getValue();
        const next = current.map((e) => (e.rut === rut ? updated : e));
        this.estudiantesSubject.next(next);
      }),
      catchError((err) => {
        console.error('Error actualizarEstudiante', err);
        return of(datos as EstudianteModel);
      })
    );
  }

  
}