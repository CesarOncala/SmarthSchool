import { Component, OnInit, TemplateRef } from '@angular/core';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Professor } from '../models/professor';

@Component({
  selector: 'app-professores',
  templateUrl: './professores.component.html',
  styleUrls: ['./professores.component.css']
})
export class ProfessoresComponent implements OnInit {

  public titulo: string = "Professor"
  public modalRef?: BsModalRef;

  public professores = [
    { id: 0, disciplina: 'Calculo I', nome: 'Weslyannio' }, { id: 2, disciplina: 'Calculo II', nome: 'Caos' },
    { id: 3, disciplina: 'Religiao', nome: 'Buda' }

  ]

  public professorSelecionado!: Professor;

  public SelectProfessor(prof: Professor): void {
    this.professorSelecionado = prof;
  }

  voltar(): void {
    this.professorSelecionado = null!;
  }


  openModal(template: TemplateRef<any>) {
    this.modalRef = this.modalService.show(template);
  }


  constructor(private modalService: BsModalService) { }

  ngOnInit() {
  }

}
