import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterLink, Router } from '@angular/router';
import { AgendamentoService } from '../services/agendamento.service';

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.page.html',
  styleUrls: ['./agenda.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule, RouterLink, CurrencyPipe]
})
export class AgendaPage implements OnInit {

  // --- Propriedades do Agendamento ---
  servicosEscolhidos: any[] = [];
  total: number = 0;
  barbeiroSelecionado: string = '';

  // --- Propriedades do Calendário ---
  selectedDate: string = new Date().toISOString(); 
  availableTimes: string[] = [];
  selectedTime: string = ''; 

  constructor(
    private agendamentoService: AgendamentoService,
    private router: Router
  ) {
    // Captura o barbeiro vindo da página "Selecionar Barbeiro" via state
    const nav = this.router.getCurrentNavigation();
    this.barbeiroSelecionado = nav?.extras.state?.['barbeiro'] || 'Não selecionado';
  }

  ngOnInit() {
    // Busca os serviços e o valor total salvos no Service
    const dados = this.agendamentoService.getDados();
    this.servicosEscolhidos = dados.itens; 
    this.total = dados.total;

    // Gera horários para a data atual (hoje) ao carregar
    this.generateAvailableTimes(new Date()); 
  }

  // --- REGRAS DE NEGÓCIO DE HORÁRIOS ---

  // Trava para desabilitar as segundas-feiras no calendário (UI)
  isDateEnabled = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDay();
    return day !== 1; // 1 = Segunda-feira
  };

  private formatTime(date: Date): string {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }

  private getSchedule(date: Date): { open: string, close: string } | null {
    const dayOfWeek = date.getDay(); 
    
    if (dayOfWeek === 1) { // Segunda-Feira: Fechado
      return null; 
    } 
    else if (dayOfWeek === 0) { // Domingo: 09:30 às 12:30
      return { open: '09:30', close: '12:30' };
    } 
    else { // Terça a Sábado: 09:30 às 20:00
      return { open: '09:30', close: '20:00' };
    }
  }

  onDateChange(event: any) {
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
      currentTime.setMinutes(currentTime.getMinutes() + 30); // Intervalos de 30 min
    }
  }

  // --- FINALIZAÇÃO DO AGENDAMENTO ---

  async bookAppointment() {
    const dateObj = new Date(this.selectedDate);
    const dataFormatada = dateObj.toLocaleDateString('pt-BR', { timeZone: 'UTC' });

    if (this.availableTimes[0] === 'Fechado') {
        alert('Este dia está fechado. Por favor, escolha outra data.');
        return;
    }
    
    if (!this.selectedTime) {
        alert('Por favor, selecione um horário válido.');
        return;
    }

    // Alerta consolidado
    alert(`Agendamento Confirmado!\n` +
          `Barbeiro: ${this.barbeiroSelecionado}\n` +
          `Serviços: ${this.servicosEscolhidos.map(s => s.name).join(', ')}\n` +
          `Dia: ${dataFormatada}\n` +
          `Horário: ${this.selectedTime}\n` +
          `Valor Total: R$ ${this.total.toFixed(2)}`);
    
    // Opcional: Redirecionar para home após o OK
    // this.router.navigate(['/home']);
  }
}