# Email-Based OTP Login System

Um sistema de login seguro que utiliza OTP (One-Time Password) enviado por
e-mail para autenticação, em vez de senhas tradicionais.

## Funcionalidades

- Autenticação por OTP enviado por e-mail
- Gerenciamento de sessões
- Interface moderna com Bootstrap e Bootstrap Icons
- Geração e validação segura de OTP
- Expiração do OTP em 5 minutos

## Pré-requisitos

- Node.js (v14 ou superior)
- npm (Node Package Manager)
- Conta Gmail para envio dos e-mails de OTP

## Configuração

1. Clone o repositório
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Crie um arquivo `.env` no diretório raiz com o seguinte conteúdo:

   ```
   PORT=3000
   EMAIL_USER=seu-email@gmail.com
   EMAIL_PASS=sua-senha-de-app
   ```

4. Para configurar o Gmail:
   - Ative a Verificação em Duas Etapas na sua Conta Google
   - Gere uma Senha de App para esta aplicação
   - Use a Senha de App gerada no arquivo `.env`

## Executando a Aplicação

Modo desenvolvimento:

```bash
npm run start:dev
```

Modo produção:

```bash
npm start
```

A aplicação estará disponível em `http://localhost:3000`

## Como Usar

1. Digite seu endereço de e-mail na página de login
2. Verifique seu e-mail para o OTP de 6 dígitos
3. Insira o OTP na página de verificação
4. Após a verificação, você será redirecionado para o painel
5. Clique no botão de logout para encerrar a sessão

## Notas de Segurança

- Os OTPs expiram após 5 minutos
- Cada OTP só pode ser usado uma vez
- Os dados de sessão são armazenados de forma segura
- Em produção, garanta que o HTTPS esteja habilitado
