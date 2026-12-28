import { Component, input } from '@angular/core';
import { VisualVariant } from '../../../core/models/site.model';

@Component({
  selector: 'app-project-visual',
  standalone: true,
  templateUrl: './project-visual.component.html',
  styleUrl: './project-visual.component.css'
})
export class ProjectVisualComponent {
  readonly variant = input.required<VisualVariant>();
  readonly isRtl = input<boolean>(true);
}
