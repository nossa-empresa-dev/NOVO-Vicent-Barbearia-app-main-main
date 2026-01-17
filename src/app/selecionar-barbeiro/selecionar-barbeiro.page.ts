import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-selecionar-barbeiro',
  templateUrl: './selecionar-barbeiro.page.html',
  styleUrls: ['./selecionar-barbeiro.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class SelecionarBarbeiroPage {
  constructor(private router: Router) {}

  barbeiros = [
  { nome: 'Leandro', idade: 34, especialidade: 'Mestre Barbeiro' },
  { nome: 'Danilo', idade: 18, especialidade: 'Especialista em Degradê' }
];

  barbeiroEscolhido: string = '';

  selecionar(nome: string) {
    this.barbeiroEscolhido = nome;
  }

  avancarParaAgendamento() {
    this.router.navigate(['/agenda'], {
      state: { barbeiro: this.barbeiroEscolhido }
    });
  }
}