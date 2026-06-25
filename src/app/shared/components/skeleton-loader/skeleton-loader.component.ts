import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skeleton-loader.component.html',
  styleUrls: ['./skeleton-loader.component.scss']
})
export class SkeletonLoaderComponent {
  @Input() type: 'text' | 'card' | 'table-row' = 'text';
  @Input() count: number = 1;

  get countArray(): number[] {
    return Array(this.count).fill(0).map((_, i) => i);
  }
}
