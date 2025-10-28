import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroComponent } from './Components/hero/hero.component';
import { AboutComponent } from './Components/about/about.component';
import { ProjectsComponent } from './Components/project/project.component';
import { ExperienceComponent } from './Components/experience/experience.component';
import { ContactComponent } from './Components/contact/contact.component';
import { FooterComponent } from './Components/footer/footer.component';
import { SkillComponent } from "./Components/skill/skill.component";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroComponent, AboutComponent, ProjectsComponent, ExperienceComponent, ContactComponent, FooterComponent, SkillComponent, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  
})
export class AppComponent {
  mobileMenuOpen = false;
  sections = ['home', 'about', 'projects', 'experience', 'contact'];


  isDarkMode = false;

  constructor() {
    
    this.isDarkMode = localStorage.getItem('theme') === 'dark';
    this.updateBodyClass();
  }

  
  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.updateBodyClass();
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
  }


  private updateBodyClass() {
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }
}
