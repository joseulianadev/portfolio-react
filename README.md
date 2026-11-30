---

# 🏷️ Portfólio Profissional — Jose Uliana 👨‍💻

> [!NOTE]
> Site de portfólio pessoal, bilíngue (português e inglês), que reúne em um só lugar a trajetória, os projetos, as experiências e os canais de contato de um desenvolvedor front-end.

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        Este <b>portfólio</b> foi desenvolvido em <b>React + Vite</b> como Trabalho Prático da disciplina de <i>Desenvolvimento e Integração de Aplicações Web</i>. O site apresenta uma <i>seção Sobre Mim em português e inglês</i>, uma <i>linha do tempo de projetos</i> com imagens das aplicações em funcionamento, uma <i>lista de experiências</i> e uma <i>página de contato</i> com ícones clicáveis e formulário que envia e-mail pelo <b>EmailJS</b>. O site é <b>responsivo</b>, tem <b>tema claro e escuro</b> automático e está publicado gratuitamente no <b>GitHub Pages</b>, com deploy automático a cada push.
      </div>
    </td>
    <td>
      <div>
        <img src="docs/logo.svg" alt="Logo do Projeto" width="120px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Status do Projeto

[![Deploy no GitHub Pages](https://img.shields.io/github/actions/workflow/status/joseulianadev/portfolio-react/deploy.yml?branch=main&label=deploy)](https://github.com/joseulianadev/portfolio-react/actions/workflows/deploy.yml)
[![Versão](https://img.shields.io/badge/Versão-v1.0.0-blue)](https://github.com/joseulianadev/portfolio-react)
[![Licença](https://img.shields.io/badge/Licença-MIT-green)](#-licença)

![React](https://img.shields.io/badge/React-19.3.1-007ec6?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3.8-007ec6?style=for-the-badge&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-7.18.5-007ec6?style=for-the-badge&logo=reactrouter&logoColor=white)
![React Hook Form](https://img.shields.io/badge/React_Hook_Form-7.92.0-007ec6?style=for-the-badge&logo=reacthookform&logoColor=white)
![EmailJS](https://img.shields.io/badge/EmailJS-5.0.3-007ec6?style=for-the-badge&logo=maildotru&logoColor=white)
![GitHub last commit](https://img.shields.io/github/last-commit/joseulianadev/portfolio-react?style=for-the-badge&logo=clockify)

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
- [Instalação e Execução](#-instalação-e-execução)
  - [Pré-requisitos](#pré-requisitos)
  - [Variáveis de Ambiente](#-variáveis-de-ambiente)
  - [Instalação de Dependências](#-instalação-de-dependências)
  - [Como Executar a Aplicação](#-como-executar-a-aplicação)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
  - [Wireframes (média fidelidade)](#-wireframes-média-fidelidade)
  - [Aplicação Web](#-aplicação-web)
- [Testes](#-testes)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis
* 🌐 **Demo Online:** [Acesse a Aplicação Web](https://joseulianadev.github.io/portfolio-react/)
  > 💻 **Descrição:** Site em produção, hospedado gratuitamente no GitHub Pages.
* 📦 **Repositório:** [github.com/joseulianadev/portfolio-react](https://github.com/joseulianadev/portfolio-react)
  > 📚 **Descrição:** Código-fonte, histórico de commits e execuções do deploy (aba *Actions*).

---

## 📝 Sobre o Projeto

- **Por que ele existe:** para reunir em um único endereço público quem eu sou, o que já construí e como falar comigo, substituindo currículos soltos e links espalhados.
- **Qual problema ele resolve:** recrutadores e clientes conseguem, em poucos cliques, ver os projetos rodando, as tecnologias usadas e entrar em contato direto pelo próprio site.
- **Qual o contexto:** acadêmico, como Trabalho Prático 1 da disciplina de Desenvolvimento e Integração de Aplicações Web, e profissional, como portfólio de uso real.
- **Onde ele pode ser utilizado:** em candidaturas a vagas e estágios, propostas de freela, perfis do LinkedIn e do GitHub.

---

## ✨ Funcionalidades Principais

- 🌐 **Internacionalização (i18n):** todo o conteúdo em português e inglês, com troca pelo botão do cabeçalho. A escolha fica salva no navegador.
- 🗂️ **Linha do tempo de projetos:** projetos ordenados automaticamente do mais antigo ao mais recente, cada um com nome, descrição, tecnologias, link do repositório (quando público) e print da aplicação em funcionamento.
- 💼 **Experiências organizadas:** empresa ou instituição, cargo ou atividade, período e descrição, das mais recentes para as mais antigas.
- 📨 **Formulário de contato com envio de e-mail:** campos de nome, e-mail e mensagem, com validação antes do envio, integrados ao EmailJS.
- 🔗 **Ícones clicáveis:** e-mail, WhatsApp, LinkedIn e GitHub.
- 📱 **Design responsivo:** layout adaptado a celular, tablet e desktop, com menu recolhível em telas pequenas.
- 🌓 **Tema claro e escuro:** segue automaticamente a preferência do sistema do visitante.
- ♿ **Acessibilidade básica:** rótulos em todos os campos, foco visível, link para pular o menu e respeito à preferência de movimento reduzido.

---

## 🛠 Tecnologias Utilizadas

As seguintes ferramentas, frameworks e bibliotecas foram utilizados na construção deste projeto. Recomenda-se o uso das versões listadas (ou superiores) para garantir a compatibilidade.

### 💻 Front-end

* **Framework/Biblioteca:** React 19.3.1
* **Linguagem:** JavaScript (ES2022+) com JSX
* **Estilização:** CSS puro com variáveis de design (tokens de cor e tema claro/escuro)
* **Gerenciamento de Estado:** Context API (idioma) e estado local dos componentes
* **Roteamento:** React Router 7.18.5 (`HashRouter`)
* **Formulários e validação:** React Hook Form 7.92.0
* **Envio de e-mail:** EmailJS (`@emailjs/browser` 5.0.3)
* **Ícones:** React Icons 5.7.0
* **Build Tool:** Vite 8.3.8
* **Linter:** oxlint

### 🖥️ Back-end

* **Não se aplica.** O site é estático e não tem servidor próprio. O envio de e-mail é feito diretamente do navegador pelo serviço EmailJS.

### ⚙️ Infraestrutura & DevOps

* **Cloud:** GitHub Pages (hospedagem gratuita)
* **CI/CD:** GitHub Actions (build e deploy automático a cada push na branch `main`)
* **Segredos:** GitHub Actions Secrets (chaves do EmailJS)

### 📦 Dependências

| Pacote | Versão | Tipo | Função |
| --- | --- | --- | --- |
| `react` | 19.3.1 | produção | Biblioteca de interface |
| `react-dom` | 19.3.1 | produção | Renderização do React no navegador |
| `react-router-dom` | 7.18.5 | produção | Navegação entre as páginas |
| `react-hook-form` | 7.92.0 | produção | Controle e validação do formulário |
| `@emailjs/browser` | 5.0.3 | produção | Envio de e-mail pelo front-end |
| `react-icons` | 5.7.0 | produção | Ícones de e-mail, WhatsApp, LinkedIn e GitHub |
| `vite` | 8.3.8 | desenvolvimento | Servidor de desenvolvimento e build |
| `@vitejs/plugin-react` | 6.1.2 | desenvolvimento | Suporte a React e JSX no Vite |
| `oxlint` | 1.90.0 | desenvolvimento | Análise estática do código |
| `@types/react`, `@types/react-dom` | 19.3.0 | desenvolvimento | Tipos para o editor |

---

## 🏗 Arquitetura

O projeto é uma **SPA (Single Page Application)** estática, organizada em camadas simples:

```
Navegador
   │
   ├── main.jsx ──► HashRouter + LanguageProvider (idioma PT/EN)
   │                    │
   │                    └── App.jsx ──► Header · <Rotas> · Footer
   │                                      │
   │        ┌───────────────┬─────────────┼──────────────┬───────────────┐
   │      Sobre          Projetos     Experiencias       Contato
   │        └───────────────┴─────────────┴──────────────┘     │
   │                         │                                 │
   │                 src/data/content.js                 ContactForm
   │             (textos, projetos, experiências)              │
   │                                                    EmailJS (API externa)
   │                                                           │
   └───────────────────────────────────────────────────► E-mail do autor
```

1. **Dados separados da interface:** todo o conteúdo fica em `src/data/content.js`, com cada texto em `{ pt, en }`. Para atualizar o portfólio, basta editar esse arquivo.
2. **Idioma global:** o `LanguageContext` guarda o idioma atual e oferece a função `t()`, que escolhe a versão certa de cada texto.
3. **Roteamento por hash:** o `HashRouter` gera endereços como `/#/projetos`, que funcionam no GitHub Pages sem configuração extra no servidor.
4. **Formulário:** o `ContactForm` valida os campos com React Hook Form e envia pelo EmailJS. Sem as chaves configuradas, ele abre o aplicativo de e-mail do visitante.
5. **Build estático:** o Vite gera a pasta `dist/`, publicada pelo GitHub Actions no GitHub Pages.

---

## 🔧 Instalação e Execução

### Pré-requisitos

* **Node.js:** versão 20 ou superior (testado com Node 24)
* **npm:** instalado junto com o Node.js
* **Git:** para clonar o repositório

### 🔑 Variáveis de Ambiente

#### Front-end (React, Vite)

O formulário de contato usa três variáveis do EmailJS. Para rodar localmente, crie um arquivo `.env` na raiz do projeto. Ele está no `.gitignore` e não vai para o GitHub.

| Variável | Descrição | Onde encontrar no EmailJS |
| --- | --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | ID do serviço de e-mail conectado | *Email Services* |
| `VITE_EMAILJS_TEMPLATE_ID` | ID do template da mensagem | *Email Templates → Settings* |
| `VITE_EMAILJS_PUBLIC_KEY` | Chave pública da conta | *Account → API keys* |

```bash
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxx
```

O template do EmailJS precisa usar as variáveis `{{from_name}}`, `{{reply_to}}` e `{{message}}`.

#### Variáveis no GitHub Pages

No site publicado, as mesmas três variáveis ficam em *Settings → Secrets and variables → Actions* do repositório, com os mesmos nomes. O workflow de deploy passa esses valores para o build.

### 📦 Instalação de Dependências

```bash
git clone https://github.com/joseulianadev/portfolio-react.git
cd portfolio-react
npm install
```

### ⚡ Como Executar a Aplicação

```bash
npm run dev
```

Abra `http://localhost:5173` no navegador.

Outros comandos:

```bash
npm run build     # gera a versão de produção em dist/
npm run preview   # serve o build localmente para conferência
npm run lint      # verifica o código com oxlint
```

> [!NOTE]
> Banco de dados e Docker não se aplicam a este projeto, que é um site estático sem back-end.

---

## 🚀 Deploy

O deploy é automático, pelo workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). A cada push na branch `main`, o GitHub Actions:

1. instala as dependências com `npm ci`;
2. gera o build com `npm run build`, usando as chaves do EmailJS guardadas nos segredos do repositório;
3. publica a pasta `dist/` no GitHub Pages.

Para publicar em outro repositório:

1. Em *Settings → Pages*, escolha **GitHub Actions** como fonte.
2. Em *Settings → Secrets and variables → Actions*, crie os segredos `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e `VITE_EMAILJS_PUBLIC_KEY`.
3. Faça um push na `main` e acompanhe a execução na aba *Actions*.

O site fica em `https://<usuario>.github.io/<nome-do-repositorio>/`. O `vite.config.js` usa `base: './'`, então os arquivos funcionam em qualquer subpasta.

---

## 📂 Estrutura de Pastas

```
portfolio-react/
├── .github/
│   └── workflows/
│       └── deploy.yml          # ⚙️ Build e deploy automático no GitHub Pages
├── docs/
│   ├── logo.svg                # 🏷️ Logo usado no README
│   ├── wireframes/             # 🧩 Wireframes de média fidelidade das páginas
│   └── screenshots/            # 🎥 Prints do site para a seção Demonstração
├── public/
│   ├── favicon.svg             # Ícone da aba do navegador
│   └── projects/               # 🖼️ Prints dos projetos exibidos na timeline
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx     # 📨 Formulário com validação e envio pelo EmailJS
│   │   ├── Footer.jsx          # Rodapé com links sociais
│   │   └── Header.jsx          # Menu de navegação e troca de idioma
│   ├── context/
│   │   └── LanguageContext.jsx # 🌐 Idioma atual (PT/EN) e função t()
│   ├── data/
│   │   └── content.js          # 📝 Textos, projetos e experiências
│   ├── pages/
│   │   ├── Sobre.jsx           # Sobre Mim
│   │   ├── Projetos.jsx        # Linha do tempo de projetos
│   │   ├── Experiencias.jsx    # Experiências
│   │   └── Contato.jsx         # Contato
│   ├── App.jsx                 # Rotas e layout principal
│   ├── App.css                 # Estilos de componentes e layout
│   ├── index.css               # 🎨 Tokens de cor, tema e estilos globais
│   └── main.jsx                # Ponto de entrada
├── index.html
├── vite.config.js              # Configuração do Vite
├── vercel.json                 # Regras de rota, caso o site seja hospedado na Vercel
├── LICENSE
└── package.json
```

---

## 🎥 Demonstração

### 🧩 Wireframes (média fidelidade)

Wireframes feitos antes da implementação, em escala de cinza, com o layout de cada página, os componentes e anotações de comportamento. Os arquivos ficam em [`docs/wireframes/`](docs/wireframes/).

| Sobre Mim | Projetos |
| :---: | :---: |
| <img src="docs/wireframes/01-sobre-mim.svg" alt="Wireframe da página Sobre Mim" width="400px"> | <img src="docs/wireframes/02-projetos.svg" alt="Wireframe da página Projetos" width="400px"> |
| **Experiências** | **Contato** |
| <img src="docs/wireframes/03-experiencias.svg" alt="Wireframe da página Experiências" width="400px"> | <img src="docs/wireframes/04-contato.svg" alt="Wireframe da página Contato" width="400px"> |

| Celular: Sobre Mim, menu aberto e Contato |
| :---: |
| <img src="docs/wireframes/05-mobile.svg" alt="Wireframes da versão para celular" width="820px"> |

### 🌐 Aplicação Web

| Tela | Captura de Tela |
| :---: | :---: |
| **Sobre Mim** | **Projetos** |
| <img src="docs/screenshots/sobre.png" alt="Página Sobre Mim" width="400px"> | <img src="docs/screenshots/projetos.png" alt="Página Projetos" width="400px"> |
| **Experiências** | **Contato** |
| <img src="docs/screenshots/experiencias.png" alt="Página Experiências" width="400px"> | <img src="docs/screenshots/contato.png" alt="Página Contato" width="400px"> |

---

## 🧪 Testes

O projeto não tem testes automatizados. A verificação é feita por:

```bash
npm run lint    # análise estática com oxlint
npm run build   # garante que o projeto compila sem erros
```

O build também roda no GitHub Actions a cada push, antes de cada deploy.

---

## 🔗 Documentações utilizadas

* 📖 **Biblioteca (Front-end):** [Documentação Oficial do **React**](https://react.dev/reference/react)
* 📖 **Build Tool:** [Guia de Configuração do **Vite**](https://vite.dev/config/)
* 📖 **Roteamento:** [Documentação do **React Router**](https://reactrouter.com/)
* 📖 **Formulários:** [Documentação do **React Hook Form**](https://react-hook-form.com/)
* 📖 **E-mail:** [Documentação do **EmailJS**](https://www.emailjs.com/docs/)
* 📖 **Hospedagem:** [Documentação do **GitHub Pages**](https://docs.github.com/pages)
* 📖 **Deploy:** [Publicar no GitHub Pages com **GitHub Actions**](https://docs.github.com/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

---

## 👥 Autores

| 👤 Nome | 🖼️ Foto | :octocat: GitHub | 💼 LinkedIn | 📤 Gmail |
|---------|----------|-----------------|-------------|-----------|
| Jose Uliana | <div align="center"><img src="https://github.com/joseulianadev.png" width="70px" height="70px"></div> | <div align="center"><a href="https://github.com/joseulianadev"><img src="https://joaopauloaramuni.github.io/image/github6.png" width="50px" height="50px"></a></div> | <div align="center"><a href="https://www.linkedin.com/in/joseuliana"><img src="https://joaopauloaramuni.github.io/image/linkedin2.png" width="50px" height="50px"></a></div> | <div align="center"><a href="mailto:ulianajosee@gmail.com"><img src="https://joaopauloaramuni.github.io/image/gmail3.png" width="50px" height="50px"></a></div> |

---

## 🤝 Contribuição

1. Faça um `fork` do projeto.
2. Crie uma branch para sua alteração (`git checkout -b feature/minha-alteracao`).
3. Faça o commit das mudanças (`git commit -m 'feat: adiciona nova seção'`), seguindo o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/).
4. Faça o `push` para a branch (`git push origin feature/minha-alteracao`).
5. Abra um **Pull Request (PR)**.

---

## 🙏 Agradecimentos

* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni) — pela proposta do trabalho e pelo template de README usado neste repositório.

---

## 📄 Licença

Este projeto é distribuído sob a **[Licença MIT](LICENSE)**.

---
