<div align="center">

```
██████╗     ███╗   ██╗ ██████╗ ██╗██████╗
██╔══██╗    ████╗  ██║██╔═══██╗██║██╔══██╗
██████╔╝    ██╔██╗ ██║██║   ██║██║██████╔╝
██╔══██╗    ██║╚██╗██║██║   ██║██║██╔══██╗
██████╔╝    ██║ ╚████║╚██████╔╝██║██║  ██║
╚═════╝     ╚═╝  ╚═══╝ ╚═════╝ ╚═╝╚═╝  ╚═╝
     B U R G E R  —  R e c i f e ,  P E
```

**A arte do burger perfeito, em código.**

![Angular](https://img.shields.io/badge/Angular-21.x-DD0031?style=flat-square&logo=angular&logoColor=white)
![Angular Material](https://img.shields.io/badge/Angular_Material-21.x-3f51b5?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-Custom_Theme-CC6699?style=flat-square&logo=sass&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-22.x-339933?style=flat-square&logo=node.js&logoColor=white)

</div>

---

## 🍔 Sobre o Projeto

**Noir Burger** é um site institucional sofisticado para uma hamburgueria artesanal premium localizada em Recife, PE. O projeto foi desenvolvido com Angular 21 + Angular Material, aplicando um design system noir gastronômico — fundo escuro profundo, tipografia elegante e detalhes em ouro acobreado.

> *"Um burger não é apenas comida — é uma declaração de intenção. Fazemos cada um como se fosse o único."*

---

## ✨ Funcionalidades

| Feature | Descrição |
|---|---|
| 🏠 **Página Inicial** | Hero animado com floating burger, manifesto da marca, cards em destaque e CTA |
| 📖 **Cardápio** | Listagem completa com filtros por categoria (Clássicos, Premium, Vegano, Bebidas) |
| 🕰️ **Nossa História** | Timeline interativa, perfis da equipe e valores da marca |
| 🔍 **Reveal de Ingredientes** | Hover sobre os cards revela os ingredientes com animação suave |
| 📱 **Totalmente Responsivo** | Layout adaptado para mobile, tablet e desktop |
| ⚡ **Lazy Loading** | Cada página carregada sob demanda para máxima performance |
| 🎨 **Design System Noir** | Variáveis CSS customizadas com identidade visual consistente |

---

## 🗂️ Estrutura do Projeto

```
burger-noir/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── navbar/          # Navbar fixa com scroll effect e menu mobile
│   │   │   ├── hero/            # Seção hero com animação de flutuação
│   │   │   ├── burger-card/     # Card reutilizável com reveal de ingredientes
│   │   │   └── footer/          # Rodapé com horários, contato e redes sociais
│   │   ├── pages/
│   │   │   ├── home/            # Home: hero + destaques + experience + CTA
│   │   │   ├── menu/            # Cardápio completo com filtros de categoria
│   │   │   └── about/           # História, timeline, equipe e valores
│   │   ├── app.ts               # Componente raiz
│   │   ├── app.routes.ts        # Rotas com lazy loading
│   │   └── app.config.ts        # Configuração da aplicação
│   ├── styles.scss              # Design system global + tema Angular Material
│   └── index.html               # Entry point com fontes e meta tags
├── angular.json                 # Configuração do Angular CLI
├── package.json
└── tsconfig.json
```

---

## 🎨 Design System

### Paleta de Cores

```scss
--noir:        #0A0A0A   // Fundo principal — preto profundo
--noir-soft:   #141414   // Fundo seções alternadas
--noir-card:   #1A1714   // Background dos cards
--gold:        #C8A96E   // Dourado acobreado — cor de destaque
--gold-light:  #D4B882   // Dourado claro — hovers
--gold-dim:    #8A7048   // Dourado escuro — detalhes
--cream:       #F5F0E8   // Texto principal
--cream-dim:   #C8C0B0   // Texto secundário
--brown-deep:  #2C1810   // Fundo radial de seções hero
```

### Tipografia

| Família | Uso | Pesos |
|---|---|---|
| `Playfair Display` | Títulos, citações, destaques | 400, 600, 700, Italic |
| `Inter` | Corpo, labels, navegação | 300, 400, 500, 600 |

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

- **Node.js** `>= 18.x` (recomendado: 22.x)
- **npm** `>= 9.x`
- **Angular CLI** `>= 21.x`

### Instalação

```bash
# 1. Clone ou extraia o projeto
cd burger-noir

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
ng serve

# 4. Acesse no navegador
# http://localhost:4200
```

### Build de Produção

```bash
# Gera os artefatos otimizados em /dist/burger-noir
ng build

# Com watch mode (rebuild automático)
ng build --watch --configuration development
```

---

## 📦 Tecnologias

### Core
- **[Angular 21](https://angular.dev)** — Framework principal com Signals API
- **[Angular Material 21](https://material.angular.dev)** — Componentes UI (botões, chips, tabs, ícones)
- **[Angular Router](https://angular.dev/guide/routing)** — Roteamento com lazy loading por página
- **[TypeScript 5.9](https://www.typescriptlang.org)** — Tipagem estática

### Estilo
- **SCSS** — Pré-processador CSS com variáveis e mixins
- **Angular Material Theming (M3)** — Sistema de temas via `mat.theme()`
- **Google Fonts** — Playfair Display + Inter

### Componentes Angular Material Utilizados
`MatButtonModule` · `MatIconModule` · `MatToolbarModule` · `MatChipsModule` · `MatTabsModule` · `MatBadgeModule`

---

## 🛣️ Rotas

| Rota | Componente | Descrição |
|---|---|---|
| `/` | `HomeComponent` | Página inicial |
| `/menu` | `MenuComponent` | Cardápio completo |
| `/sobre` | `AboutComponent` | Nossa história |
| `/**` | redirect → `/` | Fallback |

---

## 🧩 Componentes

### `BurgerCardComponent`
Componente reutilizável que recebe um objeto `Burger` via `@Input()`.

```typescript
export interface Burger {
  id: number;
  name: string;
  tagline: string;
  description: string;
  price: number;
  emoji: string;
  tags: string[];
  ingredients: string[];
  badge?: string;    // Opcional: "Mais Pedido", "Chef's Pick", etc.
}
```

**Uso:**
```html
<app-burger-card [burger]="meuBurger"></app-burger-card>
```

### `NavbarComponent`
- Usa `HostListener` para detectar scroll e aplicar efeito `scrolled`
- Usa Angular `signal()` para controle do menu mobile
- Links com `routerLinkActive` para estado ativo automático

---

## 📱 Responsividade

| Breakpoint | Layout |
|---|---|
| `> 900px` | Layout completo de desktop |
| `768px – 900px` | Grid adaptado, menu hambúrguer |
| `< 768px` | Coluna única, hamburger menu, burger visual reduzido |

---

## 🔧 Scripts Disponíveis

```bash
npm start          # ng serve — servidor de dev em localhost:4200
npm run build      # ng build — build de produção
npm run watch      # ng build --watch — rebuild automático em dev
```

---

## 📸 Páginas

### Home `/`
Hero com animação de flutuação → Manifesto da marca → Cards em destaque (hover revela ingredientes) → Seção de experiência → CTA final

### Cardápio `/menu`
Header hero → Filtros por categoria (Todos / Clássicos / Premium / Vegano / Bebidas) → Grid de cards ou grid de bebidas

### Nossa História `/sobre`
Hero → Origem da marca → Timeline interativa → Equipe → Valores → CTA

---

## 🏗️ Arquitetura

O projeto segue a arquitetura **Standalone Components** do Angular 17+:

- Sem `NgModules` — cada componente declara seus próprios `imports`
- **Lazy loading** por rota com `loadComponent`
- **Signals** (`signal()`, `computed()`) para estado reativo local
- Tema Angular Material configurado via `mat.theme()` no SCSS global

---

## 📄 Licença

Este projeto foi desenvolvido como showcase de frontend. Sinta-se livre para usar como base para projetos próprios.

---

<div align="center">

Feito com 🍔 e muito ☕ em **Recife, PE**

*© 2025 Noir Burger — Todos os direitos reservados*

</div>
