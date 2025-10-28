import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss']
})
export class ProjectsComponent {
  projects = [
    {
      name: 'Portfolio Website',
      description: 'A modern portfolio to showcase my work with Angular & Tailwind.',
      image: 'https://cdn.dribbble.com/userupload/30694708/file/original-ae5c3494c440784e8971784775712ea3.png?resize=2048x1536&vertical=center',
      technologies: ['Angular', 'Tailwind CSS', 'TypeScript'],
      link: 'https://6valley.app/ecommerce-cms-solution-demo/?utm_source=chatgpt.com'
    },
    {
      name: 'E-commerce App',
      description: 'Online store with shopping cart, product filters, and payment integration.',
      image: 'https://unblast.com/wp-content/uploads/2019/12/eCommerce-Mobile-App-Template-1.jpg',
      technologies: ['Angular', 'Tailwind CSS', 'TypeScript','Sass'],
      link: 'https://6valley.app/ecommerce-cms-solution-demo/?utm_source=chatgpt.com'
    },
    {
      name: 'Cards-app',
      description: 'A productivity app to manage and track daily tasks efficiently.',
      image: 'https://www.sketchappsources.com/resources/source-image/bootstrap-ecommerce-uikit.png',
      technologies: ['Angular', 'JS', 'Tailwind CSS'],
      link: 'https://prajwalgh-arch.github.io/NotesApp/'
    }
  ];
}



