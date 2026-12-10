import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { fadeInAnimation } from '../../animations';

interface Project {
  title: string;
  description: string;
  icon: string;
  image?: string;
  github?: string;
  demo?: string;
  tags: string[];
}

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.component.html',
  styleUrl: './portfolio.component.scss',
  animations: [fadeInAnimation]
})
export class PortfolioComponent {
  projects = signal<Project[]>([
    {
      title: 'Páginas de vendas e funis',
      description: 'Desenvolvimento de páginas de vendas e funis completos (front, upsell, downsell e thanks) com foco em velocidade, conversão e integração com as plataformas de checkout.',
      icon: 'bi-funnel',
      tags: ['Conversão', 'Front-end', 'Checkout']
    },
    {
      title: 'Plataforma de pós-venda e rastreio',
      description: 'Plataforma que centraliza suporte, régua de comunicação por e-mail e rastreio de pedidos, integrada a plataformas de pagamento e de entrega. Sob minha responsabilidade.',
      icon: 'bi-box-seam',
      tags: ['Pós-venda', 'Automação', 'APIs']
    },
    {
      title: 'Painel interno de operação',
      description: 'Painel que organiza o portfólio de produtos, avisos de página, monitoramento de URLs e rotinas automáticas, com deploy automatizado.',
      icon: 'bi-speedometer2',
      tags: ['Node.js', 'Python', 'CI/CD']
    },
    {
      title: 'Site institucional The NorthScale',
      description: 'Site novo da empresa, com painel de gestão e blog, rodando em VPS próprio com HTTPS por subdomínio.',
      icon: 'bi-globe2',
      tags: ['Ionic', 'Django', 'PostgreSQL']
    },
    {
      title: 'Linktree pessoal',
      description: 'Página de links do meu Instagram @dev.lucasgalindo, feita em Angular.',
      icon: 'bi-link-45deg',
      github: 'https://github.com/Lucras22/meu-linktree',
      demo: 'https://linktree-galindo.onrender.com/',
      tags: ['Angular', 'SCSS', 'Render']
    },
    {
      title: 'Este portfólio',
      description: 'Portfólio pessoal em Angular, com seções de sobre, habilidades, experiência, projetos e contato.',
      icon: 'bi-person-workspace',
      github: 'https://github.com/Lucras22/portfolio-lucas-v2',
      demo: 'https://portfolio-lucas-v2.onrender.com/',
      tags: ['Angular', 'Bootstrap', 'SCSS']
    }
  ]);
}
