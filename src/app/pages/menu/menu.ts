import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatIconModule } from '@angular/material/icon';
import { BurgerCardComponent, Burger } from '../../components/burger-card/burger-card';

type Category = 'todos' | 'classicos' | 'premium' | 'vegano' | 'bebidas';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatTabsModule, MatIconModule, BurgerCardComponent],
  template: `
    <div class="menu-page">
      <div class="menu-hero">
        <div class="menu-hero-content">
          <span class="eyebrow">Cardápio Completo</span>
          <h1>Nossa<br><em>Seleção</em></h1>
          <p>Burgers artesanais criados com obsessão por qualidade.</p>
        </div>
        <div class="menu-hero-deco">🍔🥩🌶️🧀</div>
      </div>

      <div class="menu-content">
        <div class="filter-bar">
          <button *ngFor="let cat of categories"
            mat-flat-button
            class="filter-btn"
            [class.active]="activeCategory() === cat.key"
            (click)="setCategory(cat.key)">
            {{ cat.label }}
          </button>
        </div>

        <div class="items-grid" *ngIf="activeCategory() !== 'bebidas'">
          <app-burger-card
            *ngFor="let b of filteredBurgers()"
            [burger]="b">
          </app-burger-card>
        </div>

        <div class="drinks-grid" *ngIf="activeCategory() === 'bebidas'">
          <div class="drink-card" *ngFor="let d of drinks">
            <div class="drink-emoji">{{ d.emoji }}</div>
            <h4>{{ d.name }}</h4>
            <p>{{ d.desc }}</p>
            <span class="drink-price">R$ {{ d.price }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .menu-page { padding-top: 72px; min-height: 100vh; }
    .menu-hero {
      padding: 5rem 2rem 4rem;
      background: radial-gradient(ellipse 100% 100% at 80% 50%, #2C1810 0%, #141414 50%, #0A0A0A 100%);
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 100%;
      border-bottom: 1px solid rgba(200,169,110,0.1);
    }
    .menu-hero-content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      flex: 1;
      padding: 0 1rem;
    }
    .menu-hero-content h1 {
      font-family: 'Playfair Display', serif;
      font-size: clamp(3rem, 6vw, 5rem);
      line-height: 1.1;
    }
    .menu-hero-content h1 em { color: var(--gold); font-style: italic; }
    .menu-hero-content p { font-size: 0.95rem; color: var(--cream-dim); }
    .menu-hero-deco {
      font-size: 4rem;
      opacity: 0.15;
      padding-right: 2rem;
      letter-spacing: 0.5rem;
    }
    .menu-content { max-width: 1200px; margin: 0 auto; padding: 3rem 2rem 5rem; }
    .filter-bar {
      display: flex;
      gap: 0.6rem;
      margin-bottom: 3rem;
      flex-wrap: wrap;
    }
    .filter-btn {
      background: transparent !important;
      color: var(--cream-dim) !important;
      border: 1px solid rgba(200,169,110,0.2) !important;
      font-size: 0.72rem !important;
      letter-spacing: 0.1em !important;
      height: 36px !important;
      border-radius: 2px !important;
      transition: all 0.2s !important;
    }
    .filter-btn.active, .filter-btn:hover {
      background: var(--gold) !important;
      color: var(--noir) !important;
      border-color: var(--gold) !important;
    }
    .items-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    .drinks-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 1.2rem;
    }
    .drink-card {
      background: var(--noir-card);
      border: 1px solid rgba(200,169,110,0.1);
      border-radius: 4px;
      padding: 2rem 1.5rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 0.6rem;
      transition: border-color 0.3s, transform 0.3s;
    }
    .drink-card:hover { border-color: rgba(200,169,110,0.35); transform: translateY(-4px); }
    .drink-emoji { font-size: 2.8rem; }
    .drink-card h4 {
      font-family: 'Playfair Display', serif;
      font-size: 1.1rem;
      color: var(--cream);
    }
    .drink-card p { font-size: 0.78rem; color: var(--cream-dim); line-height: 1.5; }
    .drink-price { font-family: 'Playfair Display', serif; font-size: 1.3rem; color: var(--gold); margin-top: 0.5rem; }
  `]
})
export class MenuComponent {
  activeCategory = signal<Category>('todos');

  categories: { key: Category; label: string }[] = [
    { key: 'todos', label: 'Todos' },
    { key: 'classicos', label: 'Clássicos' },
    { key: 'premium', label: 'Premium' },
    { key: 'vegano', label: 'Vegano' },
    { key: 'bebidas', label: 'Bebidas' },
  ];

  allBurgers: Burger[] = [
    { id: 1, name: 'The Noir Classic', tagline: 'O original que deu origem a tudo', description: 'Smash duplo, cheddar americano e nosso molho noir secreto criado há 6 anos.', price: 42, emoji: '🍔', tags: ['Clássico', 'Smash'], badge: 'Mais Pedido', ingredients: ['Blend 80/20', 'Cheddar Americano', 'Molho Noir', 'Alface', 'Tomate', 'Cebola Caramelizada', 'Pão Brioche'] },
    { id: 2, name: 'Trufado Supremo', tagline: 'Para os que exigem o extraordinário', description: 'Wagyu A5 com queijo brie, cogumelos salteados no vinho e azeite de trufas negras.', price: 78, emoji: '🥩', tags: ['Premium', 'Wagyu'], badge: 'Chef\'s Pick', ingredients: ['Wagyu A5', 'Queijo Brie', 'Cogumelos', 'Azeite de Trufas', 'Rúcula', 'Flor de Sal', 'Brioche Escuro'] },
    { id: 3, name: 'Fusion Nordestino', tagline: 'Raízes nordestinas em cada mordida', description: 'Carne de sol desfiada, queijo coalho grelhado, vinagrete de jerimum e farofa crocante.', price: 52, emoji: '🌶️', tags: ['Regional', 'Exclusivo'], ingredients: ['Carne de Sol', 'Queijo Coalho', 'Vinagrete de Jerimum', 'Farofa', 'Pimenta de Cheiro', 'Pão de Mandioca'] },
    { id: 4, name: 'Bacon Noir', tagline: 'O equilíbrio entre fumaça e doçura', description: 'Triple smash, bacon defumado artesanal, onion ring crocante e molho barbecue da casa.', price: 48, emoji: '🥓', tags: ['Clássico', 'Defumado'], ingredients: ['Triple Smash', 'Bacon Artesanal', 'Onion Ring', 'Molho BBQ', 'Queijo Colby', 'Pickles', 'Brioche com Gergelim'] },
    { id: 5, name: 'The Green', tagline: 'Sem carne, sem concessões no sabor', description: 'Blend de grão-de-bico e beterraba, maionese vegana de ervas e legumes grelhados.', price: 38, emoji: '🥗', tags: ['Vegano', 'Plant-based'], ingredients: ['Blend Vegano (Grão-de-Bico + Beterraba)', 'Maionese de Ervas Vegana', 'Rúcula', 'Tomate Seco', 'Cebola Roxa', 'Pão Integral Vegano'] },
    { id: 6, name: 'Shrooms Deluxe', tagline: 'Umami elevado a obra de arte', description: 'Cogumelos portobello recheados, cream cheese de ervas, rúcula e redução de balsâmico.', price: 44, emoji: '🍄', tags: ['Vegano', 'Gourmet'], ingredients: ['Portobello Recheado', 'Cream Cheese Vegano', 'Rúcula', 'Tomate Confitado', 'Redução de Balsâmico', 'Pão Artesanal Escuro'] },
    { id: 7, name: 'Gold Rush', tagline: 'Opulência em cada camada', description: 'Duas carnes, queijo gruyère derretido, ovo caipira estrelado e manteiga trufada.', price: 68, emoji: '🫕', tags: ['Premium', 'Luxo'], badge: 'Novo', ingredients: ['Blend Premium Duplo', 'Queijo Gruyère', 'Ovo Caipira', 'Manteiga Trufada', 'Espinafre Salteado', 'Aioli de Alho Negro', 'Brioche Dourado'] },
    { id: 8, name: 'Pimenta & Mel', tagline: 'O contraste que surpreende', description: 'Jalapeño em conserva artesanal, mel de flor de laranjeira, crispy shallots e queijo pepper jack.', price: 45, emoji: '🍯', tags: ['Clássico', 'Picante'], ingredients: ['Smash Blend', 'Queijo Pepper Jack', 'Jalapeño Artesanal', 'Mel de Laranjeira', 'Crispy Shallots', 'Alface Americana', 'Brioche com Urucum'] },
  ];

  filteredBurgers() {
    const cat = this.activeCategory();
    if (cat === 'todos') return this.allBurgers;
    if (cat === 'classicos') return this.allBurgers.filter(b => b.tags.includes('Clássico'));
    if (cat === 'premium') return this.allBurgers.filter(b => b.tags.includes('Premium'));
    if (cat === 'vegano') return this.allBurgers.filter(b => b.tags.includes('Vegano') || b.tags.includes('Plant-based'));
    return this.allBurgers;
  }

  setCategory(cat: Category) { this.activeCategory.set(cat); }

  drinks = [
    { emoji: '🍺', name: 'Chopp Artesanal', desc: 'Produção local, refrescante', price: '18' },
    { emoji: '🧃', name: 'Suco Natural', desc: 'Laranja, maracujá ou abacaxi', price: '12' },
    { emoji: '🥤', name: 'Milkshake Noir', desc: 'Baunilha, chocolate ou morango', price: '22' },
    { emoji: '☕', name: 'Cold Brew', desc: 'Café filtrado 24h gelado', price: '16' },
    { emoji: '🍵', name: 'Limonada Siciliana', desc: 'Com borda de sal e hortelã', price: '14' },
    { emoji: '🫗', name: 'Água Tônica', desc: 'Nacional ou importada', price: '10' },
  ];
}
