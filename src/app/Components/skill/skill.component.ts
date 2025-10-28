import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillCategory {
  title: string;
  skills: { id: string; name: string; level: number; icon?: string }[];
}

@Component({
  selector: 'app-skill',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skill.component.html',
  styleUrls: ['./skill.component.scss'],
})
export class SkillComponent {
  categories: SkillCategory[] = [
    {
      title: 'Frontend',
      skills: [
        { id: 'angular', name: 'Angular', level: 90, icon: 'devicon-angularjs-plain' },
        { id: 'react', name: 'React', level: 90, icon: 'devicon-react-original' },
        { id: 'tailwind', name: 'TailwindCSS', level: 90, icon: 'devicon-tailwindcss-plain' },
      ],
    },
    {
      title: 'Backend',
      skills: [
        { id: 'java', name: 'Node.js', level: 50, icon: 'devicon-nodejs-plain' },
       { id: 'express', name: 'Express', level: 50, icon: 'devicon-express-original' },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { id: 'git', name: 'Git', level: 90, icon: 'devicon-git-plain' },
       
      ],
    },
  ];
}
