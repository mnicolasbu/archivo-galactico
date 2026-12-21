import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Grade } from '../models/grade.model';

export interface Summary {
  total: number;
  passed: number;
  failed: number;
  average: number | null;
}

@Injectable({ providedIn: 'root' })
export class GradesService {
  constructor(private http: HttpClient) {}

  getGrades(): Observable<Grade[]> {
    return this.http
      .get('data/notas_pec4.csv', { responseType: 'text' })
      .pipe(map((text) => this.parse(text)));
  }

  parse(text: string): Grade[] {
    return text
      .split(/\r?\n/)
      .slice(1)
      .filter((line) => line.trim() !== '')
      .map((line) => {
        const [id, group, grade, absences] = line.split(',');
        return {
          id: Number(id),
          group: group.trim(),
          finalGrade: Number(grade),
          absences: Number(absences),
        };
      });
  }

  summarize(grades: Grade[]): Summary {
    const total = grades.length;
    const passed = grades.filter((g) => g.finalGrade >= 5).length;
    const sum = grades.reduce((acc, g) => acc + g.finalGrade, 0);
    return {
      total,
      passed,
      failed: total - passed,
      average: total === 0 ? null : sum / total,
    };
  }

  countByGroup(grades: Grade[]): Record<string, number> {
    const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    for (const g of grades) {
      if (g.group in counts) {
        counts[g.group]++;
      }
    }
    return counts;
  }
}