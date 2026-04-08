import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: false,
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  dummyProjects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-featured online store with payment integration.',
      tech: ['Angular', 'Node.js', 'MongoDB'],
      image: 'https://via.placeholder.com/300x200'
    },
    {
      title: 'Social Media Dashboard',
      description: 'Real-time analytics dashboard for social media management.',
      tech: ['D3.js', 'Angular Material', 'Firebase'],
      image: 'https://via.placeholder.com/300x200'
    }
  ];
}
