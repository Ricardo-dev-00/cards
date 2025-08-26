# CardProduto - EBAC Front-end Engineer

Este projeto foi desenvolvido como parte do módulo de CSS-in-JS do curso de Engenheiro Front-end da EBAC. O objetivo é refatorar os estilos de um componente React utilizando abordagens modernas de CSS-in-JS, como Styled Components ou Emotion, aplicando os conceitos das três aulas do módulo.

## Tecnologias Utilizadas
- React
- Vite
- Styled Components

## Sobre o Projeto
O projeto consiste em um componente de interface chamado **CardProduto**, que exibe:
- Imagem do produto
- Nome do produto
- Preço
- Botão "Adicionar ao carrinho" com cor dinâmica

Os estilos do componente são definidos diretamente no JavaScript, utilizando template literals e boas práticas de organização. O layout é responsivo, adaptando-se a diferentes tamanhos de tela.

## Como rodar o projeto
1. Instale as dependências:
	```bash
	npm install
	```
2. Inicie o servidor de desenvolvimento:
	```bash
	npm run dev
	```
3. Acesse `http://localhost:5173` no navegador para visualizar o CardProduto.

## Estrutura de Pastas
```
modulo_19/
├── src/
│   ├── App.jsx
│   ├── CardProduto.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Aprendizados
- Utilização de CSS-in-JS para encapsular estilos por componente
- Refatoração de estilos inline para Styled Components
- Criação de componentes React reutilizáveis e responsivos
- Aplicação de boas práticas de nomeação e organização

## Autor
Projeto desenvolvido para EBAC - Engenheiro Front-end
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
