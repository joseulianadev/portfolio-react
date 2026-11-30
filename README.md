# Portfólio Profissional

Site de portfólio pessoal com apresentação bilíngue (português e inglês), linha do tempo de projetos, experiências profissionais e página de contato com formulário de envio por e-mail.

## Status do Projeto

Versão 1.0, publicada no GitHub Pages. Em evolução: faltam imagens finais de alguns projetos e a configuração do envio de e-mail, descritas abaixo.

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

- **Site publicado:** https://joseulianadev.github.io/portfolio-react/
- **Repositório:** https://github.com/joseulianadev/portfolio-react

## Sobre o Projeto

O objetivo do site é apresentar, de forma moderna e acessível, a trajetória, as habilidades, os projetos e as formas de contato de um desenvolvedor front-end. O público são recrutadores, colegas e possíveis clientes.

## Funcionalidades Principais

- **Sobre Mim:** apresentação em português e inglês, com formação, áreas de interesse e objetivos profissionais. O idioma troca pelo botão do cabeçalho e a escolha fica salva no navegador.
- **Projetos:** linha do tempo do mais antigo ao mais recente. Cada projeto mostra nome, descrição, tecnologias, link do repositório (quando existe) e imagem ou GIF do funcionamento.
- **Experiências:** estágios, freelas, contribuições open source e eventos, com empresa, cargo, período e descrição. As mais recentes aparecem primeiro.
- **Contato:** ícones clicáveis (e-mail, WhatsApp, LinkedIn, GitHub) e formulário com nome, e-mail e mensagem. Os campos são validados antes do envio.
- **Responsividade:** layout adaptado a celular, tablet e desktop, com menu recolhível em telas pequenas.
- **Acessibilidade básica:** rótulos em todos os campos, foco visível, link para pular o menu e respeito à preferência de movimento reduzido.

## Tecnologias Utilizadas

- **Front-end:** React 19 e Vite 8
- **Roteamento:** React Router (`HashRouter`, para funcionar no GitHub Pages)
- **Formulários:** React Hook Form
- **E-mail:** EmailJS (`@emailjs/browser`)
- **Ícones:** React Icons
- **Estilo:** CSS puro com variáveis de cor, com tema claro e escuro
- **Hospedagem:** GitHub Pages, com deploy automático por GitHub Actions

## Dependências

Dependências de produção:

| Pacote | Função |
| --- | --- |
| `react`, `react-dom` | Biblioteca de interface |
| `react-router-dom` | Navegação entre as páginas |
| `react-hook-form` | Controle e validação do formulário |
| `@emailjs/browser` | Envio de e-mail pelo front-end |
| `react-icons` | Ícones (GitHub, LinkedIn, WhatsApp, e-mail) |

Dependências de desenvolvimento: `vite`, `@vitejs/plugin-react`, `oxlint`, `@types/react` e `@types/react-dom`.

## Arquitetura

O projeto é um site estático (SPA) sem back-end próprio:

1. O conteúdo (textos, projetos e experiências) fica em `src/data/content.js`, separado dos componentes.
2. As páginas leem esses dados e escolhem a versão em português ou inglês pelo `LanguageContext`.
3. O formulário envia a mensagem direto pelo EmailJS, sem servidor intermediário. Sem as chaves configuradas, ele abre o aplicativo de e-mail do visitante.
4. O comando de build gera arquivos estáticos em `dist/`, que o GitHub Pages publica.

## Instalação e Execução

### Pré-requisitos

- Node.js 20 ou superior (testado com Node 24)
- npm (vem com o Node.js)
- Git

### Instalação de Dependências

```bash
git clone https://github.com/joseulianadev/portfolio-react.git
cd portfolio-react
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

### Variáveis de Ambiente (envio de e-mail)

O formulário usa três variáveis do EmailJS. Para rodar localmente, crie um arquivo `.env` na raiz do projeto (ele não vai para o GitHub):

```bash
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

| Variável | Onde encontrar no EmailJS |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | Em *Email Services*, ID do serviço conectado |
| `VITE_EMAILJS_TEMPLATE_ID` | Em *Email Templates*, aba *Settings* do template |
| `VITE_EMAILJS_PUBLIC_KEY` | Em *Account → API keys* |

O template precisa usar as variáveis `{{from_name}}`, `{{reply_to}}` e `{{message}}`.

## Deploy

O site é publicado no **GitHub Pages** com o workflow `.github/workflows/deploy.yml`. A cada push na branch `main`, o GitHub Actions instala as dependências, gera o build e publica a pasta `dist/`.

Para configurar a publicação em um repositório novo:

1. Em *Settings → Pages*, escolha **GitHub Actions** como fonte.
2. Em *Settings → Secrets and variables → Actions*, crie os três segredos com os mesmos nomes das variáveis (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e `VITE_EMAILJS_PUBLIC_KEY`). O workflow passa esses valores para o build.
3. Faça um push na `main` e acompanhe a execução na aba *Actions*.

O site fica em `https://<usuario>.github.io/<nome-do-repositorio>/`. Como o roteamento usa `HashRouter`, as páginas têm endereços com `#`, por exemplo `/#/projetos`, e recarregar a página não gera erro 404.

## Estrutura de Pastas

```
portfolio-react/
├── .github/
│   └── workflows/
│       └── deploy.yml       # Build e deploy automático no GitHub Pages
├── public/
│   └── projects/            # Prints e GIFs dos projetos
├── src/
│   ├── components/          # Header, Footer e ContactForm
│   ├── context/             # LanguageContext (idioma PT/EN)
│   ├── data/
│   │   └── content.js       # Textos, projetos e experiências
│   ├── pages/               # Sobre, Projetos, Experiencias e Contato
│   ├── App.jsx              # Rotas e layout principal
│   ├── App.css              # Estilos de componentes e layout
│   ├── index.css            # Tokens de cor e estilos globais
│   └── main.jsx             # Ponto de entrada
├── index.html
├── vite.config.js           # Configuração do Vite (base relativa)
├── vercel.json              # Regras de rota, caso o site seja hospedado na Vercel
└── package.json
```

## Autor

**Jose Uliana**
GitHub: [joseulianadev](https://github.com/joseulianadev) · LinkedIn: [joseuliana](https://www.linkedin.com/in/joseuliana)

## Licença

Projeto acadêmico e de uso pessoal. Não há licença de código aberto definida.
