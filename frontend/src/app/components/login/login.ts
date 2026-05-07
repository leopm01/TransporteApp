import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  correo = '';
  password = '';

  constructor(private router: Router) {}

  login() {

  const usuarios = [

    {
      correo: 'admin@transporte.com',
      password: '123456',
      rol: 'Administrador'
    },

    {
      correo: 'operador@transporte.com',
      password: '123456',
      rol: 'Operador'
    }

  ];

  const usuarioValido = usuarios.find(u =>
    u.correo === this.correo &&
    u.password === this.password
  );

  if (usuarioValido) {

    sessionStorage.setItem(
      'access_token',
      'token-demo'
    );

    sessionStorage.setItem(
      'usuario',
      usuarioValido.correo
    );

    sessionStorage.setItem(
      'rol',
      usuarioValido.rol
    );

    this.router.navigate(['/']);

  } else {

    alert('Correo o contraseña incorrectos');

  }

}
}