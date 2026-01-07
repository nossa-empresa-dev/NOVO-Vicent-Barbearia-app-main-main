import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common'; // Adicionado CurrencyPipe para o total
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterLink } from '@angular/router';
import { AgendamentoService } from '../services/agendamento.service'; // Importando o serviço de agendamento

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.page.html',
  styleUrls: ['./agenda.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink, CurrencyPipe] // Adicionado CurrencyPipe aqui
})
export class AgendaPage implements OnInit {

  // --- Propriedades do Agendamento (Novas) ---
  servicosEscolhidos: any[] = [];
  total: number = 0;

  // --- Propriedades do Calendário (Existentes) ---
  selectedDate: string = new Date().toISOString(); 
  availableTimes: string[] = [];
  selectedTime: string = '08:00'; 

  // JUNÇÃO: Injetando o AgendamentoService no construtor
  constructor(private agendamentoService: AgendamentoService) { }

  ngOnInit() {
  const dados = this.agendamentoService.getDados();
  // Agora usamos 'itens' em vez de 'servicosEscolhidos' para ser genérico
  this.servicosEscolhidos = dados.itens; 
  this.total = dados.total;

  this.generateAvailableTimes(new Date()); 
}

  // --- REGRAS DE NEGÓCIO DE HORÁRIOS ---
  
  private formatTime(date: Date): string {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  private getSchedule(date: Date): { open: string, close: string } | null {
    const dayOfWeek = date.getDay(); 
    
    if (dayOfWeek === 1) { // Segunda-Feira
      return null; 
    } 
    else if (dayOfWeek === 0) { // Domingo
      return { open: '09:30', close: '12:30' };
    } 
    else { // Terça a Sábado
      return { open: '09:30', close: '20:00' };
    }
  }

  onDateChange(event: any) {
  // Isso garante que a variável global da classe receba o novo valor do calendário
  this.selectedDate = event.detail.value; 
  
  const date = new Date(this.selectedDate);
  this.generateAvailableTimes(date);
}

  generateAvailableTimes(date: Date) {
    this.availableTimes = [];
    const schedule = this.getSchedule(date);

    if (!schedule) {
      this.availableTimes = ['Fechado'];
      return;
    }

    const [openHour, openMinute] = schedule.open.split(':').map(Number);
    const [closeHour, closeMinute] = schedule.close.split(':').map(Number);

    let currentTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), openHour, openMinute);
    const endTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), closeHour, closeMinute);
    
    while (currentTime.getTime() < endTime.getTime()) {
      this.availableTimes.push(this.formatTime(currentTime));
      currentTime.setMinutes(currentTime.getMinutes() + 30);
    }
  }

  // --- FINALIZAÇÃO DO AGENDAMENTO ---

  async bookAppointment() {
  // CORREÇÃO: Usamos a variável this.selectedDate que é atualizada pelo onDateChange
  const dateObj = new Date(this.selectedDate);
  
  // Devido ao fuso horário do ISOString, às vezes a data pode vir com um dia de diferença
  // Esta linha garante que pegaremos a data exata selecionada no componente
  const dataFormatada = dateObj.toLocaleDateString('pt-BR', { timeZone: 'UTC' });

  if (this.availableTimes[0] === 'Fechado') {
      alert('Este dia está fechado. Por favor, escolha outra data.');
      return;
  }
  
  if (!this.selectedTime || this.selectedTime === '08:00') {
      alert('Por favor, selecione um horário válido.');
      return;
  }

  // Agora a mensagem exibirá a data que você clicou no calendário
  alert(`Agendamento Confirmado!\n` +
        `Serviços: ${this.servicosEscolhidos.map(s => s.name).join(', ')}\n` +
        `Dia: ${dataFormatada}\n` +
        `Horário: ${this.selectedTime}\n` +
        `Valor Total: R$ ${this.total.toFixed(2)}`);
  }
}