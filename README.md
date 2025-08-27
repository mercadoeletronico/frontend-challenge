# Front-end Challenge

## 📋 Sobre o Projeto
Uma página de detalhes de processo construída com Vue.js, consumindo dados de uma API externa. O projeto permite visualizar informações detalhadas de pedidos, incluindo status, dados do comprador, fornecedor e endereços relacionados.

## 🛠️ Tecnologias Utilizadas

- Vue.js 3 (Composition API)
- Vue Router (gerenciamento de rotas)
- Sass/SCSS (estilização)
- Vite (build tool)
- Axios (requisições HTTP)
- Vitest (testes unitários)

## 🎯 Funcionalidades

- Visualização de detalhes do pedido
- Loading state durante carregamento
- Tratamento de erros
- Layout responsivo
- Testes unitários

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Instalação e Execução

1. Clone o repositório
```bash
git clone https://github.com/Mateuss18/frontend-challenge.git
```

2. Acesse a pasta do projeto
```bash
cd frontend-challenge
```

3. Instale as dependências
```bash
npm install
# ou
yarn install
```

4. Inicie o servidor de desenvolvimento
```bash
npm run dev
# ou
yarn dev
```

5. Para criar a versão de produção
```bash
npm run build
# ou
yarn build
```

6. Para rodar os testes
```bash
npm test
# ou
yarn test
```

## 📁 Estrutura do Projeto

```
src/
├── assets/        # Arquivos estáticos (imagens, estilos)
├── components/    # Componentes reutilizáveis
├── composables/   # Composables do Vue
├── pages/         # Páginas da aplicação
└── router/        # Configuração de rotas

api/
└── orders/        # Endpoints relacionados a pedidos
    └── [id].js    # Endpoint para detalhes de um pedido específico
```

## 🧪 Testes

O projeto utiliza Vitest para testes unitários. Os testes cobrem:
- Componentes Vue
- Composables
- Lógica de negócio

## 📱 Acesse o Projeto
O projeto está disponível em: https://frontend-challenge-mateus-lopes.vercel.app/

## 👨‍💻 Autor

Feito por Mateus Lopes :)

[![LinkedIn](https://img.shields.io/badge/-Mateus_Lopes-blue?style=flat-square&logo=Linkedin&logoColor=white&link=https://www.linkedin.com/in/mateus--lopes/)](https://www.linkedin.com/in/mateus--lopes/)
