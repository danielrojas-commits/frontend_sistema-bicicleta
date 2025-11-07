import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Bicicleta } from './bicicleta';

describe('Bicicleta', () => {
  let component: Bicicleta;
  let fixture: ComponentFixture<Bicicleta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Bicicleta]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Bicicleta);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
