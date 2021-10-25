import { Component, OnInit, TemplateRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { Aluno } from '../models/aluno';

@Component({
  selector: 'app-alunos',
  templateUrl: './alunos.component.html',
  styleUrls: ['./alunos.component.css']
})
export class AlunosComponent implements OnInit {

  // public texto!:string;
  public alunoForm!: FormGroup;
  public modalRef?: BsModalRef;

  constructor(private fb: FormBuilder, private modalService: BsModalService) {

    this.criarForm();

  }


  openModal(template: TemplateRef<any>) {
    this.modalRef = this.modalService.show(template);
  }


  criarForm() {
    this.alunoForm = this.fb.group({
      nome: ['', Validators.required],
      sobrenome: ['', Validators.required],
      telefone: ['', Validators.required]
    });
  }

  public alunos =
    [{ id: 0, nome: 'Eu sou o Douglas', sobrenome: 'você não é o douglas', telefone: 40028922, disciplina: 'Calculo I' },
    { id: 1, nome: 'Juvenildo', sobrenome: 'Kamikaze', telefone: 23123198, disciplina: 'Filosofia' },
    { id: 2, nome: 'Jobisclaison', sobrenome: 'Guguinha', telefone: 23123198, disciplina: 'Matador de Dragões' }
    ]

  public alunoSelecionado!: Aluno;

  AlunoSelected(aluno: Aluno) {
    this.alunoSelecionado = aluno;
    this.alunoForm.patchValue(aluno)
  }

  voltar(): void {
    this.alunoSelecionado = null!;
  }

  alunoSubmit() {
    console.log(this.alunoForm.value)
  }


  ngOnInit() {
  }

}
