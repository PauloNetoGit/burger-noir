import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';

export interface Burger {
  id: number;
  name: string;
  tagline: string;
  description: string;
  price: number;
  emoji: string;
  tags: string[];
  ingredients: string[];
  badge?: string;
}

@Component({
  selector: 'app-burger-card',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatChipsModule, MatIconModule, MatBadgeModule],
  template: `
    <div class="card" [class.featured]="burger.badge">
      <div class="card-badge" *ngIf="burger.badge">{{ burger.badge }}</div>

      <div class="card-visual">
        <div class="card-emoji">{{ burger.emoji }}</div>
        <div class="ingredients-reveal">
          <span class="ing-title">Ingredientes</span>
          <ul>
            <li *ngFor="let ing of burger.ingredients">{{ ing }}</li>
          </ul>
        </div>
      </div>

      <div class="card-body">
        <div class="card-tags">
          <mat-chip-set>
            <mat-chip *ngFor="let tag of burger.tags" class="tag-chip">{{ tag }}</mat-chip>
          </mat-chip-set>
        </div>

        <h3 class="card-name">{{ burger.name }}</h3>
        <p class="card-tagline">{{ burger.tagline }}</p>
        <p class="card-desc">{{ burger.description }}</p>

        <div class="card-footer">
          <div class="price">
            <span class="price-label">A partir de</span>
            <span class="price-value">R$ {{ burger.price | number:'1.0-0' }}</span>
          </div>
          <button mat-flat-button class="add-btn">
            <mat-icon>add</mat-icon>
            Pedir
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .card {
      background: var(--noir-card);
      border: 1px solid rgba(200,169,110,0.1);
      border-radius: 4px;
      overflow: hidden;
      transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
      position: relative;
      cursor: default;
    }
    .card:hover {
      transform: translateY(-6px);
      border-color: rgba(200,169,110,0.35);
      box-shadow: 0 20px 60px rgba(200,169,110,0.08);
    }
    .card:hover .card-emoji { transform: scale(1.1) rotate(-5deg); }
    .card:hover .ingredients-reveal { opacity: 1; transform: translateY(0); }
    .card.featured {
      border-color: rgba(200,169,110,0.4);
      background: linear-gradient(160deg, #1e1a14 0%, #1A1714 100%);
    }
    .card-badge {
      position: absolute;
      top: 14px; right: 14px;
      background: var(--gold);
      color: var(--noir);
      font-size: 0.62rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      padding: 3px 10px;
      border-radius: 2px;
      z-index: 2;
    }
    .card-visual {
      position: relative;
      height: 180px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: radial-gradient(ellipse at center, rgba(44,24,16,0.8) 0%, transparent 70%);
      overflow: hidden;
    }
    .card-emoji {
      font-size: 6rem;
      line-height: 1;
      transition: transform 0.4s ease;
      filter: drop-shadow(0 4px 20px rgba(200,169,110,0.2));
    }
    .ingredients-reveal {
      position: absolute;
      inset: 0;
      background: rgba(10,10,10,0.92);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      opacity: 0;
      transform: translateY(10px);
      transition: opacity 0.35s ease, transform 0.35s ease;
      padding: 1rem;
    }
    .ing-title {
      font-size: 0.65rem;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--gold);
      font-weight: 600;
    }
    .ingredients-reveal ul {
      list-style: none;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .ingredients-reveal li {
      font-size: 0.8rem;
      color: var(--cream-dim);
    }
    .card-body { padding: 1.4rem 1.4rem 1.6rem; display: flex; flex-direction: column; gap: 0.6rem; }
    .card-tags { margin-bottom: 0.2rem; }
    .tag-chip {
      background: rgba(200,169,110,0.1) !important;
      color: var(--gold-dim) !important;
      font-size: 0.65rem !important;
      height: 22px !important;
    }
    .card-name {
      font-family: 'Playfair Display', serif;
      font-size: 1.4rem;
      font-weight: 700;
      color: var(--cream);
      line-height: 1.2;
    }
    .card-tagline {
      font-size: 0.78rem;
      color: var(--gold);
      font-style: italic;
      font-family: 'Playfair Display', serif;
    }
    .card-desc {
      font-size: 0.82rem;
      color: var(--cream-dim);
      line-height: 1.7;
    }
    .card-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 0.8rem;
      padding-top: 1rem;
      border-top: 1px solid rgba(200,169,110,0.1);
    }
    .price { display: flex; flex-direction: column; gap: 1px; }
    .price-label { font-size: 0.6rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--cream-dim); }
    .price-value {
      font-family: 'Playfair Display', serif;
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--gold);
      line-height: 1;
    }
    .add-btn {
      background: transparent !important;
      color: var(--gold) !important;
      border: 1px solid rgba(200,169,110,0.4) !important;
      font-size: 0.72rem !important;
      letter-spacing: 0.08em !important;
      height: 38px !important;
      border-radius: 2px !important;
      transition: background 0.2s, color 0.2s !important;
    }
    .add-btn:hover {
      background: var(--gold) !important;
      color: var(--noir) !important;
    }
    .add-btn mat-icon { font-size: 16px !important; width: 16px !important; height: 16px !important; margin-right: 4px; }
  `]
})
export class BurgerCardComponent {
  @Input() burger!: Burger;
}
