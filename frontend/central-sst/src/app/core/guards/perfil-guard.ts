
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

type Perfil = 'Administrador' | 'ProfissionalSST' | 'Trabalhador';

export const perfilGuard = (perfisPermitidos: Perfil[]): CanActivateFn => {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const token = authService.obterToken();
    const usuario = authService.obterUsuario();

    if (!token || !usuario) {
      return router.createUrlTree(['/login']);
    }

    if (perfisPermitidos.includes(usuario.perfil)) {
      return true;
    }

    return router.createUrlTree(['/login']);
  };
};
