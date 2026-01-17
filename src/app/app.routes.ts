import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'auth',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    loadComponent: () => import('./auth/auth.component').then((m) => m.AuthComponent),
  },
  {
    path: 'register',
    loadComponent: () => import('./register/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'servicos',
    loadComponent: () => import('./servicos/servicos.page').then((m) => m.ServicosPage),
  },
  {
    path: 'selecionar-barbeiro',
    loadComponent: () => import('./selecionar-barbeiro/selecionar-barbeiro.page').then((m) => m.SelecionarBarbeiroPage),
  },
  {
    path: 'agenda',
    loadComponent: () => import('./agenda/agenda.page').then((m) => m.AgendaPage),
  },
  {
    path: 'planos',
    loadComponent: () => import('./planos/planos.page').then((m) => m.PlanosPage),
  },
  {
    path: 'localizacao',
    loadComponent: () => import('./localizacao/localizacao.page').then((m) => m.LocalizacaoPage),
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin.page').then((m) => m.AdminPage),
  }
];