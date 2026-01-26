# Template de Aplicação GovBr

Projeto template para aplicações React utilizando a biblioteca de componentes **gov-br-react-ui** com TailwindCSS e Vite.

## 📋 Sobre

Este projeto demonstra a integração e configuração correta da biblioteca `gov-br-react-ui` (Design System do Governo Federal) com React 18, TailwindCSS 4 e FontAwesome 7, utilizando Vite como bundler.

## 🚀 Tecnologias

- **React** 18.3.1
- **TypeScript** 5.5.3
- **Vite** 5.4.8
- **TailwindCSS** 4.1.18
- **gov-br-react-ui** 1.0.0
- **FontAwesome** 7.1.0

## ⚙️ Pré-requisitos

- Node.js 18+ ou superior
- npm ou yarn

## 📦 Instalação

### 1. Clone o repositório ou crie um novo projeto

```bash
npm create vite@latest meu-projeto -- --template react-ts
cd meu-projeto
```

### 2. Instale as dependências principais

```bash
npm install gov-br-react-ui react react-dom
```

### 3. Instale o TailwindCSS 4

```bash
npm install tailwindcss @tailwindcss/vite
```

### 4. Instale o FontAwesome (OBRIGATÓRIO para ícones)

```bash
npm install @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons @fortawesome/free-regular-svg-icons @fortawesome/free-brands-svg-icons
```

### 5. Instale as dependências de desenvolvimento

```bash
npm install -D @vitejs/plugin-react-swc typescript @types/react @types/react-dom
```

## 🔧 Configuração

### 1. Configurar o Vite (`vite.config.ts`)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'gov-br-ui': ['gov-br-react-ui'],
        },
      },
    },
    chunkSizeWarningLimit: 600,
  },
})
```

### 2. Configurar o TailwindCSS (`tailwind.config.js`)

```javascript
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

### 3. Configurar o CSS principal (`src/index.css`)

```css
@import "tailwindcss";
```

### 4. Adicionar FontAwesome no HTML (`index.html`)

**IMPORTANTE:** Adicione o CDN do FontAwesome no `<head>` para que os ícones funcionem corretamente:

```html
<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <!-- FontAwesome CSS - OBRIGATÓRIO para ícones -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css" integrity="sha512-SnH5WK+bZxgPHs44uWIX+LLJAJ9/2PkPKZ5QiAj6Ta86w+fsb2TkcmfRyVX3pBnMFcV7oQPJkl9QevSCWr3W6A==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <title>Minha Aplicação GovBr</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

### 5. Configurar o TypeScript (`tsconfig.json`)

Certifique-se de ter a configuração correta para project references:

```json
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ]
}
```

### 6. Atualizar `.gitignore`

Adicione os arquivos de build do TypeScript ao `.gitignore`:

```gitignore
# TypeScript build info
*.tsbuildinfo
```

## 📚 Uso dos Componentes

### Exemplo básico com Header e Menu

```tsx
import { useState } from "react";
import { Header, Menu, DataTable } from "gov-br-react-ui";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    {
      id: "home",
      content: "Home",
      icon: "fa-home" // Prefixo "fa-" é obrigatório
    },
    {
      id: "dashboard",
      content: "Dashboard",
      icon: "fa-chart-line"
    }
  ];

  return (
    <div className="w-full min-h-screen bg-white">
      <Header
        size="sm"
        sticky={true}
        title="Minha Aplicação"
        subtitle="Subtítulo da aplicação"
        menu={{
          onClick: () => setMenuOpen(!menuOpen)
        }}
        headerLogo={{
          logoSrc: "/logo.png",
          assinatura: "Minha Organização",
          href: "/"
        }}
        persona={{
          src: "/avatar.jpg",
          name: "Nome do Usuário",
          description: "Cargo/Função"
        }}
      />

      <Menu
        show={menuOpen}
        mode="offcanvas"
        density="large"
        items={menuItems}
        onClick={(id) => {
          console.log("Item clicado:", id);
          setMenuOpen(false);
        }}
        header={{
          title: "Menu",
          handleClose: () => setMenuOpen(false)
        }}
      />

      <main className="container mx-auto px-4 py-8">
        {/* Seu conteúdo aqui */}
      </main>
    </div>
  );
};

export default App;
```

## 🧭 Navegação e Páginas

Este template inclui um sistema de navegação simples baseado em estado React (sem biblioteca externa) e quatro páginas completas demonstrando os principais componentes:

### Sistema de Navegação

O projeto utiliza um sistema de roteamento simples implementado no `App.tsx`:

```tsx
const [currentPage, setCurrentPage] = useState<Page>('home');

const handleNavigate = (page: Page) => {
  setCurrentPage(page);
};
```

A navegação é gerenciada através do componente `MainLayout`, que renderiza o `Header` e `Menu` e permite navegar entre as páginas através do menu lateral.

### Páginas Disponíveis

#### 🏠 Home Page (`src/components/pages/HomePage.tsx`)

**Componentes demonstrados:**
- `Card`, `CardHeader`, `CardContent`, `CardFooter` - Cards informativos com estatísticas
- `Button` - Botões com diferentes variantes (primary, secondary, tertiary, success, warning, info)
- `Alert` - Alertas informativos e de sucesso
- `Divider` - Divisores visuais

**Funcionalidades:**
- 4 cards com estatísticas do sistema (usuários, transações, saldo)
- Alertas de boas-vindas
- Botões de ação rápida com ícones
- Cards informativos sobre o sistema

#### 📊 Dashboard Page (`src/components/pages/DashboardPage.tsx`)

**Componentes demonstrados:**
- `DataTable` - Tabelas de dados com paginação, ordenação e ações
- `Tab` - Abas para alternar entre diferentes visualizações
- `Tag`, `TagStatus`, `TagCount` - Tags para status e contadores
- `Button` - Botões de ação (exportar, filtrar)

**Funcionalidades:**
- Tabela de usuários com 15 registros mockados
- Tabela de transações financeiras com 18 registros
- Alternância entre tabelas usando Tabs
- Ações em lote nas tabelas (visualizar, editar, excluir, aprovar, rejeitar)
- Tags de status coloridas (ativo/inativo, aprovado/pendente/rejeitado)
- Contadores de resumo

**Dados mockados:**
- Usuários com informações completas (nome, email, CPF, telefone, cargo, status)
- Transações financeiras (entrada/saída, valores, categorias, status)

#### 📝 Form Page (`src/components/pages/FormPage.tsx`)

**Componentes demonstrados:**
- `Input` - Campos de texto (text, email, password) com validação visual
- `Textarea` - Campo de texto multilinha com contador de caracteres
- `Select` - Seletores simples e multi-seleção
- `Checkbox`, `CheckboxGroup` - Caixas de seleção individuais e em grupo
- `RadioGroup`, `RadioItem` - Botões de rádio
- `Switch` - Interruptores
- `DateTimePicker` - Seletor de data e hora
- `Upload` - Upload de arquivos
- `Button` - Botões de submit e reset
- `Message` - Mensagens de feedback temporárias
- `Modal`, `ModalBody`, `ModalFooter` - Modal de confirmação

**Funcionalidades:**
- Formulário completo de cadastro
- Validação em tempo real com feedback visual
- Campos condicionais e grupos de seleção
- Modal de confirmação antes de enviar
- Mensagens de sucesso/erro após envio
- Reset de formulário

#### 📧 Contact Page (`src/components/pages/ContactPage.tsx`)

**Componentes demonstrados:**
- `Input`, `Textarea` - Formulário de contato
- `Button` - Botão de envio
- `Alert` - Alertas de sucesso
- `List`, `ListItem`, `ListItemIcon`, `ListItemText` - Lista de canais de atendimento
- `Avatar` - Avatares da equipe de suporte
- `Card` - Cards informativos

**Funcionalidades:**
- Formulário de contato simples
- Lista de canais de atendimento (email, telefone, WhatsApp, horário)
- Exibição da equipe de suporte com avatares
- Informações de contato e FAQ

### Estrutura de Arquivos

```
src/
├── components/
│   ├── layout/
│   │   └── MainLayout.tsx          # Layout wrapper com Header e Menu
│   └── pages/
│       ├── HomePage.tsx             # Página inicial
│       ├── DashboardPage.tsx        # Dashboard com tabelas
│       ├── FormPage.tsx             # Formulários
│       └── ContactPage.tsx          # Contato
├── data/
│   └── mockData.ts                  # Dados mockados (usuários, transações, estatísticas)
├── App.tsx                          # Roteamento principal
└── index.css
```

### Dados Mockados

O arquivo `src/data/mockData.ts` contém:

- **15 usuários** com informações completas
- **18 transações financeiras** com diferentes status e tipos
- **Estatísticas** calculadas automaticamente para os cards da Home

Todos os dados são hard-coded e servem apenas para demonstração dos componentes.

## 🎨 Componentes Disponíveis

A biblioteca `gov-br-react-ui` (v1.0.0) oferece os seguintes componentes:

### Navegação
- `Header` - Cabeçalho da aplicação
- `Menu` - Menu lateral (offcanvas ou push)
- `Tab` - Abas de navegação
- `Step` - Indicador de passos

### Formulários
- `Input` - Campo de entrada de texto
- `BasicInput` - Campo de entrada básico
- `Textarea` - Campo de texto multilinha
- `Select` - Seletor dropdown
- `Checkbox` - Caixa de seleção
- `CheckboxGroup` - Grupo de checkboxes
- `RadioItem` / `RadioGroup` - Botões de rádio
- `Switch` - Interruptor
- `DateTimePicker` - Seletor de data/hora
- `Upload` - Upload de arquivos

### Exibição de Dados
- `DataTable` - Tabela de dados com paginação
- `List` / `ListItem` - Listas
- `ListExpandable` - Lista expansível
- `Card` / `CardHeader` / `CardContent` / `CardFooter` - Cartões

### Feedback
- `Alert` - Alertas
- `Message` - Mensagens temporárias
- `Loading` - Indicador de carregamento
- `Modal` - Janela modal

### UI Elements
- `Button` - Botões
- `Avatar` - Avatar de usuário
- `Persona` - Componente de persona
- `Tag` / `TagCount` / `TagStatus` / `TagSelection` - Tags
- `Divider` - Divisor
- `Pagination` - Paginação
- `Magicbutton` - Botão flutuante

### Itens de Lista
- `Item` - Item genérico
- `ItemButton` - Item com botão
- `ItemLink` - Item com link

## ⚠️ Problemas Conhecidos e Soluções

### 1. Ícones não aparecem

**Problema:** Os ícones do Menu não são exibidos.

**Solução:**
- Certifique-se de adicionar o CDN do FontAwesome no `index.html`
- Use o prefixo `fa-` nos nomes dos ícones: `icon: "fa-home"` ✅ (não `icon: "home"` ❌)
- Instale os pacotes FontAwesome: `@fortawesome/free-solid-svg-icons`, etc.

### 2. Estilos não aplicados

**Problema:** Os componentes não têm a aparência correta.

**Solução:**
- Verifique se o TailwindCSS está configurado corretamente
- Certifique-se de importar `@import "tailwindcss";` no `src/index.css`
- Adicione o plugin do TailwindCSS no `vite.config.ts`

### 3. Avisos de dependências deprecated

**Status:** Na versão 1.0.0, verifique se o aviso de `@fortawesome/react-fontawesome@0.2.x is deprecated` ainda persiste. Se sim, pode ser necessário aguardar atualização futura da biblioteca.

### 4. Componente Upload

**Status:** Na versão 1.0.0, o componente Upload deve ter sido corrigido. Se ainda apresentar problemas de loop infinito, consulte o [RelatorioInsights.md](./RelatorioInsights.md) para workarounds.

### 5. Componente Checkbox

**Status:** Na versão 1.0.0, o componente Checkbox deve ter sido corrigido. Se ainda apresentar warnings sobre `checked` e `defaultChecked`, consulte o [RelatorioInsights.md](./RelatorioInsights.md) para detalhes.

## 🔍 Compatibilidade de Versões

### Versões Testadas e Compatíveis

| Pacote | Versão | Status |
|--------|--------|--------|
| React | 18.3.1 | ✅ Compatível |
| React DOM | 18.3.1 | ✅ Compatível |
| TypeScript | 5.5.3 | ✅ Compatível |
| Vite | 5.4.8 | ✅ Compatível |
| TailwindCSS | 4.1.18 | ✅ Compatível |
| gov-br-react-ui | 1.0.0 | ✅ Compatível |
| FontAwesome Core | 7.1.0 | ✅ Compatível |
| FontAwesome Icons | 7.1.0 | ✅ Compatível |

### Dependências da biblioteca gov-br-react-ui

A biblioteca internamente usa:
- `@fortawesome/fontawesome-svg-core`: ^6.5.2
- `@fortawesome/react-fontawesome`: ^0.2.0
- `@govbr-ds/core`: ^3.5.1
- React: ^18.2.0

**Nota:** Apesar de usar FontAwesome 6.x internamente, a biblioteca é compatível com FontAwesome 7.x instalado no projeto.

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## 🏗️ Estrutura do Projeto

```
meu-projeto/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── MainLayout.tsx      # Layout com Header e Menu
│   │   └── pages/
│   │       ├── HomePage.tsx         # Página inicial
│   │       ├── DashboardPage.tsx    # Dashboard
│   │       ├── FormPage.tsx         # Formulários
│   │       └── ContactPage.tsx      # Contato
│   ├── data/
│   │   └── mockData.ts              # Dados mockados
│   ├── App.tsx                      # Roteamento principal
│   ├── main.tsx                     # Ponto de entrada
│   └── index.css                    # Estilos globais
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
├── tailwind.config.js
└── .gitignore
```

## 🤝 Contribuindo

Sinta-se à vontade para contribuir com melhorias para este template.

## 📄 Licença

Este projeto é um template de exemplo. Consulte a licença da biblioteca `gov-br-react-ui` para mais informações sobre o uso dos componentes.

## 🔗 Links Úteis

- [gov-br-react-ui no NPM](https://www.npmjs.com/package/gov-br-react-ui)
- [Storybook da biblioteca](https://main--660d686fca703150f4bd09bd.chromatic.com)
- [Design System do Governo Federal](https://www.gov.br/ds/home)
- [FontAwesome Icons](https://fontawesome.com/icons)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev/)

## 📞 Suporte

Para problemas relacionados aos componentes `gov-br-react-ui`, consulte o repositório oficial da biblioteca.

---

**Desenvolvido com ❤️ seguindo o Design System do Governo Federal**
