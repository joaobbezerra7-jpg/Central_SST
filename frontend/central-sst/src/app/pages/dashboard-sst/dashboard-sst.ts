import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth';
import { PerfilUsuarioDrawer } from '../../shared/components/perfil-usuario-drawer/perfil-usuario-drawer';

@Component({
  selector: 'app-dashboard-sst',
  standalone: true,
  imports: [CommonModule, RouterLink, PerfilUsuarioDrawer],
  templateUrl: './dashboard-sst.html',
  styleUrl: './dashboard-sst.css'
})
export class DashboardSst {
  authService = inject(AuthService);
  perfilDrawerAberto = false;
}