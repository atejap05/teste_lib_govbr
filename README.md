# Template de Aplicação GovBr

Projeto template para aplicações React utilizando a biblioteca de componentes **gov-br-react-ui** com TailwindCSS e Vite.

## 📋 Sobre

Este projeto demonstra a integração e configuração correta da biblioteca `gov-br-react-ui` (Design System do Governo Federal) com React 18, TailwindCSS 4 e FontAwesome 7, utilizando Vite como bundler.

## 🚀 Tecnologias

- **React** 18.3.1
- **TypeScript** 5.5.3
- **Vite** 5.4.8
- **TailwindCSS** 4.1.18
- **gov-br-react-ui** 0.0.8-beta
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

## 🎨 Componentes Disponíveis

A biblioteca `gov-br-react-ui` (v0.0.8-beta) oferece os seguintes componentes:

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

**Aviso:** `@fortawesome/react-fontawesome@0.2.x is deprecated`

**Solução:** Este aviso vem da biblioteca `gov-br-react-ui`. Não afeta o funcionamento, mas os mantenedores da biblioteca devem atualizar para a versão 3.x do FontAwesome React.

## 🔍 Compatibilidade de Versões

### Versões Testadas e Compatíveis

| Pacote | Versão | Status |
|--------|--------|--------|
| React | 18.3.1 | ✅ Compatível |
| React DOM | 18.3.1 | ✅ Compatível |
| TypeScript | 5.5.3 | ✅ Compatível |
| Vite | 5.4.8 | ✅ Compatível |
| TailwindCSS | 4.1.18 | ✅ Compatível |
| gov-br-react-ui | 0.0.8-beta | ✅ Compatível |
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
│   ├── components/     # Seus componentes
│   ├── App.tsx        # Componente principal
│   ├── main.tsx       # Ponto de entrada
│   └── index.css      # Estilos globais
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
