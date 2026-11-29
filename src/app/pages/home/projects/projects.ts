import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { PROJECTS } from '../../../data/projects';
import { SKILLS, TECH_NAMES } from '../../../data/skills';

@Component({
  selector: 'app-projects',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly projects = PROJECTS;
  protected readonly activeIndex = signal(0);
  protected readonly active = computed(() => this.projects[this.activeIndex()]);

  /** Returns the display name of a technology icon. */
  protected techName(icon: string): string {
    return SKILLS.find((skill) => skill.icon === icon)?.name ?? TECH_NAMES[icon] ?? icon;
  }

  /** Returns all technology names as a comma list. */
  protected techList(icons: string[]): string {
    return icons.map((icon) => this.techName(icon)).join(', ');
  }

  /** Activates the project tab at the given index. */
  protected select(index: number): void {
    this.activeIndex.set(index);
  }

  /** Switches tabs with the arrow keys. */
  protected onTabKey(event: KeyboardEvent): void {
    const count = this.projects.length;
    let next = this.activeIndex();
    if (event.key === 'ArrowRight') next = (next + 1) % count;
    else if (event.key === 'ArrowLeft') next = (next - 1 + count) % count;
    else return;
    event.preventDefault();
    this.select(next);
    document.getElementById(`project-tab-${next}`)?.focus();
  }
}
