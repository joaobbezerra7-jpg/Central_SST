import { Component } from '@angular/core';

import { AuthService } from '../../core/services/auth';
import { PerfilUsuarioDrawer } from '../../shared/components/perfil-usuario-drawer/perfil-usuario-drawer';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink, PerfilUsuarioDrawer],
  selector: 'app-dashboard-admin',
  styleUrl: './dashboard-admin.css',
  templateUrl: './dashboard-admin.html',
})
export class DashboardAdmin {
  authService = inject(AuthService);
  perfilDrawerAberto = false;
}