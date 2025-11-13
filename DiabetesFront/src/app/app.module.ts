// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
// import { HttpClientModule } from '@angular/common/http';
// import { ReactiveFormsModule } from '@angular/forms';

// // Angular Material
// import { MatCardModule } from '@angular/material/card';
// import { MatFormFieldModule } from '@angular/material/form-field';
// import { MatInputModule } from '@angular/material/input';
// import { MatButtonModule } from '@angular/material/button';
// import { MatSnackBarModule } from '@angular/material/snack-bar';
// import { MatTableModule } from '@angular/material/table';
// import { MatChipsModule } from '@angular/material/chips';
// import { MatProgressBarModule } from '@angular/material/progress-bar';
// import { MatToolbarModule } from '@angular/material/toolbar';

// import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// // Flex Layout
// import { FlexLayoutModule } from 'ngx-flexible-layout';

// // Componentes
// import { AppComponent } from './app.component';
// import { FormularioPrediccionComponent } from './features/pacientes/formulario-prediccion/formulario-prediccion.component';
// import { HistorialPrediccionesComponent } from './features/pacientes/historial-predicciones/historial-predicciones.component';

// @NgModule({
//   declarations: [
//     AppComponent,
//     FormularioPrediccionComponent,
//     HistorialPrediccionesComponent
//   ],
//   imports: [
//     BrowserModule,
//     BrowserAnimationsModule,
//     HttpClientModule,
//     ReactiveFormsModule,
//     FlexLayoutModule,
//     MatCardModule,
//     MatFormFieldModule,
//     MatInputModule,
//     MatButtonModule,
//     MatSnackBarModule,
//     MatTableModule,
//     MatChipsModule,
//     MatProgressBarModule,
//     MatToolbarModule,
//     MatProgressSpinnerModule
//   ],
//   providers: [],
//   bootstrap: [AppComponent]
// })
// export class AppModule {}


import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { MatToolbarModule } from '@angular/material/toolbar';
import { FormularioPrediccionComponent } from './features/pacientes/formulario-prediccion/formulario-prediccion.component';
import { HistorialPrediccionesComponent } from './features/pacientes/historial-predicciones/historial-predicciones.component';


import { BrowserAnimationsModule } from '@angular/platform-browser/animations';





@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    BrowserAnimationsModule,
    CommonModule,
    MatToolbarModule,
    FormularioPrediccionComponent,
    HistorialPrediccionesComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {}
