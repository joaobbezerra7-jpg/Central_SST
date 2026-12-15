import { Component } from '@angular/core';

import { AuthService } from '../../core/services/auth';
import { PerfilUsuarioDrawer } from '../../shared/components/perfil-usuario-drawer/perfil-usuario-drawer';

@Component({
  imports: [],
  selector: 'app-dashboard-sst',
  styleUrl: './dashboard-sst.css',
  templateUrl: './dashboard-sst.html',
})
export class DashboardSst {
  authService = inject(AuthService);
  perfilDrawerAberto = false;
}