import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  esLogin = false;

  usuario = '';

  rol = '';

  constructor(private router: Router) {

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {

        this.esLogin =
          event.urlAfterRedirects === '/login';

        this.usuario =
          sessionStorage.getItem('usuario') || '';

        this.rol =
          sessionStorage.getItem('rol') || '';

      });

  }

  logout() {

    sessionStorage.clear();

    this.router.navigate(['/login']);

  }

}