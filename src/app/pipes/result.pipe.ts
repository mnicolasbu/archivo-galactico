import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'result' })
export class ResultPipe implements PipeTransform {
  transform(grade: number): string {
    return grade >= 5 ? 'Aprobado' : 'Suspenso';
  }
}