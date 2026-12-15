import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth-guard';
import { perfilGuard } from './core/guards/perfil-guard';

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
    canActivate: [
      authGuard,
      perfilGuard(['Trabalhador'])
    ],
    loadComponent: () =>
      import('./pages/trabalhador/meus-chamados/meus-chamados')
        .then(m => m.MeusChamados)
  },
  {
    path: 'profissional-sst/chamados',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST'])
    ],
    loadComponent: () =>
      import('./pages/profissional-sst/gestao-chamados/gestao-chamados')
        .then(m => m.GestaoChamados)
  },

  {
    path: 'profissional-sst/ocorrencias',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST', 'Administrador'])
    ],
    loadComponent: () =>
      import('./pages/profissional-sst/gestao-ocorrencias/gestao-ocorrencias')
        .then(m => m.GestaoOcorrencias)
  },

  // MÓDULO 2 — GESTÃO DE INSPEÇÕES
  {
    path: 'profissional-sst/inspecoes',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST'])
    ],
    loadComponent: () =>
      import('./pages/profissional-sst/gestao-inspecoes/gestao-inspecoes')
        .then(m => m.GestaoInspecoes)
  },
  {
    path: 'profissional-sst/inspecoes/:id/executar',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST'])
    ],
    loadComponent: () =>
      import('./pages/profissional-sst/executar-inspecao/executar-inspecao')
        .then(m => m.ExecutarInspecao)
  },

  // GERENCIAMENTO DE CHECKLISTS
  {
    path: 'profissional-sst/checklists',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST'])
    ],
    loadComponent: () =>
      import('./pages/profissional-sst/gerenciar-checklists/gerenciar-checklists')
        .then(m => m.GerenciarChecklists)
  },

  // MÓDULO 2 — NÃO CONFORMIDADES
  {
    path: 'profissional-sst/nao-conformidades',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST'])
    ],
    loadComponent: () =>
      import('./pages/profissional-sst/gerenciar-nao-conformidades/gerenciar-nao-conformidades')
        .then(m => m.GerenciarNaoConformidades)
  },

  // DASHBOARD — PROFISSIONAL SST
  {
    path: 'profissional-sst/dashboard',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST'])
    ],
    loadComponent: () =>
      import('./pages/dashboard-sst/dashboard-sst')
        .then(m => m.DashboardSst)
  },

  // DASHBOARD — ADMINISTRADOR
  {
    path: 'admin/dashboard',
    canActivate: [
      authGuard,
      perfilGuard(['Administrador'])
    ],
    loadComponent: () =>
      import('./pages/dashboard-admin/dashboard-admin')
        .then(m => m.DashboardAdmin)
  },

  // MÓDULO 5 — ADMINISTRAÇÃO (ORGANIZAÇÕES, SETORES E USUÁRIOS)
  {
    path: 'admin/organizacoes',
    canActivate: [
      authGuard,
      perfilGuard(['Administrador'])
    ],
    loadComponent: () =>
      import('./pages/admin/gestao-organizacoes/gestao-organizacoes')
        .then(m => m.GestaoOrganizacoes)
  },
  {
    path: 'admin/setores',
    canActivate: [
      authGuard,
      perfilGuard(['Administrador'])
    ],
    loadComponent: () =>
      import('./pages/admin/gestao-setores/gestao-setores')
        .then(m => m.GestaoSetores)
  },
  {
    path: 'admin/usuarios',
    canActivate: [
      authGuard,
      perfilGuard(['Administrador'])
    ],
    loadComponent: () =>
      import('./pages/admin/gestao-usuario/gestao-usuarios')
        .then(m => m.GestaoUsuarios)
  },

  // DASHBOARD — TRABALHADOR
  {
    path: 'trabalhador/dashboard',
    canActivate: [
      authGuard,
      perfilGuard(['Trabalhador'])
    ],
    loadComponent: () =>
      import('./pages/dashboard-trabalhador/dashboard-trabalhador')
        .then(m => m.DashboardTrabalhador)
  },

  // MÓDULO 3 — RISCOS
  {
    path: 'profissional-sst/riscos',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST', 'Administrador'])
    ],
    loadComponent: () =>
      import('./pages/profissional-sst/gestao-riscos/gestao-riscos')
        .then(m => m.GestaoRiscos)
  },
  {
    path: 'profissional-sst/riscos/criar',
    canActivate: [
      authGuard,
      perfilGuard(['ProfissionalSST'])
    ],
    loadComponent: () =>
      import('./pages/profissional-sst/criar-risco/criar-risco')
        .then(m => m.CriarRisco)
  },

  {
    path: 'profissional-sst/nao-conformidades',
    canActivate: [authGuard, perfilGuard(['ProfissionalSST'])],
    loadComponent: () =>
      import('./pages/profissional-sst/gerenciar-nao-conformidades/gerenciar-nao-conformidades')
        .then(m => m.GerenciarNaoConformidades)
  },

  

  {
    path: '**',
    redirectTo: 'login'
  }
];