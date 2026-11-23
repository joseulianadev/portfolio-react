# Portfólio Profissional

Site de portfólio pessoal com apresentação bilíngue (português e inglês), linha do tempo de projetos, experiências profissionais e página de contato com formulário.

## Status do Projeto

Em desenvolvimento (versão 1.0 para entrega do Trabalho Prático 1).

## Índice

- [Links Úteis](#links-úteis)
- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades Principais](#funcionalidades-principais)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Dependências](#dependências)
- [Arquitetura](#arquitetura)
- [Instalação e Execução](#instalação-e-execução)
- [Deploy](#deploy)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Autor](#autor)
- [Licença](#licença)

## Links Úteis

- **Site publicado:** `[COLOQUE A URL DO DEPLOY AQUI]`
- **Protótipo no Figma:** `[COLOQUE O LINK DO FIGMA AQUI]`

## Sobre o Projeto

O objetivo do site é apresentar, de forma moderna e acessível, a trajetória, as habilidades, os projetos e as formas de contato de um desenvolvedor front-end. O site é voltado a recrutadores, colegas e clientes em potencial.

## Funcionalidades Principais

- **Sobre Mim:** apresentação em português e inglês, com formação, áreas de interesse e objetivos profissionais. O idioma pode ser trocado pelo botão no cabeçalho e a escolha é lembrada no navegador.
- **Projetos:** linha do tempo do mais antigo ao mais recente. Cada projeto traz nome, descrição, tecnologias, link para o repositório no GitHub e imagem ou GIF do funcionamento.
- **Experiências:** lista de estágios, freelas, contribuições open source e eventos, com empresa, cargo, período e descrição.
- **Contato:** ícones clicáveis (e-mail, WhatsApp, LinkedIn, GitHub) e formulário com nome, e-mail e mensagem. O envio usa EmailJS e tem validação de campos.
- **Responsividade:** layout adaptado para celular, tablet e desktop, com menu recolhível em telas pequenas.
- **Acessibilidade básica:** rótulos nos campos, foco visível, link para pular o menu e respeito à preferência de movimento reduzido.

## Tecnologias Utilizadas

- **Front-end:** React 19, Vite 8
- **Roteamento:** React Router
- **Formulários:** React Hook Form
- **E-mail:** EmailJS (`@emailjs/browser`)
- **Ícones:** React Icons
- **Estilo:** CSS puro com variáveis de design (tokens de cor e tema claro/escuro)
- **Hospedagem:** Vercel (ou Render / GitHub Pages)

## Dependências

Dependências de produção:

| Pacote | Função |
| --- | --- |
| `react`, `react-dom` | Biblioteca de interface |
| `react-router-dom` | Navegação entre as páginas |
| `react-hook-form` | Controle e validação do formulário |
| `@emailjs/browser` | Envio de e-mail pelo front-end |
| `react-icons` | Ícones (GitHub, LinkedIn, WhatsApp, e-mail) |

Dependências de desenvolvimento: `vite`, `@vitejs/plugin-react`, `oxlint`, `@types/react`, `@types/react-dom`.

## Arquitetura

O projeto é um site estático (SPA) sem back-end próprio:

1. O conteúdo (textos, projetos e experiências) fica em `src/data/content.js`, separado dos componentes.
2. As páginas consomem esses dados e escolhem a versão em português ou inglês pelo `LanguageContext`.
3. O formulário envia a mensagem direto pelo EmailJS, sem servidor intermediário. Se o EmailJS não estiver configurado, o formulário abre o cliente de e-mail do visitante.
4. O build gera arquivos estáticos em `dist/`, que podem ser hospedados gratuitamente.

## Instalação e Execução

### Pré-requisitos

- Node.js 20 ou superior (testado com Node 24)
- npm (incluído com o Node.js)
- Git

### Variáveis de Ambiente

O formulário de contato usa três variáveis, criadas em um arquivo `.env` na pasta `portfolio/` (não versionado):

| Variável | Descrição |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | ID do serviço de e-mail no painel do EmailJS |
| `VITE_EMAILJS_TEMPLATE_ID` | ID do template de mensagem |
| `VITE_EMAILJS_PUBLIC_KEY` | Chave pública do EmailJS |

Exemplo de conteúdo do `.env`:

```bash
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

Essas variáveis também precisam ser cadastradas no painel da Vercel (Settings > Environment Variables) para o formulário funcionar no site publicado.

### Instalação de Dependências

```bash
git clone https://github.com/seu-usuario/portfolio.git
cd portfolio
npm install
```

### Como Executar Localmente

```bash
npm run dev
```

Abra `http://localhost:5173` no navegador.

Outros comandos:

```bash
npm run build     # gera a versão de produção em dist/
npm run preview   # visualiza o build localmente
npm run lint      # verifica o código com oxlint
```

## Deploy

Hospedagem recomendada: **Vercel**, gratuita para projetos pessoais.

1. Envie o repositório para o GitHub.
2. Na Vercel, clique em **Add New > Project** e importe o repositório.
3. Em **Root Directory**, selecione `portfolio` (se o projeto estiver dentro de uma subpasta).
4. Confirme o framework **Vite**, com build `npm run build` e saída `dist`.
5. Cadastre as variáveis de ambiente do EmailJS e faça o deploy.

O arquivo `vercel.json` redireciona todas as rotas para `index.html`, para que as páginas `/projetos`, `/experiencias` e `/contato` funcionem ao atualizar o navegador.

## Estrutura de Pastas

```
portfolio/
├── public/
│   └── projects/            # GIFs e imagens dos projetos
├── src/
│   ├── components/          # Header, Footer e ContactForm
│   ├── context/             # LanguageContext (idioma PT/EN)
│   ├── data/
│   │   └── content.js       # Todos os textos, projetos e experiências
│   ├── pages/               # Sobre, Projetos, Experiencias e Contato
│   ├── App.jsx              # Rotas e layout principal
│   ├── App.css              # Estilos de componentes e layout
│   ├── index.css            # Tokens de cor e estilos globais
│   └── main.jsx             # Ponto de entrada
├── index.html
├── vercel.json              # Regras de rota para a Vercel
└── package.json
```

## Demonstração

`[Inserir prints ou GIFs do site publicado]`

## Autor

**Seu Nome**
GitHub: [seu-usuario](https://github.com/seu-usuario) · LinkedIn: [seu-usuario](https://www.linkedin.com/in/seu-usuario)

## Licença

Projeto acadêmico, de uso pessoal. Defina a licença desejada (ex.: MIT) antes de publicar como código aberto.
