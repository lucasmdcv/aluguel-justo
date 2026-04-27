# 🏠 AluguelJusto

> Descubra se o aluguel que você está pagando (ou negociando) é justo para a região — com análise inteligente via IA.

![AluguelJusto Preview](https://img.shields.io/badge/Status-Live-brightgreen?style=flat-square)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=flat-square&logo=netlify)
![Tailwind](https://img.shields.io/badge/TailwindCSS-3-38B2AC?style=flat-square&logo=tailwind-css)

---

## ✨ O que é isso?

**AluguelJusto** é uma web app que analisa o valor de um aluguel com base em:

- 📍 Localização (via CEP, integrado com ViaCEP)
- 🏠 Características do imóvel (tipo, área, quartos, vagas, etc.)
- ✨ Comodidades presentes no imóvel
- 🤖 Análise de mercado via **Claude AI** (Anthropic)

O resultado mostra se o preço pedido está **abaixo, justo, acima ou muito acima** do mercado, com faixa de preços estimada, mediana da região e dicas práticas.

---

## 🖥️ Demo

**[→ Acessar o app ao vivo]([https://seu-projeto.netlify.app](https://aluguel-justo-example.netlify.app/))**

---

## 🧰 Stack

| Tecnologia | Uso |
|---|---|
| **React 18** | Interface do usuário |
| **Vite 5** | Build e dev server |
| **Tailwind CSS 3** | Estilização |
| **Netlify Functions** | Backend serverless (proxy da API) |
| **Claude AI (Anthropic)** | Análise de mercado via IA |
| **ViaCEP** | Busca de endereço por CEP |

---

## 🏗️ Arquitetura

```
aluguel-justo/
├── src/
│   ├── components/
│   │   ├── Header.jsx        # Cabeçalho com branding
│   │   ├── SearchForm.jsx    # Formulário principal
│   │   └── ResultCard.jsx    # Card de resultado visual
│   ├── App.jsx               # Componente raiz
│   ├── main.jsx              # Entry point
│   └── index.css             # Estilos globais + Tailwind
├── netlify/
│   └── functions/
│       └── estimate.js       # Serverless function → Anthropic API
├── netlify.toml              # Configuração Netlify
├── vite.config.js
└── tailwind.config.js
```

O frontend chama `/.netlify/functions/estimate` → a Netlify Function faz a requisição para a Anthropic API com a chave segura no servidor. **Nenhuma API key fica exposta no browser.**

---

## 🚀 Como rodar localmente

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- Conta na [Anthropic](https://www.anthropic.com) para obter uma API key

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/aluguel-justo.git
cd aluguel-justo
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` e adicione sua chave da Anthropic:

```env
ANTHROPIC_API_KEY=sk-ant-...
```

### 4. Instale a Netlify CLI (para rodar as Functions localmente)

```bash
npm install -g netlify-cli
```

### 5. Rode o projeto

```bash
netlify dev
```

O app estará disponível em `http://localhost:8888`.

> ⚠️ Use `netlify dev` (não `npm run dev`) para que as Netlify Functions funcionem localmente.

---

## ☁️ Deploy no Netlify

### Opção 1 — Deploy automático via GitHub (recomendado)

1. Faça o push do projeto para o GitHub
2. Acesse [netlify.com](https://netlify.com) e clique em **"Add new site" → "Import an existing project"**
3. Conecte ao seu repositório GitHub
4. As configurações de build já estão no `netlify.toml`, então clique em **Deploy**
5. Após o deploy, vá em **Site settings → Environment variables** e adicione:
   ```
   ANTHROPIC_API_KEY = sua_chave_aqui
   ```
6. Faça um novo deploy (ou o próximo push já vai usar a variável)

### Opção 2 — Deploy via CLI

```bash
netlify login
netlify init
netlify env:set ANTHROPIC_API_KEY sua_chave_aqui
netlify deploy --prod
```

---

## 🔐 Segurança

A chave da API Anthropic **nunca é exposta no frontend**. Toda comunicação com a API passa pela Netlify Function (`netlify/functions/estimate.js`), que roda no servidor e lê a chave a partir da variável de ambiente configurada no painel do Netlify.

```
Browser → /.netlify/functions/estimate → Anthropic API
              (server-side, API key segura)
```

---

## 📸 Screenshots

| Formulário | Resultado |
|---|---|
| _em breve_ | _em breve_ |

---

## 🤝 Contribuindo

PRs e issues são bem-vindos! Algumas ideias de melhoria:

- [ ] Histórico de pesquisas (localStorage)
- [ ] Comparar múltiplos imóveis lado a lado
- [ ] Gráfico histórico de preços por bairro
- [ ] Exportar relatório em PDF
- [ ] Dark/Light mode toggle

---

## 📄 Licença

MIT — use, modifique e distribua livremente.

---

Feito com ☕ por **[seu nome]** — [LinkedIn](https://linkedin.com) · [GitHub](https://github.com)
