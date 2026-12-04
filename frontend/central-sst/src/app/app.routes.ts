
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'cadastro-empresa',
    loadComponent: () =>
      import('./pages/cadastro-empresa/cadastro-empresa')
        .then(m => m.CadastroEmpresa)
  },

  // MÓDULO 1 — CHAMADOS

  {
    path: 'trabalhador/chamados',
    loadComponent: () =>
      import('./pages/trabalhador/meus-chamados/meus-chamados')
        .then(m => m.MeusChamados)
  },
  {
    path: 'profissional-sst/chamados',
    loadComponent: () =>
      import('./pages/profissional-sst/gestao-chamados/gestao-chamados')
        .then(m => m.GestaoChamados)
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];
