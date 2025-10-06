# Ciclos Liderança - Ferramenta de Captura de Dados

Ferramenta web desenvolvida para o programa de mentoria **Ciclos Liderança**, focado em novos líderes e mulheres em posições de liderança.

## 📋 Sobre a Ferramenta

Esta aplicação web foi criada para otimizar o processo de triagem e personalização da mentoria Ciclos Liderança, servindo como:

1. **Formulário de Inscrição**: Interface amigável e responsiva para coleta de informações iniciais dos candidatos à mentoria.
2. **Painel Administrativo**: Visualização, gerenciamento e exportação das inscrições recebidas.

## 🚀 Funcionalidades

- Formulário de inscrição responsivo e intuitivo
- Validação de campos obrigatórios
- Armazenamento local das inscrições (localStorage)
- Painel administrativo para visualização das inscrições
- Exportação de dados para CSV
- Design moderno e profissional

## 📊 Dados Coletados

O formulário captura as seguintes informações dos candidatos:

- Nome completo
- E-mail
- Telefone
- Cargo atual
- Empresa
- Tempo na liderança (opções pré-definidas)
- Maior queixa/dificuldade atual na liderança (campo de texto livre)
- Maior desafio que espera superar com a mentoria (campo de texto livre)

## 🛠️ Tecnologias Utilizadas

- React
- JavaScript
- HTML5/CSS3
- Tailwind CSS
- Shadcn/UI (componentes)

## 🔧 Instalação e Uso

1. Clone este repositório:
```bash
git clone https://github.com/seu-usuario/ciclos-lideranca.git
cd ciclos-lideranca
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. Acesse a aplicação em `http://localhost:5173`

## 📱 Navegação

A aplicação possui duas visualizações principais:

- **Formulário de Inscrição**: Página inicial onde os candidatos preenchem seus dados
- **Painel Administrativo**: Acessível através do botão "Admin" no canto superior direito

## 🔄 Fluxo de Dados

1. O candidato preenche o formulário com suas informações
2. Ao enviar, os dados são armazenados no localStorage do navegador
3. Uma mensagem de confirmação é exibida ao candidato
4. Os administradores podem acessar o painel para visualizar todas as inscrições
5. Os dados podem ser exportados em formato CSV para análise externa

## 📦 Build para Produção

Para gerar a versão de produção:

```bash
npm run build
# ou
yarn build
# ou
pnpm build
```

Os arquivos serão gerados na pasta `dist`, prontos para serem hospedados em qualquer servidor web estático.

## 🔒 Privacidade e Segurança

- Os dados são armazenados apenas localmente no navegador do usuário
- Para implementação em produção, recomenda-se adicionar um backend para armazenamento seguro dos dados
- Certifique-se de estar em conformidade com a LGPD ao coletar e armazenar dados pessoais

## 📄 Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo LICENSE para detalhes.

---

Desenvolvido para o programa de mentoria Ciclos Liderança © 2025
