import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink, MatButtonModule, MatIconModule],
  template: `
    <section class="hero">
      <div class="hero-bg">
        <div class="hero-gradient"></div>
        <div class="burger-visual">
          <div class="burger-emoji">🍔</div>
          <div class="glow-ring"></div>
          <div class="glow-ring ring2"></div>
        </div>
      </div>

      <div class="hero-content">
        <span class="eyebrow">Est. 2018 · Recife, PE</span>

        <h1 class="hero-title">
          A arte do<br>
          <em>burger perfeito</em>
        </h1>

        <p class="hero-sub">
          Cada mordida é uma experiência cuidadosamente construída —<br>
          ingredientes selecionados, técnica impecável, resultado memorável.
        </p>

        <div class="hero-ctas">
          <a routerLink="/menu" mat-flat-button class="cta-primary">
            Ver Cardápio
          </a>
          <a routerLink="/sobre" mat-button class="cta-ghost">
            Nossa História
            <mat-icon>arrow_forward</mat-icon>
          </a>
        </div>

        <div class="hero-stats">
          <div class="stat">
            <span class="stat-num">47</span>
            <span class="stat-label">Receitas</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-num">6+</span>
            <span class="stat-label">Anos de história</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-num">98%</span>
            <span class="stat-label">Satisfação</span>
          </div>
        </div>
      </div>

      <div class="scroll-hint">
        <div class="scroll-line"></div>
        <span>scroll</span>
      </div>
    </section>
  `,
  styles: [`
    .hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      position: relative;
      overflow: hidden;
      padding-top: 72px;
    }
    .hero-bg {
      position: absolute;
      inset: 0;
      background: radial-gradient(ellipse 80% 80% at 70% 50%, #2C1810 0%, #141414 40%, #0A0A0A 100%);
    }
    .hero-gradient {
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(10,10,10,0.9) 0%, transparent 60%);
    }
    .burger-visual {
      position: absolute;
      right: 5%;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .burger-emoji {
      font-size: clamp(180px, 22vw, 340px);
      line-height: 1;
      filter: drop-shadow(0 0 60px rgba(200,169,110,0.3));
      animation: float 4s ease-in-out infinite;
      position: relative;
      z-index: 1;
    }
    .glow-ring {
      position: absolute;
      width: 420px; height: 420px;
      border: 1px solid rgba(200,169,110,0.12);
      border-radius: 50%;
      animation: pulse 3s ease-in-out infinite;
    }
    .ring2 {
      width: 560px; height: 560px;
      animation-delay: 1s;
      border-color: rgba(200,169,110,0.06);
    }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-18px); }
    }
    @keyframes pulse {
      0%, 100% { opacity: 0.4; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.03); }
    }
    .hero-content {
      position: relative;
      z-index: 2;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      flex-direction: column;
      gap: 1.8rem;
      width: 100%;
    }
    .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(3rem, 7vw, 5.5rem);
      line-height: 1.08;
      color: var(--cream);
      font-weight: 700;
    }
    .hero-title em {
      font-style: italic;
      color: var(--gold);
    }
    .hero-sub {
      font-size: 1rem;
      line-height: 1.8;
      color: var(--cream-dim);
      max-width: 500px;
      font-weight: 300;
    }
    .hero-ctas {
      display: flex;
      align-items: center;
      gap: 1.5rem;
      flex-wrap: wrap;
    }
    .cta-primary {
      background: var(--gold) !important;
      color: var(--noir) !important;
      font-weight: 600 !important;
      font-size: 0.8rem !important;
      letter-spacing: 0.12em !important;
      padding: 0 2rem !important;
      height: 48px !important;
      border-radius: 2px !important;
      text-transform: uppercase;
    }
    .cta-ghost {
      color: var(--cream-dim) !important;
      font-size: 0.78rem !important;
      letter-spacing: 0.1em !important;
      display: flex !important;
      align-items: center !important;
      gap: 6px;
      text-transform: uppercase;
      transition: color 0.2s;
    }
    .cta-ghost:hover { color: var(--gold) !important; }
    .cta-ghost mat-icon { font-size: 16px !important; width: 16px !important; height: 16px !important; }
    .hero-stats {
      display: flex;
      align-items: center;
      gap: 2rem;
      margin-top: 1rem;
      padding-top: 2rem;
      border-top: 1px solid rgba(200,169,110,0.15);
      width: fit-content;
    }
    .stat { display: flex; flex-direction: column; gap: 2px; }
    .stat-num {
      font-family: 'Playfair Display', serif;
      font-size: 2rem;
      font-weight: 700;
      color: var(--gold);
      line-height: 1;
    }
    .stat-label {
      font-size: 0.68rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--cream-dim);
    }
    .stat-divider {
      width: 1px; height: 40px;
      background: rgba(200,169,110,0.2);
    }
    .scroll-hint {
      position: absolute;
      bottom: 2.5rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
      z-index: 2;
    }
    .scroll-line {
      width: 1px; height: 40px;
      background: linear-gradient(to bottom, var(--gold), transparent);
      animation: scrollAnim 2s ease-in-out infinite;
    }
    .scroll-hint span {
      font-size: 0.6rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--gold-dim);
    }
    @keyframes scrollAnim {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 1; }
    }
    @media (max-width: 768px) {
      .burger-visual { opacity: 0.25; right: -5%; }
      .hero-content { align-items: flex-start; }
      .hero-stats { gap: 1.2rem; }
    }
  `]
})
export class HeroComponent {}
