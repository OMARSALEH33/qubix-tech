import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ProjectVisualComponent } from '../../shared/components/project-visual/project-visual.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProjectVisualComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  readonly lang = inject(LanguageService);
  readonly openFaqIndex = signal<number | null>(1);

  toggleFaq(index: number): void {
    this.openFaqIndex.update((current) => (current === index ? null : index));
  }
}
