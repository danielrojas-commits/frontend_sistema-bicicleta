import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ObtenerBicicleta } from './obtener-bicicleta';

describe('ObtenerBicicleta', () => {
  let component: ObtenerBicicleta;
  let fixture: ComponentFixture<ObtenerBicicleta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObtenerBicicleta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ObtenerBicicleta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
