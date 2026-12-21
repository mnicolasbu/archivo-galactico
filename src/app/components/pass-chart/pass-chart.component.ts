import { AfterViewInit, Component, ElementRef, input, OnDestroy, ViewChild } from '@angular/core';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-pass-chart',
  template: `<canvas #canvas></canvas>`,
  styles: [':host { display: block; max-width: 420px; margin: 0 auto; }'],
})
export class PassChartComponent implements AfterViewInit, OnDestroy {
  passed = input.required<number>();
  failed = input.required<number>();
  @ViewChild('canvas') canvas!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  ngAfterViewInit(): void {
    this.chart = new Chart(this.canvas.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Aprobados', 'Suspensos'],
        datasets: [
          {
            data: [this.passed(), this.failed()],
            backgroundColor: ['#43d17a', '#ff6b6b'],
            borderColor: '#141b33',
            borderWidth: 3,
          },
        ],
      },
      options: {
        responsive: true,
        color: '#e8ecf5',
        plugins: {
          title: { display: true, text: 'Aprobados y suspensos', color: '#ffd54f' },
          legend: { labels: { color: '#e8ecf5' } },
        },
      },
    });
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }
}