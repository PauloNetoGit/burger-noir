import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatButtonModule, MatIconModule, MatToolbarModule, CommonModule],
  template: `
    <nav class="navbar" [class.scrolled]="scrolled()">
      <div class="nav-inner">
        <a routerLink="/" class="logo">
          <span class="logo-mark">B</span>
          <span class="logo-text">NOIR<em>Burger</em></span>
        </a>

        <ul class="nav-links">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Início</a></li>
          <li><a routerLink="/menu" routerLinkActive="active">Cardápio</a></li>
          <li><a routerLink="/sobre" routerLinkActive="active">Nossa História</a></li>
        </ul>

        <a routerLink="/menu" mat-flat-button class="reserve-btn">
          Fazer Pedido
        </a>

        <button mat-icon-button class="mobile-menu-btn" (click)="toggleMobile()">
          <mat-icon>{{ mobileOpen() ? 'close' : 'menu' }}</mat-icon>
        </button>
      </div>

      <div class="mobile-nav" [class.open]="mobileOpen()">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}" (click)="toggleMobile()">Início</a>
        <a routerLink="/menu" routerLinkActive="active" (click)="toggleMobile()">Cardápio</a>
        <a routerLink="/sobre" routerLinkActive="active" (click)="toggleMobile()">Nossa História</a>
        <a routerLink="/menu" mat-flat-button class="reserve-btn-mobile" (click)="toggleMobile()">Fazer Pedido</a>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 1000;
      transition: background 0.4s ease, backdrop-filter 0.4s ease;
      padding: 0 2rem;
    }
    .navbar.scrolled {
      background: rgba(10,10,10,0.95);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(200,169,110,0.15);
    }
    .nav-inner {
      max-width: 1200px;
      margin: 0 auto;
      height: 72px;
      display: flex;
      align-items: center;
      gap: 2rem;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      flex-shrink: 0;
    }
    .logo-mark {
      width: 36px; height: 36px;
      background: var(--gold);
      color: var(--noir);
      border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-family: 'Playfair Display', serif;
      font-weight: 700;
      font-size: 1.2rem;
    }
    .logo-text {
      font-family: 'Inter', sans-serif;
      font-size: 0.85rem;
      font-weight: 600;
      letter-spacing: 0.15em;
      color: var(--cream);
      line-height: 1;
    }
    .logo-text em {
      display: block;
      font-style: italic;
      font-family: 'Playfair Display', serif;
      font-weight: 400;
      font-size: 0.7rem;
      letter-spacing: 0.05em;
      color: var(--gold);
    }
    .nav-links {
      list-style: none;
      display: flex;
      gap: 2.5rem;
      margin-left: auto;
    }
    .nav-links a {
      text-decoration: none;
      font-size: 0.78rem;
      font-weight: 500;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: var(--cream-dim);
      transition: color 0.2s;
      position: relative;
      padding-bottom: 4px;
    }
    .nav-links a::after {
      content: '';
      position: absolute;
      bottom: 0; left: 0;
      width: 0; height: 1px;
      background: var(--gold);
      transition: width 0.3s ease;
    }
    .nav-links a:hover, .nav-links a.active {
      color: var(--gold);
    }
    .nav-links a:hover::after, .nav-links a.active::after { width: 100%; }
    .reserve-btn {
      margin-left: 1rem;
      background: var(--gold) !important;
      color: var(--noir) !important;
      font-size: 0.72rem !important;
      font-weight: 600 !important;
      letter-spacing: 0.1em !important;
      padding: 0 1.4rem !important;
      height: 38px !important;
      border-radius: 2px !important;
    }
    .mobile-menu-btn { display: none; color: var(--cream) !important; margin-left: auto; }
    .mobile-nav {
      display: none;
      flex-direction: column;
      gap: 1rem;
      padding: 1rem 0 1.5rem;
      border-top: 1px solid rgba(200,169,110,0.15);
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.3s ease, padding 0.3s;
    }
    .mobile-nav.open { max-height: 300px; }
    .mobile-nav a {
      text-decoration: none;
      font-size: 0.9rem;
      letter-spacing: 0.1em;
      color: var(--cream-dim);
      padding: 0.3rem 0;
      text-transform: uppercase;
    }
    .mobile-nav a.active { color: var(--gold); }
    .reserve-btn-mobile {
      background: var(--gold) !important;
      color: var(--noir) !important;
      font-weight: 600 !important;
      border-radius: 2px !important;
      width: fit-content;
      padding: 0.5rem 1.5rem !important;
    }
    @media (max-width: 768px) {
      .nav-links, .reserve-btn { display: none; }
      .mobile-menu-btn { display: flex !important; }
      .mobile-nav { display: flex; }
      .mobile-nav.open { background: var(--noir); margin: -1px; }
    }
  `]
})
export class NavbarComponent {
  scrolled = signal(false);
  mobileOpen = signal(false);

  @HostListener('window:scroll')
  onScroll() { this.scrolled.set(window.scrollY > 40); }

  toggleMobile() { this.mobileOpen.update(v => !v); }
}
