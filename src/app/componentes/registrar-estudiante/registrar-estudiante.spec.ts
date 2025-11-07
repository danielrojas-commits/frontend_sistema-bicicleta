import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrarEstudiante } from './registrar-estudiante';

describe('RegistrarEstudiante', () => {
  let component: RegistrarEstudiante;
  let fixture: ComponentFixture<RegistrarEstudiante>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrarEstudiante]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrarEstudiante);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
