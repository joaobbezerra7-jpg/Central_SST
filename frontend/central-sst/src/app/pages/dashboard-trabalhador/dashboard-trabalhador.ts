import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../core/services/auth';
import { PerfilUsuarioDrawer } from '../../shared/components/perfil-usuario-drawer/perfil-usuario-drawer';

@Component({
  standalone: true,
  imports: [RouterLink, PerfilUsuarioDrawer],
  selector: 'app-dashboard-trabalhador',
  styleUrl: './dashboard-trabalhador.css',
  templateUrl: './dashboard-trabalhador.html',
})
export class DashboardTrabalhador {
  authService = inject(AuthService);
  perfilDrawerAberto = false;
}