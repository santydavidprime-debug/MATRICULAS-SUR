import { Component, OnInit } from '@angular/core';
import { Curso as CursoService } from '../../services/curso';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Curso as CursoModel } from '../../models/curso';

@Component({
  selector: 'app-curso',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './curso.html',
  styleUrls: ['./curso.css'],
})
export class Curso implements OnInit {

  constructor(public cursoService: CursoService) {}

  ngOnInit(): void {
    this.getCursos();
  }

  // 🔹 Método para obtener cursos
  getCursos() {
    this.cursoService.getCursos().subscribe(
      (res) => {
        this.cursoService.Cursos = res;
      },
      (err) => {
        console.error(err);
      }
    );
  }

  // 🔹 Método para agregar curso
  addCurso(form: NgForm) {
    this.cursoService.addCurso(form.value).subscribe(
      (res) => {
        this.getCursos();
        form.reset();
      },
      (err) => {
        console.error(err);
      }
    );
  } // ✅ AQUÍ SE CIERRA CORRECTAMENTE

  // 🔹 Método para eliminar curso
  deleteCurso(idCurso: string) {
    if (confirm('¿Estás seguro de eliminar este curso?')) {
      this.cursoService.deleteCurso(idCurso).subscribe(
        (res) => {
          this.getCursos();
        },
        (err) => {
          console.error(err);
        }
      );
    }
  }

}
