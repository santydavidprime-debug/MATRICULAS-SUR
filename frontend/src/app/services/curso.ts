import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Curso as CursoModel } from '../models/curso';

@Injectable({
  providedIn: 'root'
})
export class Curso {

  Cursos: CursoModel[] = [];
  URL_API = 'http://localhost:8080/api/cursos';

  constructor(private http: HttpClient) {}

  getCursos() {
    return this.http.get<CursoModel[]>(this.URL_API);
  }

}
