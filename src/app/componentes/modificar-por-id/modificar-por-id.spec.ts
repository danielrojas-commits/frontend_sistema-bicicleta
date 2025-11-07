import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModificarPorId } from './modificar-por-id';

describe('ModificarPorId', () => {
  let component: ModificarPorId;
  let fixture: ComponentFixture<ModificarPorId>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModificarPorId]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModificarPorId);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
