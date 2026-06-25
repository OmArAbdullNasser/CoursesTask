import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './empty-state.component.html',
  styleUrls: ['./empty-state.component.scss']
})
export class EmptyStateComponent {
  @Input() title: string = 'No results found';
  @Input() subtitle: string = 'Try adjusting your search or filters to find what you are looking for.';
  @Input() icon: string = 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'; // Default to search icon
  @Input() actionLabel?: string;
  @Output() actionClick = new EventEmitter<void>();

  onActionClick() {
    this.actionClick.emit();
  }
}
