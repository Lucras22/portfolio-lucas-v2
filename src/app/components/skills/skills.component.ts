import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  icon: string;
}

interface SkillGroup {
  title: string;
  icon: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss'
})
export class SkillsComponent {
  groups = signal<SkillGroup[]>([
    {
      title: 'Front-end',
      icon: 'bi-window-stack',
      skills: [
        { name: 'HTML / CSS / JavaScript', icon: 'bi-filetype-html' },
        { name: 'Angular', icon: 'bi-braces' },
        { name: 'Ionic', icon: 'bi-phone' },
        { name: 'Páginas de alta conversão', icon: 'bi-graph-up-arrow' }
      ]
    },
    {
      title: 'Back-end & Dados',
      icon: 'bi-database',
      skills: [
        { name: 'Python / Django', icon: 'bi-filetype-py' },
        { name: 'Node.js', icon: 'bi-filetype-js' },
        { name: 'PostgreSQL', icon: 'bi-database-fill' },
        { name: 'APIs REST e webhooks', icon: 'bi-plug' }
      ]
    },
    {
      title: 'Infra & Automação',
      icon: 'bi-hdd-network',
      skills: [
        { name: 'Linux / VPS', icon: 'bi-terminal' },
        { name: 'Docker', icon: 'bi-box-seam' },
        { name: 'CI/CD (GitHub Actions)', icon: 'bi-git' },
        { name: 'n8n', icon: 'bi-diagram-3' }
      ]
    },
    {
      title: 'Vendas Online',
      icon: 'bi-cart-check',
      skills: [
        { name: 'Checkout e pagamentos', icon: 'bi-credit-card' },
        { name: 'Funis (front, upsell, downsell)', icon: 'bi-funnel' },
        { name: 'Tracking e UTMs', icon: 'bi-bullseye' },
        { name: 'Segurança e monitoramento', icon: 'bi-shield-check' }
      ]
    }
  ]);

  softSkills = signal<Skill[]>([
    { name: 'Comunicação', icon: 'bi-chat-dots' },
    { name: 'Proatividade', icon: 'bi-lightning-charge' },
    { name: 'Comprometimento', icon: 'bi-award' },
    { name: 'Liderança de time', icon: 'bi-people' }
  ]);
}
