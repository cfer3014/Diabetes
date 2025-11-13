// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { PrediccionService, PrediccionRequest, PrediccionResponse } from '../../../services/prediccion.service';
// import { MatSnackBar } from '@angular/material/snack-bar';
// import { MatCard } from "@angular/material/card";

// @Component({
//   selector: 'app-formulario-prediccion',
//   templateUrl: './formulario-prediccion.component.html',
//   styleUrls: ['./formulario-prediccion.component.scss'],
//   imports: [MatCard]
// })
// export class FormularioPrediccionComponent implements OnInit {
//   form: FormGroup;
//   cargando = false;
//   resultado: PrediccionResponse | null = null;

//   constructor(
//     private fb: FormBuilder,
//     private prediccionService: PrediccionService,
//     private snackBar: MatSnackBar
//   ) {
//     this.form = this.fb.group({
//       pacienteId: [1, Validators.required],
//       glucosa: ['', [Validators.required, Validators.min(0)]],
//       presionArterial: ['', [Validators.required, Validators.min(0)]],
//       espesorPiel: ['', [Validators.required, Validators.min(0)]],
//       insulina: ['', [Validators.required, Validators.min(0)]],
//       imc: ['', [Validators.required, Validators.min(0)]],
//       historialGenético: ['', [Validators.required, Validators.min(0), Validators.max(1)]],
//       edad: ['', [Validators.required, Validators.min(18), Validators.max(120)]]
//     });
//   }

//   ngOnInit(): void {}

//   onSubmit(): void {
//     if (this.form.invalid) {
//       this.snackBar.open('⚠️ Por favor completa todos los campos', 'Cerrar', { duration: 3000 });
//       return;
//     }

//     this.cargando = true;
//     const request = this.form.value as PrediccionRequest;

//     this.prediccionService.crearPrediccion(request).subscribe({
//       next: (response) => {
//         this.resultado = response;
//         this.cargando = false;
//         this.snackBar.open('✅ ' + response.mensaje, 'Cerrar', { duration: 5000 });
//       },
//       error: (error) => {
//         this.cargando = false;
//         console.error(error);
//         this.snackBar.open('❌ Error al procesar la predicción', 'Cerrar', { duration: 3000 });
//       }
//     });
//   }

//   limpiar(): void {
//     this.form.reset();
//     this.resultado = null;
//   }

//   obtenerColorRiesgo(prediccion: string): string {
//     switch (prediccion.toLowerCase()) {
//       case 'alto': return '#f44336';
//       case 'medio': return '#ff9800';
//       case 'bajo': return '#4caf50';
//       default: return '#2196f3';
//     }
//   }
// }


import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { PrediccionService, PrediccionRequest, PrediccionResponse } from '../../../services/prediccion.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

// Angular Material Modules
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// Flex Layout
// import { FlexLayoutModule } from '@angular/flex-layout';


import { FlexLayoutModule } from '@ngbracket/ngx-layout'; // tu FlexLayout


@Component({
  selector: 'app-formulario-prediccion',
  standalone: true,
  imports: [
   CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatProgressSpinnerModule
    ,FlexLayoutModule
  ],
  templateUrl: './formulario-prediccion.component.html',
  styleUrls: ['./formulario-prediccion.component.scss']
})
export class FormularioPrediccionComponent implements OnInit {
  form: FormGroup;
  cargando = false;
  resultado: PrediccionResponse | null = null;

  constructor(
    private fb: FormBuilder,
    private prediccionService: PrediccionService,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      pacienteId: [1, Validators.required],
      glucosa: ['', [Validators.required, Validators.min(0)]],
      presionArterial: ['', [Validators.required, Validators.min(0)]],
      espesorPiel: ['', [Validators.required, Validators.min(0)]],
      insulina: ['', [Validators.required, Validators.min(0)]],
      imc: ['', [Validators.required, Validators.min(0)]],
      historialGenético: ['', [Validators.required, Validators.min(0), Validators.max(1)]],
      edad: ['', [Validators.required, Validators.min(18), Validators.max(120)]]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.form.invalid) {
      this.snackBar.open('⚠️ Por favor completa todos los campos', 'Cerrar', { duration: 3000 });
      return;
    }

    this.cargando = true;
    const request = this.form.value as PrediccionRequest;

    this.prediccionService.crearPrediccion(request).subscribe({
      next: (response) => {
        this.resultado = response;
        this.cargando = false;
        this.snackBar.open('✅ ' + response.mensaje, 'Cerrar', { duration: 5000 });
      },
      error: (error) => {
        this.cargando = false;
        console.error(error);
        this.snackBar.open('❌ Error al procesar la predicción', 'Cerrar', { duration: 3000 });
      }
    });
  }

  limpiar(): void {
    this.form.reset();
    this.resultado = null;
  }

  obtenerColorRiesgo(prediccion: string): string {
    switch (prediccion.toLowerCase()) {
      case 'alto': return '#f44336';
      case 'medio': return '#ff9800';
      case 'bajo': return '#4caf50';
      default: return '#2196f3';
    }
  }
}
