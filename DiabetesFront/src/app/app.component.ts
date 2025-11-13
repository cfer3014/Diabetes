// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.scss'
// })
// export class AppComponent {
//   title = 'DiabetesFront';
// }


import { Component } from '@angular/core';
import { FormularioPrediccionComponent } from './features/pacientes/formulario-prediccion/formulario-prediccion.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormularioPrediccionComponent],
  template: `<app-formulario-prediccion></app-formulario-prediccion>`,
})
export class AppComponent {}