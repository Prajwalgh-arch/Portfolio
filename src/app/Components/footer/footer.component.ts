import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();

  socialLinks = [
    { icon: 'fab fa-github', link: 'https://github.com/Prajwalgh-arch' },
    { icon: 'fab fa-linkedin', link: 'https://linkedin.com/in/yourusername' },
    { icon: 'fab fa-twitter', link: 'https://twitter.com/yourusername' }
  ];

  quickLinks = ['home', 'about', 'projects', 'experience', 'contact'];
}
