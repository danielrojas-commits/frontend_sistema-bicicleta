import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { Estudiante } from './estudiantes';

describe('Estudiante Service', () => {
  let service: Estudiante;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(Estudiante);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
