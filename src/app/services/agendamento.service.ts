import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AgendamentoService {
  private itensSelecionados: any[] = [];
  private valorTotal: number = 0;
  private tipoSelecao: 'servico' | 'plano' | null = null;

  constructor() { }

  // Método universal para salvar tanto serviços quanto planos
  setDadosAgendamento(itens: any[], total: number, tipo: 'servico' | 'plano') {
    this.itensSelecionados = itens;
    this.valorTotal = total;
    this.tipoSelecao = tipo;
  }

  getDados() {
    return {
      itens: this.itensSelecionados,
      total: this.valorTotal,
      tipo: this.tipoSelecao
    };
  }
}