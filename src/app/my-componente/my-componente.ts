import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-my-componente',
  imports: [
    RouterOutlet, 
    RouterLink
  ],
  templateUrl: './my-componente.html',
  styleUrl: './my-componente.css',
})
export class MyComponente {
}
