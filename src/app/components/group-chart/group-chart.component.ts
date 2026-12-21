import { AfterViewInit, Component, ElementRef, input, OnDestroy, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-group-chart',
  template: `<canvas #canvas></canvas>`,
  styles: [':host { display: block; max-width: 640px; margin: 0 auto; }'],
})
export class GroupChartComponent implements AfterViewInit, OnDestroy {
  counts = input.required<Record<string, number>>();
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit(): void {
    const data = this.counts();
    this.chart = new Chart(this.canvas.nativeElement, {
      type: 'bar',
      data: {
        labels: Object.keys(data).map((g) => 'Grupo ' + g),
        datasets: [
          {
            label: 'Estudiantes',
            data: Object.values(data),
            backgroundColor: ['#1e88e5', '#43d17a', '#ffd54f', '#b388ff'],
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        color: '#e8ecf5',
        plugins: {
          title: { display: true, text: 'Estudiantes por grupo', color: '#ffd54f' },
          legend: { display: false },
        },
        scales: {
          x: { ticks: { color: '#9aa5c0' }, grid: { color: 'rgba(255,255,255,0.06)' } },
          y: {
            beginAtZero: true,
            ticks: { precision: 0, color: '#9aa5c0' },
            grid: { color: 'rgba(255,255,255,0.06)' },
          },
        },
      },
    });
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}