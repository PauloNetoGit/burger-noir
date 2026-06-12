import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, MatIconModule, MatButtonModule],
  template: `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <div class="logo">
            <span class="logo-mark">B</span>
            <span class="logo-text">NOIR<em>Burger</em></span>
          </div>
          <p class="brand-desc">
            A arte de construir o burger perfeito,<br>
            desde 2018 no coração do Recife.
          </p>
          <div class="socials">
            <a href="#" mat-icon-button class="social-btn" aria-label="Instagram">
              <mat-icon>photo_camera</mat-icon>
            </a>
            <a href="#" mat-icon-button class="social-btn" aria-label="Facebook">
              <mat-icon>facebook</mat-icon>
            </a>
            <a href="#" mat-icon-button class="social-btn" aria-label="WhatsApp">
              <mat-icon>chat</mat-icon>
            </a>
          </div>
        </div>

        <div class="footer-col">
          <h4>Navegação</h4>
          <nav>
            <a routerLink="/">Início</a>
            <a routerLink="/menu">Cardápio</a>
            <a routerLink="/sobre">Nossa História</a>
          </nav>
        </div>

        <div class="footer-col">
          <h4>Horários</h4>
          <div class="hours">
            <div class="hour-row"><span>Seg – Sex</span><span>11h – 23h</span></div>
            <div class="hour-row"><span>Sábado</span><span>11h – 00h</span></div>
            <div class="hour-row"><span>Domingo</span><span>12h – 22h</span></div>
          </div>
        </div>

        <div class="footer-col">
          <h4>Contato</h4>
          <div class="contacts">
            <div class="contact-row">
              <mat-icon class="contact-icon">location_on</mat-icon>
              <span>Boa Viagem, Recife — PE</span>
            </div>
            <div class="contact-row">
              <mat-icon class="contact-icon">phone</mat-icon>
              <span>(81) 9 9999-9999</span>
            </div>
            <div class="contact-row">
              <mat-icon class="contact-icon">mail</mat-icon>
              <span>contato&#64;noirburguer.com.br</span>
            </div>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© 2026 Noir Burger. Todos os direitos reservados.</span>
        <span class="divider">·</span>
        <span>Desenvolvido com paixão em Recife</span>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #080808;
      border-top: 1px solid rgba(200,169,110,0.12);
      padding: 4rem 2rem 2rem;
    }
    .footer-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.5fr 1fr 1fr 1fr;
      gap: 3rem;
    }
    .footer-brand { display: flex; flex-direction: column; gap: 1.2rem; }
    .logo { display: flex; align-items: center; gap: 10px; }
    .logo-mark {
      width: 34px; height: 34px;
      background: var(--gold);
      color: var(--noir);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif;
      font-weight: 700; font-size: 1.1rem;
    }
    .logo-text {
      font-family: 'Inter', sans-serif;
      font-size: 0.8rem; font-weight: 600;
      letter-spacing: 0.15em; color: var(--cream); line-height: 1;
    }
    .logo-text em {
      display: block; font-style: italic;
      font-family: 'Playfair Display', serif; font-weight: 400;
      font-size: 0.68rem; letter-spacing: 0.05em; color: var(--gold);
    }
    .brand-desc { font-size: 0.82rem; color: var(--cream-dim); line-height: 1.7; }
    .socials { display: flex; gap: 0.5rem; }
    .social-btn { color: var(--cream-dim) !important; transition: color 0.2s !important; }
    .social-btn:hover { color: var(--gold) !important; }
    h4 {
      font-size: 0.65rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--gold);
      margin-bottom: 1.2rem;
    }
    .footer-col nav { display: flex; flex-direction: column; gap: 0.7rem; }
    .footer-col nav a {
      text-decoration: none;
      font-size: 0.82rem;
      color: var(--cream-dim);
      transition: color 0.2s;
    }
    .footer-col nav a:hover { color: var(--gold); }
    .hours { display: flex; flex-direction: column; gap: 0.5rem; }
    .hour-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      color: var(--cream-dim);
      gap: 1rem;
    }
    .contacts { display: flex; flex-direction: column; gap: 0.7rem; }
    .contact-row {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      font-size: 0.8rem;
      color: var(--cream-dim);
    }
    .contact-icon { font-size: 14px !important; width: 14px !important; height: 14px !important; color: var(--gold); margin-top: 2px; }
    .footer-bottom {
      max-width: 1200px;
      margin: 3rem auto 0;
      padding-top: 1.5rem;
      border-top: 1px solid rgba(200,169,110,0.08);
      display: flex;
      align-items: center;
      gap: 0.8rem;
      font-size: 0.72rem;
      color: rgba(200,192,176,0.4);
    }
    .divider { color: var(--gold-dim); }
    @media (max-width: 900px) {
      .footer-inner { grid-template-columns: 1fr 1fr; }
    }
    @media (max-width: 560px) {
      .footer-inner { grid-template-columns: 1fr; }
      .footer-bottom { flex-direction: column; gap: 0.3rem; }
    }
  `]
})
export class FooterComponent {}
