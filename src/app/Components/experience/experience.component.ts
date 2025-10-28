import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experiences = [
    {
      role: 'Frontend Developer(APPRENTICE)',
      company: 'Open Financial Technologies.',
      period: 'April 2025 - Present',
      description: 'Developed responsive and interactive web applications using Angular and Tailwind CSS. Collaborated with design and backend teams to deliver high-quality products.',
      technologies: ['Angular', 'TypeScript', 'Tailwind CSS', 'RxJS']
    },
    {
      role: 'UI/UX Engineer(intern)',
      company: 'Aqmenz',
      period: 'Jan 2025 - Feb 2025',
      description: 'Designed and implemented intuitive user interfaces and workflows. Optimized web performance and accessibility.',
      technologies: ['React', 'Figma', 'CSS3', 'JavaScript']
    },
    {
      role: 'Intern Developer',
      company: 'College',
      period: 'Jan 2024 - March 2024',
      description: 'Assisted in building web apps and prototypes, focusing on frontend components and reusable modules.',
      technologies: ['HTML', 'CSS', 'JavaScript']
    }
  ];
}
