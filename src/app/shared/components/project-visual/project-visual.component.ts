import { Component, input } from '@angular/core';
import { ProjectId } from '../../../core/models/site.model';

@Component({
  selector: 'app-project-visual',
  standalone: true,
  templateUrl: './project-visual.component.html',
  styleUrl: './project-visual.component.css'
})
export class ProjectVisualComponent {
  readonly variant = input.required<ProjectId>();
  readonly isRtl = input<boolean>(true);
}
