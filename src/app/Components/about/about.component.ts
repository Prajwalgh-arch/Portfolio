import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports:[CommonModule],
  standalone:true,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  
  name: string = 'Prajwal G.H';
  role: string = 'Frontend Engineer';
  experience: string = '6 months';
  skills: string[] = ['Angular', 'Tailwind CSS'];
  description: string[] = [
    "Hi! I’m PrajwalG.H ,a passionate Frontend Engineer with a focus on building responsive, user-friendly web applications.",
    "Over the past 6 months, I’ve been working extensively with Angular and Tailwind CSS, creating sleek, modern interfaces that enhance user experiences.",
    "I love turning design concepts into functional, interactive applications, ensuring that every detail — from animations to layout responsiveness — is polished. I’m constantly learning and experimenting with new technologies to improve my skills and deliver high-quality web solutions.",
    "When I’m not coding, you’ll likely find me exploring new UI/UX trends or tinkering with small personal projects to keep my skills sharp."
  ];
  profileImage: string = 'assets/profile.jpg'; 
}
