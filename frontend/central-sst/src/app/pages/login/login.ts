
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth';

import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  private authService = inject(AuthService);
  private router = inject(Router);

  email: string = '';
  senha: string = '';
  mostrarSenha: boolean = false;
  mensagem: string = '';
  carregando: boolean = false;

  entrar(): void {

    this.mensagem = '';
    this.carregando = true;

    const dados = {
      email: this.email,
      senha: this.senha
    };

    this.authService.entrar(dados).subscribe({

      next: (resposta) => {

        console.log('Usuário autenticado:', resposta.usuario);

        this.mensagem = 'Login realizado com sucesso!';

        this.carregando = false;

        switch (resposta.usuario.perfil) {

          case 'ProfissionalSST':
            this.router.navigate(['/profissional-sst/dashboard']);
            break;

          case 'Trabalhador':
            this.router.navigate(['/trabalhador/chamados']);
            break;

          case 'Administrador':
            this.mensagem = 'Login realizado! O painel do administrador ainda está em integração.';
            break;

        }

      },

      error: (erro) => {

        console.error('Erro ao realizar login:', erro);

        this.mensagem =
          'Não foi possível conectar ao servidor. Tente novamente mais tarde.';

        this.carregando = false;

      }

    });

  }
}
