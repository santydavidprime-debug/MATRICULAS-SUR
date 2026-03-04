import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Curso as CursoModel } from '../models/curso';

@Injectable({
  providedIn: 'root'
})
export class Curso {

  Cursos: CursoModel[] = [];
  URL_API = 'http://localhost:8080/api/cursos';

  selectedCurso: CursoModel = {
    idCurso: 0,
    nombreCurso: '',
    descripcionCurso: '',
    estadoCurso: ''
  };

  constructor(private http: HttpClient) {}

  // 🔹 Obtener cursos
  getCursos() {
    return this.http.get<CursoModel[]>(this.URL_API);
  }

  // 🔹 Agregar curso
  addCurso(curso: CursoModel) {
    return this.http.post(this.URL_API, curso);
  }

  // 🔹 Eliminar curso
  deleteCurso(id: string) {
    return this.http.delete(`${this.URL_API}/${id}`);
  }

}
