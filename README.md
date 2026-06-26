# Random Project

Um aplicativo completo que gera ideias detalhadas de projetos usando Inteligência Artificial.

## 🚀 Funcionalidades

- **Geração de Projetos com IA**: Cria conceitos completos e detalhados de projetos
- **Filtros Avançados**: Personalize por dificuldade, tempo, orçamento, categoria, plataforma e mais
- **Histórico e Favoritos**: Salve e gerencie seus projetos gerados
- **Exportação**: Exporte projetos para Markdown e TXT
- **Tema Claro/Escuro**: Interface adaptável com toggle de tema
- **Design Responsivo**: Funciona perfeitamente em PC e celular
- **Animações Suaves**: Interface moderna com Framer Motion

## 📋 Seções do Projeto Gerado

Cada projeto inclui:

- **Identidade**: Nome, slogan, categoria, descrições
- **Resumo**: Problema, público-alvo, diferencial, benefícios
- **Mercado**: Concorrentes, SWOT, potencial de crescimento
- **Desenvolvimento**: Tecnologias, frameworks, arquitetura
- **Roadmap**: MVP, funcionalidades futuras, tempo estimado
- **Monetização**: Estratégias de receita e modelos de negócio
- **Branding**: Logo, paleta de cores, tipografia
- **Marketing**: Estratégias de lançamento e redes sociais
- **Financeiro**: Custos, complexidade, equipe necessária
- **Notas da IA**: Scores de originalidade, potencial de lucro, inovação
- **Extras**: Domínios, mascotes, slogans alternativos

## 🛠️ Tecnologias

### Frontend
- **Next.js 14**: Framework React com App Router
- **TypeScript**: Tipagem estática
- **Tailwind CSS**: Estilização utility-first
- **Framer Motion**: Animações suaves
- **Lucide React**: Ícones modernos

### Design
- Interface minimalista e premium
- Cores neutras (preto, branco, cinza e azul)
- Tema claro e escuro
- Totalmente responsivo

## 📦 Como Executar

### Opção 1: StackBlitz (Recomendado - Sem Instalação)

1. Acesse https://stackblitz.com/
2. Clique em "Create New Project"
3. Selecione "Next.js"
4. Copie todo o conteúdo do projeto para o StackBlitz
5. O projeto será executado automaticamente no navegador
6. Acesse a URL gerada pelo StackBlitz

### Opção 2: CodeSandbox (Sem Instalação)

1. Acesse https://codesandbox.io/
2. Clique em "Create Sandbox"
3. Selecione "Next.js"
4. Copie todo o conteúdo do projeto para o CodeSandbox
5. O projeto será executado automaticamente
6. Acesse a URL gerada pelo CodeSandbox

### Opção 3: Vercel (Deploy Gratuito Online - Mais Fácil)

**Via GitHub (Recomendado)**

1. **Crie uma conta no GitHub** em https://github.com/
2. **Faça upload do projeto**:
   - Crie um novo repositório no GitHub
   - Faça upload de todos os arquivos do projeto
3. **Conecte com Vercel**:
   - Acesse https://vercel.com/ e crie uma conta
   - Clique em "Add New Project"
   - Importe o repositório do GitHub
   - Clique em "Deploy"
4. **Aguarde o deploy** (aproximadamente 1-2 minutos)
5. **Acesse sua URL** (ex: https://random-project.vercel.app)

**Via Upload Direto**

1. Acesse https://vercel.com/
2. Crie uma conta gratuita
3. Clique em "Add New Project"
4. Selecione "Upload" ou arraste a pasta do projeto
5. Clique em "Deploy"
6. Aguarde o deploy e acesse a URL gerada

### Opção 4: Instalação Local (Requer Node.js)

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Passos

1. **Instale o Node.js** em https://nodejs.org/

2. **Navegue até o diretório do projeto**
   ```bash
   cd C:\Users\user\CascadeProjects\random-project
   ```

3. **Instale as dependências**
   ```bash
   npm install
   ```

4. **Execute o servidor de desenvolvimento**
   ```bash
   npm run dev
   ```

5. **Abra no navegador**
   ```
   http://localhost:3000
   ```

## 🎯 Como Usar

1. **Gerar um Projeto**
   - Digite um interesse opcional (ex: jogos, IA, saúde)
   - Clique em "Gerar Projeto" ou "Surpreenda-me"
   - Aguarde a geração do projeto completo

2. **Usar Filtros**
   - Clique no botão "Filtros"
   - Configure categoria, dificuldade, tempo, orçamento, plataforma
   - Gere um projeto com os filtros aplicados

3. **Ferramentas do Projeto**
   - **Gerar Novamente**: Regenera o projeto
   - **Surpreenda-me**: Gera um projeto aleatório
   - **Mais Lucrativo**: Otimiza para potencial de lucro
   - **Mais Simples**: Simplifica o desenvolvimento
   - **Mais Inovador**: Adiciona tecnologias de ponta
   - **Exportar**: Baixa em Markdown ou TXT
   - **Copiar**: Copia para a área de transferência
   - **Compartilhar**: Compartilha via Web Share API

4. **Histórico e Favoritos**
   - Acesse pelo botão "Histórico" ou "Favoritos"
   - Clique em um projeto para carregá-lo
   - Use o ícone de coração para favoritar

## 🌐 Build para Produção

```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
random-project/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   ├── ThemeProvider.tsx
│   ├── ProjectView.tsx
│   ├── FiltersPanel.tsx
│   └── HistoryPanel.tsx
├── lib/
│   ├── utils.ts
│   └── projectGenerator.ts
├── types/
│   └── project.ts
├── public/
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.mjs
└── next.config.mjs
```

## 🎨 Personalização

### Cores

As cores são configuradas em `app/globals.css` através de variáveis CSS. Modifique as variáveis `--primary`, `--secondary`, etc. para personalizar o tema.

### Gerador de Projetos

O gerador de projetos está em `lib/projectGenerator.ts`. Você pode:
- Adicionar novas categorias
- Modificar templates existentes
- Ajustar a lógica de geração
- Personalizar scores da IA

## 🔧 Configuração

### TypeScript

O projeto usa TypeScript strict mode. Configure suas preferências em `tsconfig.json`.

### Tailwind CSS

Personalize o tema em `tailwind.config.ts`. As cores são gerenciadas através de variáveis CSS.

### ESLint

Regras de lint estão configuradas em `.eslintrc.json` com o padrão Next.js.

## 📝 Licença

Este projeto é open source e está disponível para uso pessoal e comercial.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à livre para:
- Reportar bugs
- Sugerir novas funcionalidades
- Enviar pull requests
- Melhorar a documentação

## 📧 Suporte

Para suporte ou dúvidas, abra uma issue no repositório do projeto.

---

Desenvolvido com ❤️ usando Next.js, TypeScript e Tailwind CSS
