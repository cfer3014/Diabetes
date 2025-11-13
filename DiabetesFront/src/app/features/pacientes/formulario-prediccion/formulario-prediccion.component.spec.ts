import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioPrediccionComponent } from './formulario-prediccion.component';

describe('FormularioPrediccionComponent', () => {
  let component: FormularioPrediccionComponent;
  let fixture: ComponentFixture<FormularioPrediccionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioPrediccionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormularioPrediccionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
