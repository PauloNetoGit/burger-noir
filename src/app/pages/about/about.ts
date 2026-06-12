import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [MatButtonModule, RouterLink, CommonModule, MatIconModule],
  template: `
    <div class="about-page">
      <!-- Hero -->
      <div class="about-hero">
        <div class="about-hero-inner">
          <span class="eyebrow">Nossa História</span>
          <h1>Nascidos da<br><em>obsessão</em></h1>
        </div>
        <div class="about-hero-bg"></div>
      </div>

      <!-- Story -->
      <section class="story">
        <div class="story-inner">
          <div class="story-visual">
            <div class="story-card">
              <div class="story-emoji">👨‍🍳</div>
              <div class="story-year">2018</div>
              <p>O ano em que tudo começou numa pequena cozinha em Recife</p>
            </div>
          </div>
          <div class="story-text">
            <span class="eyebrow">A Origem</span>
            <h2>Uma ideia simples:<br><em>fazer o melhor burger do Brasil</em></h2>
            <p>Em 2018, dois amigos com paixão por gastronomia e muita irreverência decidiram transformar a obsessão por burgers perfeitos em realidade. Sem franquias, sem receitas prontas — apenas estudo, experimentação e um compromisso inabalável com a qualidade.</p>
            <p>A primeira receita levou três meses para ser finalizada. O molho Noir — hoje nosso símbolo — passou por 47 versões antes de encontrar o equilíbrio certo entre defumado, ácido e umami.</p>
          </div>
        </div>
      </section>

      <!-- Timeline -->
      <section class="timeline-section">
        <div class="timeline-inner">
          <div class="section-header">
            <span class="eyebrow">Linha do Tempo</span>
            <h2>Nossa <em>Jornada</em></h2>
          </div>
          <div class="timeline">
            <div class="timeline-item" *ngFor="let event of timeline; let i = index" [class.right]="i % 2 !== 0">
              <div class="timeline-dot"></div>
              <div class="timeline-card">
                <span class="tl-year">{{ event.year }}</span>
                <h4>{{ event.title }}</h4>
                <p>{{ event.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Team -->
      <section class="team-section">
        <div class="team-inner">
          <div class="section-header">
            <span class="eyebrow">Nossa Equipe</span>
            <h2>As mentes por trás<br><em>da experiência</em></h2>
          </div>
          <div class="team-grid">
            <div class="team-card" *ngFor="let member of team">
              <div class="member-avatar">{{ member.emoji }}</div>
              <h4>{{ member.name }}</h4>
              <span class="member-role">{{ member.role }}</span>
              <p>{{ member.bio }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Values -->
      <section class="values-section">
        <div class="values-inner">
          <div class="section-header">
            <span class="eyebrow">O Que Nos Move</span>
            <h2>Nossos <em>Valores</em></h2>
          </div>
          <div class="values-grid">
            <div class="value-card" *ngFor="let v of values">
              <span class="value-icon">{{ v.icon }}</span>
              <h4>{{ v.title }}</h4>
              <p>{{ v.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="about-cta">
        <h2>Venha nos<br><em>conhecer pessoalmente</em></h2>
        <a routerLink="/menu" mat-flat-button class="cta-gold">Explorar o Cardápio</a>
      </section>
    </div>
  `,
  styles: [`
    .about-page { padding-top: 72px; }

    .about-hero {
      position: relative;
      padding: 6rem 2rem 5rem;
      overflow: hidden;
      border-bottom: 1px solid rgba(200,169,110,0.1);
    }
    .about-hero-bg {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 70% 100% at 80% 50%, #2C1810 0%, #0A0A0A 60%);
    }
    .about-hero-inner {
      position: relative;
      z-index: 1;
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .about-hero-inner h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(3rem, 7vw, 5.5rem);
      line-height: 1.08;
    }
    .about-hero-inner h1 em { color: var(--gold); font-style: italic; }

    /* Story */
    .story { padding: 6rem 2rem; }
    .story-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1.4fr;
      gap: 5rem;
      align-items: center;
    }
    .story-visual { display: flex; justify-content: center; }
    .story-card {
      background: var(--noir-card);
      border: 1px solid rgba(200,169,110,0.2);
      border-radius: 4px;
      padding: 3rem 2.5rem;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
      max-width: 280px;
    }
    .story-emoji { font-size: 5rem; }
    .story-year {
      font-family: 'Playfair Display', serif;
      font-size: 3rem;
      font-weight: 700;
      color: var(--gold);
      line-height: 1;
    }
    .story-card p { font-size: 0.82rem; color: var(--cream-dim); line-height: 1.6; }
    .story-text { display: flex; flex-direction: column; gap: 1.5rem; }
    .story-text h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.8rem, 3vw, 2.5rem);
      line-height: 1.2;
    }
    .story-text h2 em { color: var(--gold); font-style: italic; }
    .story-text p { font-size: 0.9rem; color: var(--cream-dim); line-height: 1.8; }

    /* Timeline */
    .timeline-section {
      padding: 5rem 2rem;
      background: var(--noir-soft);
      border-top: 1px solid rgba(200,169,110,0.08);
    }
    .timeline-inner { max-width: 900px; margin: 0 auto; }
    .section-header { text-align: center; margin-bottom: 3.5rem; display: flex; flex-direction: column; gap: 0.8rem; }
    .section-header h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3rem); }
    .section-header h2 em { color: var(--gold); font-style: italic; }
    .timeline { display: flex; flex-direction: column; gap: 2.5rem; position: relative; padding: 1rem 0; }
    .timeline::before {
      content: '';
      position: absolute;
      left: 50%; top: 0; bottom: 0;
      width: 1px;
      background: linear-gradient(to bottom, transparent, rgba(200,169,110,0.3), transparent);
      transform: translateX(-50%);
    }
    .timeline-item {
      display: grid;
      grid-template-columns: 1fr auto 1fr;
      gap: 1.5rem;
      align-items: center;
    }
    .timeline-item .timeline-card { grid-column: 1; text-align: right; }
    .timeline-item.right .timeline-card { grid-column: 3; grid-row: 1; text-align: left; }
    .timeline-item.right .timeline-dot { grid-column: 2; }
    .timeline-dot {
      width: 14px; height: 14px;
      border-radius: 50%;
      background: var(--gold);
      grid-column: 2;
      box-shadow: 0 0 12px rgba(200,169,110,0.5);
      flex-shrink: 0;
    }
    .timeline-card {
      background: var(--noir-card);
      border: 1px solid rgba(200,169,110,0.12);
      border-radius: 4px;
      padding: 1.2rem 1.5rem;
    }
    .tl-year { font-size: 0.65rem; letter-spacing: 0.2em; color: var(--gold); text-transform: uppercase; font-weight: 600; }
    .timeline-card h4 { font-family: 'Playfair Display', serif; font-size: 1rem; color: var(--cream); margin: 0.3rem 0; }
    .timeline-card p { font-size: 0.78rem; color: var(--cream-dim); line-height: 1.5; }

    /* Team */
    .team-section { padding: 6rem 2rem; }
    .team-inner { max-width: 1200px; margin: 0 auto; }
    .team-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 1.5rem;
    }
    .team-card {
      background: var(--noir-card);
      border: 1px solid rgba(200,169,110,0.1);
      border-radius: 4px;
      padding: 2.5rem 2rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      transition: border-color 0.3s, transform 0.3s;
    }
    .team-card:hover { border-color: rgba(200,169,110,0.35); transform: translateY(-4px); }
    .member-avatar { font-size: 3.5rem; margin-bottom: 0.5rem; }
    .team-card h4 { font-family: 'Playfair Display', serif; font-size: 1.3rem; color: var(--cream); }
    .member-role { font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); }
    .team-card p { font-size: 0.8rem; color: var(--cream-dim); line-height: 1.6; margin-top: 0.5rem; }

    /* Values */
    .values-section { padding: 5rem 2rem 6rem; background: var(--noir-soft); border-top: 1px solid rgba(200,169,110,0.08); }
    .values-inner { max-width: 1200px; margin: 0 auto; }
    .values-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.5rem; }
    .value-card {
      padding: 2rem;
      border: 1px solid rgba(200,169,110,0.1);
      border-radius: 4px;
      display: flex;
      flex-direction: column;
      gap: 0.8rem;
      transition: border-color 0.3s;
    }
    .value-card:hover { border-color: rgba(200,169,110,0.3); }
    .value-icon { font-size: 2rem; }
    .value-card h4 { font-family: 'Playfair Display', serif; font-size: 1.15rem; color: var(--cream); }
    .value-card p { font-size: 0.8rem; color: var(--cream-dim); line-height: 1.6; }

    /* About CTA */
    .about-cta {
      padding: 6rem 2rem;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
      background: radial-gradient(ellipse 80% 100% at 50% 50%, #2C1810 0%, #0A0A0A 70%);
      border-top: 1px solid rgba(200,169,110,0.1);
    }
    .about-cta h2 { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 4vw, 3rem); line-height: 1.15; }
    .about-cta h2 em { color: var(--gold); font-style: italic; }
    .cta-gold {
      background: var(--gold) !important;
      color: var(--noir) !important;
      font-weight: 600 !important;
      font-size: 0.8rem !important;
      letter-spacing: 0.12em !important;
      height: 48px !important;
      border-radius: 2px !important;
    }

    @media (max-width: 768px) {
      .story-inner { grid-template-columns: 1fr; gap: 3rem; }
      .story-visual { order: -1; }
      .timeline::before { left: 20px; }
      .timeline-item { grid-template-columns: auto 1fr; }
      .timeline-item .timeline-card { grid-column: 2; text-align: left; }
      .timeline-item.right .timeline-card { grid-column: 2; }
      .timeline-dot { grid-column: 1 !important; }
    }
  `]
})
export class AboutComponent {
  timeline = [
    { year: '2018', title: 'A Primeira Receita', desc: 'Após meses de testes, o Noir Classic nasce numa cozinha improvisada no Recife.' },
    { year: '2019', title: 'Primeiro Ponto Fixo', desc: 'Abrimos nossa primeira loja em Boa Viagem. Fila na porta desde o primeiro dia.' },
    { year: '2021', title: 'Melhor Burger de PE', desc: 'Premiados como o melhor hambúrguer artesanal do estado pelo Guia Gastronômico Nordestino.' },
    { year: '2023', title: 'Expansão do Cardápio', desc: 'Introduzimos a linha premium com Wagyu A5 e os exclusivos de trufas negras.' },
    { year: '2025', title: 'Pedidos Online', desc: 'Lançamos nosso sistema próprio de pedidos digitais com rastreamento em tempo real.' },
  ];

  team = [
    { emoji: '👨‍🍳', name: 'Rafael Moura', role: 'Head Chef & Co-Fundador', bio: 'Formado pela Le Cordon Bleu, Rafael trouxe a técnica francesa para o universo do burger artesanal.' },
    { emoji: '👩‍💼', name: 'Ana Souza', role: 'Diretora de Operações & Co-Fundadora', bio: 'Ex-consultora gastronômica, Ana transforma a visão do Noir em experiência real para cada cliente.' },
    { emoji: '👨‍🔬', name: 'Carlos Lima', role: 'Chefe de Pesquisa & Desenvolvimento', bio: 'O alquimista da casa. Carlos é responsável pela criação de novas receitas e molhos exclusivos.' },
    { emoji: '🧑‍🍳', name: 'Beatriz Santos', role: 'Padeira Artesanal', bio: 'Produz diariamente os pães brioche que são a base de toda a experiência Noir.' },
  ];

  values = [
    { icon: '🎯', title: 'Obsessão pela Qualidade', desc: 'Não abrimos mão de ingredientes de primeira. Cada fornecedor é curadoria nossa.' },
    { icon: '🌿', title: 'Compromisso Local', desc: 'Priorizamos produtores pernambucanos e nordestinos em toda nossa cadeia.' },
    { icon: '🔬', title: 'Inovação Constante', desc: 'Nosso cardápio evolui a cada temporada com novas receitas e técnicas.' },
    { icon: '🤝', title: 'Honestidade Radical', desc: 'Sabemos o que vai em cada ingrediente e você também saberá.' },
  ];
}
