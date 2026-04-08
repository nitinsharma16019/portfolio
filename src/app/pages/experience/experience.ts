import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: false,
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {
  experiences = [
    {
      company: 'Tech Solutions Inc.',
      role: 'Senior Software Engineer',
      period: '2021 - Present',
      description: 'Leading frontend development for enterprise applications.'
    },
    {
      company: 'Creative Apps Lab',
      role: 'Full Stack Developer',
      period: '2019 - 2021',
      description: 'Built scalable REST APIs and responsive web interfaces.'
    }
  ];
}