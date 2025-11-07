import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarBicicletas } from './listar-bicicletas';

describe('ListarBicicletas', () => {
  let component: ListarBicicletas;
  let fixture: ComponentFixture<ListarBicicletas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarBicicletas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarBicicletas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
