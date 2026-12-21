import { DecimalPipe } from '@angular/common';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Grade } from '../../models/grade.model';
import { ResultPipe } from '../../pipes/result.pipe';
import { GradesService } from '../../services/grades.service';

@Component({
  selector: 'app-results',
  imports: [ScrollingModule, DecimalPipe, ResultPipe],
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss',
})
export class ResultsComponent implements OnInit {
  private service = inject(GradesService);

  grades = signal<Grade[]>([]);
  loading = signal(true);
  error = signal(false);

  readonly rowHeight = 48;

  ngOnInit(): void {
    this.service.getGrades().subscribe({
      next: (list) => {
        this.grades.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(true);
        this.loading.set(false);
      },
    });
  }

  trackById(_: number, g: Grade): number {
    return g.id;
  }
}