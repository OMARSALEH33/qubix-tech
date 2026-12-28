import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProjectVisualComponent } from './project-visual.component';

describe('ProjectVisualComponent', () => {
  let component: ProjectVisualComponent;
  let fixture: ComponentFixture<ProjectVisualComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectVisualComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectVisualComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('variant', 'wms');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
