import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: false,
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  skillCategories = [
    { name: 'Frontend', skills: ['Angular', 'TypeScript', 'HTML5', 'SCSS'] },
    { name: 'Backend', skills: ['Node.js', 'Express', 'Java', 'Python'] },
    { name: 'Database', skills: ['MongoDB', 'PostgreSQL', 'Redis'] }
  ];
}
