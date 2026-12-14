// dashboard-sst.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth';
import { IntegracaoService } from '../../core/services/integracao';
import { PerfilUsuarioDrawer } from '../../shared/components/perfil-usuario-drawer/perfil-usuario-drawer';

@Component({
  selector: 'app-dashboard-sst',
  standalone: true,
  imports: [CommonModule, RouterLink, PerfilUsuarioDrawer],
  templateUrl: './dashboard-sst.html',
  styleUrl: './dashboard-sst.css'
})
export class DashboardSst implements OnInit {
  authService = inject(AuthService);
  private integracaoService = inject(IntegracaoService);

  perfilDrawerAberto = false;
  chamadosAbertosQtd = 0;
  prazosProximosQtd = 0;
  prazosVencidosQtd = 0;

  ngOnInit(): void {
    this.integracaoService.listarChamadosAbertos().subscribe({
      next: (lista) => (this.chamadosAbertosQtd = lista?.length || 0)
    });
    this.integracaoService.listarPrazosProximos().subscribe({
      next: (lista) => (this.prazosProximosQtd = lista?.length || 0)
    });
    this.integracaoService.listarPrazosVencidos().subscribe({
      next: (lista) => (this.prazosVencidosQtd = lista?.length || 0)
    });
  }
}