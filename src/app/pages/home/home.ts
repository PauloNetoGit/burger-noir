import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { HeroComponent } from '../../components/hero/hero';
import { BurgerCardComponent, Burger } from '../../components/burger-card/burger-card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule, HeroComponent, BurgerCardComponent, CommonModule],
  template: `
    <app-hero></app-hero>

    <!-- Manifesto -->
    <section class="manifesto">
      <div class="manifesto-inner">
        <div class="manifesto-line"></div>
        <blockquote>
          "Um burger não é apenas comida — é uma declaração de intenção.<br>
          <em>Fazemos cada um como se fosse o único.</em>"
        </blockquote>
        <div class="manifesto-line"></div>
      </div>
    </section>

    <!-- Featured burgers -->
    <section class="featured-section">
      <div class="section-inner">
        <div class="section-header">
          <span class="eyebrow">Seleção da Casa</span>
          <h2>Os mais amados<br><em>do cardápio</em></h2>
          <p>Passe o mouse sobre cada card para revelar os ingredientes</p>
        </div>

        <div class="burgers-grid">
          <app-burger-card *ngFor="let b of featured" [burger]="b"></app-burger-card>
        </div>

        <div class="see-more">
          <a routerLink="/menu" mat-stroked-button class="see-more-btn">
            Ver cardápio completo
            <mat-icon>arrow_forward</mat-icon>
          </a>
        </div>
      </div>
    </section>

    <!-- Experience section -->
    <section class="experience">
      <div class="exp-inner">
        <div class="exp-content">
          <span class="eyebrow">A Experiência Noir</span>
          <h2>Mais do que um<br><em>burger, uma memória</em></h2>
          <p>Do pão brioche artesanal ao molho exclusivo da casa, cada detalhe é deliberado. Nossos cozinheiros são artesãos que tratam cada pedido com a seriedade de uma obra.</p>

          <div class="exp-pillars">
            <div class="pillar" *ngFor="let p of pillars">
              <span class="pillar-icon">{{ p.icon }}</span>
              <div>
                <h4>{{ p.title }}</h4>
                <p>{{ p.desc }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="exp-visual">
          <div class="exp-card">
            <div class="exp-emoji">👨‍🍳</div>
            <div class="exp-stat-grid">
              <div class="exp-stat"><span class="big">12min</span><span>Tempo médio</span></div>
              <div class="exp-stat"><span class="big">100%</span><span>Ingredientes frescos</span></div>
              <div class="exp-stat"><span class="big">Artesanal</span><span>Pão brioche diário</span></div>
              <div class="exp-stat"><span class="big">Noir</span><span>Molho exclusivo</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="cta-banner">
      <div class="cta-inner">
        <span class="eyebrow">Pronto para pedir?</span>
        <h2>Faça seu pedido<br><em>agora mesmo</em></h2>
        <div class="cta-actions">
          <a routerLink="/menu" mat-flat-button class="cta-gold">Ver Cardápio Completo</a>
          <a href="https://wa.me/5581987654321" mat-button class="cta-whats">
            <mat-icon>chat</mat-icon>
            Pedir pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Manifesto */
    .manifesto {
      padding: 5rem 2rem;
      background: var(--noir-soft);
      border-top: 1px solid rgba(200,169,110,0.08);
      border-bottom: 1px solid rgba(200,169,110,0.08);
    }
    .manifesto-inner {
      max-width: 900px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      gap: 2.5rem;
    }
    .manifesto-line { flex: 1; height: 1px; background: linear-gradient(to right, transparent, rgba(200,169,110,0.4), transparent); }
    blockquote {
      font-family: 'Playfair Display', serif;
      font-size: clamp(1.1rem, 2.5vw, 1.45rem);
      color: var(--cream-dim);
      text-align: center;
      line-height: 1.6;
      font-style: normal;
      flex-shrink: 0;
      max-width: 580px;
    }
    blockquote em { color: var(--gold); font-style: italic; }

    /* Featured */
    .featured-section { padding: 6rem 2rem; }
    .section-inner { max-width: 1200px; margin: 0 auto; }
    .section-header { text-align: center; margin-bottom: 3.5rem; display: flex; flex-direction: column; gap: 0.8rem; }
    .section-header h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2rem, 4vw, 3rem);
      line-height: 1.15;
    }
    .section-header h2 em { color: var(--gold); font-style: italic; }
    .section-header p { font-size: 0.82rem; color: var(--cream-dim); }
    .burgers-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .see-more {
      display: flex;
      justify-content: center;
      margin-top: 3rem;
    }
    .see-more-btn {
      color: var(--gold) !important;
      border-color: rgba(200,169,110,0.4) !important;
      font-size: 0.78rem !important;
      letter-spacing: 0.1em !important;
      height: 44px !important;
      border-radius: 2px !important;
      display: flex !important;
      align-items: center !important;
      gap: 6px;
    }
    .see-more-btn mat-icon { font-size: 16px !important; width: 16px !important; height: 16px !important; }

    /* Experience */
    .experience {
      padding: 6rem 2rem;
      background: var(--noir-soft);
      border-top: 1px solid rgba(200,169,110,0.08);
    }
    .exp-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 5rem;
      align-items: center;
    }
    .exp-content { display: flex; flex-direction: column; gap: 1.5rem; }
    .exp-content h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2rem, 3.5vw, 2.8rem);
      line-height: 1.15;
    }
    .exp-content h2 em { color: var(--gold); font-style: italic; }
    .exp-content > p { font-size: 0.9rem; color: var(--cream-dim); line-height: 1.8; }
    .exp-pillars { display: flex; flex-direction: column; gap: 1.2rem; margin-top: 0.5rem; }
    .pillar { display: flex; align-items: flex-start; gap: 1rem; }
    .pillar-icon { font-size: 1.5rem; flex-shrink: 0; margin-top: 2px; }
    .pillar h4 { font-size: 0.88rem; font-weight: 600; color: var(--cream); margin-bottom: 3px; font-family: 'Inter', sans-serif; }
    .pillar p { font-size: 0.78rem; color: var(--cream-dim); line-height: 1.6; }
    .exp-visual {}
    .exp-card {
      background: var(--noir-card);
      border: 1px solid rgba(200,169,110,0.15);
      border-radius: 4px;
      padding: 2.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2rem;
    }
    .exp-emoji { font-size: 5rem; filter: drop-shadow(0 0 30px rgba(200,169,110,0.2)); }
    .exp-stat-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1.5rem;
      width: 100%;
    }
    .exp-stat { display: flex; flex-direction: column; gap: 3px; text-align: center; }
    .exp-stat .big {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem;
      font-weight: 700;
      color: var(--gold);
    }
    .exp-stat span:last-child { font-size: 0.68rem; color: var(--cream-dim); letter-spacing: 0.05em; }

    /* CTA Banner */
    .cta-banner {
      padding: 6rem 2rem;
      background: radial-gradient(ellipse 80% 100% at 50% 50%, #2C1810 0%, #0A0A0A 70%);
      text-align: center;
      border-top: 1px solid rgba(200,169,110,0.1);
    }
    .cta-inner { max-width: 700px; margin: 0 auto; display: flex; flex-direction: column; gap: 1.5rem; align-items: center; }
    .cta-inner h2 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2rem, 4vw, 3rem);
      line-height: 1.15;
    }
    .cta-inner h2 em { color: var(--gold); font-style: italic; }
    .cta-actions { display: flex; gap: 1.2rem; flex-wrap: wrap; justify-content: center; margin-top: 0.5rem; }
    .cta-gold {
      background: var(--gold) !important;
      color: var(--noir) !important;
      font-weight: 600 !important;
      font-size: 0.8rem !important;
      letter-spacing: 0.1em !important;
      height: 48px !important;
      border-radius: 2px !important;
    }
    .cta-whats {
      color: var(--cream-dim) !important;
      font-size: 0.8rem !important;
      letter-spacing: 0.06em !important;
      display: flex !important;
      align-items: center !important;
      gap: 6px;
    }
    .cta-whats mat-icon { font-size: 18px !important; width: 18px !important; height: 18px !important; }

    @media (max-width: 900px) {
      .exp-inner { grid-template-columns: 1fr; gap: 3rem; }
      .manifesto-inner { flex-direction: column; gap: 1.5rem; }
      .manifesto-line { width: 80%; height: 1px; }
    }
  `]
})
export class HomeComponent {
  featured: Burger[] = [
    {
      id: 1,
      name: 'The Noir Classic',
      tagline: 'O original que deu origem a tudo',
      description: 'O burger que nos define. Smash duplo, cheddar americano derretido e nosso molho noir secreto.',
      price: 42,
      emoji: '🍔',
      tags: ['Clássico', 'Smash'],
      badge: 'Mais Pedido',
      ingredients: ['Blend 80/20', 'Cheddar Americano', 'Molho Noir', 'Alface Iceberg', 'Tomate', 'Cebola Caramelizada', 'Pão Brioche']
    },
    {
      id: 2,
      name: 'Trufado Supremo',
      tagline: 'Para os que exigem o extraordinário',
      description: 'Wagyu A5 com queijo brie, cogumelos salteados no vinho e azeite de trufas negras.',
      price: 78,
      emoji: '🥩',
      tags: ['Premium', 'Wagyu', 'Trufado'],
      badge: 'Chef\'s Pick',
      ingredients: ['Wagyu A5', 'Queijo Brie', 'Cogumelos Paris', 'Azeite de Trufas', 'Rúcula', 'Flor de Sal', 'Pão Brioche Escuro']
    },
    {
      id: 3,
      name: 'Fusion Nordestino',
      tagline: 'Raízes nordestinas em cada mordida',
      description: 'Carne de sol desfiada, queijo coalho grelhado, vinagrete de jerimum e farofa crocante.',
      price: 52,
      emoji: '🌶️',
      tags: ['Regional', 'Exclusivo'],
      ingredients: ['Carne de Sol', 'Queijo Coalho', 'Vinagrete de Jerimum', 'Farofa Nordestina', 'Pimenta de Cheiro', 'Pão de Mandioca']
    }
  ];

  pillars = [
    { icon: '🌱', title: 'Ingredientes Frescos', desc: 'Fornecedores locais selecionados, entregues diariamente.' },
    { icon: '🔥', title: 'Técnica Smash', desc: 'Selamos cada blend na chapa para criar a casca perfeita.' },
    { icon: '🍞', title: 'Pão Artesanal', desc: 'Brioche produzido na nossa padaria interna todo dia.' },
  ];
}
