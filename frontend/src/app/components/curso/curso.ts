import { Component, OnInit } from '@angular/core';
import { Curso as CursoService } from '../../services/curso';
import {  CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgForm } from '@angular/forms';
import {Curso as CursoModel } from '../../models/curso';

@Component({
  selector: 'app-curso',
  templateUrl: './curso.html',
  styleUrls: ['./curso.css'],
})
export class Curso implements OnInit {

  constructor(public cursoService: CursoService) {}

  ngOnInit(): void {
    this.cursoService.getCursos().subscribe(
      (res) => {
        this.cursoService.Cursos = res;
      },
      (err) => {
        console.error(err);
      }
    );
  }

}
