import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-factorial.component',
  imports: [
    FormsModule,
    InputTextModule,
    ButtonModule
  ],
  templateUrl: './factorial.component.html',
  styleUrl: './factorial.component.css',
})
export class FactorialComponent {
  numero: number = 0;
  resultado: number = 1;
  procedimiento: string = '';

    calcularFactorial() {

      if (this.numero < 0) {
        this.resultado = 0;
        this.procedimiento = 'No existe factorial para números negativos';
        return;
      }

      let factorial = 1;
      let pasos: string[] = [];

      for (let i = 1; i <= this.numero; i++) {
        factorial *= i;
        pasos.push(i.toString());
      }

      this.resultado = factorial;
      this.procedimiento = pasos.join(' × ');
    }
}
