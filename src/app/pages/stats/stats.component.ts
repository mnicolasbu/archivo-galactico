import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { GroupChartComponent } from '../../components/group-chart/group-chart.component';
import { PassChartComponent } from '../../components/pass-chart/pass-chart.component';
import { Grade } from '../../models/grade.model';
import { GradesService } from '../../services/grades.service';

@Component({
  selector: 'app-stats',
  imports: [DecimalPipe, GroupChartComponent, PassChartComponent],
  templateUrl: './stats.component.html',
  styleUrl: './stats.component.scss',
})
export class StatsComponent implements OnInit {
  private service = inject(GradesService);

  grades = signal<Grade[]>([]);
  loading = signal(true);
  error = signal(false);

  summary = computed(() => this.service.summarize(this.grades()));
  counts = computed(() => this.service.countByGroup(this.grades()));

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
}