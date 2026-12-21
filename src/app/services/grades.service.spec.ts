import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { GradesService } from './grades.service';
import { Grade } from '../models/grade.model';

const grade = (id: number, finalGrade: number): Grade => ({
  id,
  group: 'A',
  finalGrade,
  absences: 0,
});

describe('GradesService.summarize', () => {
  let service: GradesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(GradesService);
  });

  it('con las notas 4, 5 y 9: 3 estudiantes, 2 aprobados, 1 suspenso y media 6', () => {
    const s = service.summarize([grade(1, 4), grade(2, 5), grade(3, 9)]);

    expect(s.total).toBe(3);
    expect(s.passed).toBe(2);
    expect(s.failed).toBe(1);
    expect(s.average).toBe(6);
  });

  it('con una colección vacía: contadores a 0 y media no disponible (null)', () => {
    const s = service.summarize([]);

    expect(s.total).toBe(0);
    expect(s.passed).toBe(0);
    expect(s.failed).toBe(0);
    expect(s.average).toBeNull();
  });
});