import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MyComponente } from "./my-componente/my-componente";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MyComponente],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('myproject');
}
