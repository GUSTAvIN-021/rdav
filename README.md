# RDAV — Loja dos Jovens e Adolescentes

Loja online dos jovens e adolescentes da igreja, para vender camisas e produtos das campanhas, congressos e eventos.

O cliente monta o carrinho, preenche nome e WhatsApp e confirma o pedido por mensagem no WhatsApp. O pedido também fica salvo no Supabase, e a liderança acompanha tudo pela página `/admin`.

## Como funciona

1. O cliente escolhe o produto, o modelo (T-Shirt, Oversized, Babylook), o tamanho e a quantidade.
2. No checkout, informa nome, WhatsApp e observações.
3. O pedido é salvo no Supabase com o status **Novo**.
4. O cliente toca em **Confirmar pelo WhatsApp** e a mensagem com o pedido completo vai para o número da loja.
5. A liderança acompanha em `/admin` e muda o status para **Pago**, **Entregue** ou **Cancelado**.

Se o Supabase estiver fora do ar ou não configurado, a loja continua funcionando: o pedido só não fica salvo e segue apenas pelo WhatsApp.

## Painel da liderança (`/admin`)

- Login com e-mail e senha (só para e-mails cadastrados como administradores).
- Números gerais: pedidos, aguardando pagamento, total vendido e total recebido.
- Lista de pedidos com busca por nome, número ou WhatsApp, filtro por status e link para o WhatsApp do cliente.
- **Resumo para produção:** soma das peças por camisa, modelo e tamanho, para encomendar no fornecedor. Pedidos cancelados não entram na conta.

## Tarefas do dia a dia

### Trocar o número de WhatsApp que recebe os pedidos

Edite `src/config.js`:

```js
whatsappNumber: "5521999999999", // 55 + DDD + número, só dígitos
```

### Adicionar ou alterar produtos

1. Coloque a foto em `src/assets/`.
2. Edite `src/services/products.js`: importe a foto no topo e copie um dos produtos da lista, trocando `id` (um número que ainda não foi usado), `name`, `campaign`, `image` e os modelos, preços e tamanhos em `variants`.

Para um produto sem modelos e tamanhos (por exemplo, um boné), troque `variants` por `price: 30`.

### Dar acesso ao painel para outra pessoa

No Supabase:

1. **Authentication → Users → Add user → Create new user**: e-mail, senha e marque **Auto Confirm User**.
2. **SQL Editor**: rode, com o e-mail da pessoa:

   ```sql
   insert into public.admins (email) values ('email-da-pessoa@gmail.com');
   ```

Para tirar o acesso:

```sql
delete from public.admins where email = 'email-da-pessoa@gmail.com';
```

### Ver os pedidos direto no banco

No Supabase, **Table Editor → orders**.

## Configuração do zero

### 1. Supabase

1. Crie um projeto em [supabase.com](https://supabase.com) (região **South America (São Paulo)**).
2. No **SQL Editor**, cole e rode o arquivo [`supabase/schema.sql`](supabase/schema.sql). Ele cria as tabelas `orders` e `admins` e as regras de segurança, e pode ser rodado de novo sem problema.
3. Cadastre pelo menos um administrador (veja acima).
4. Recomendado: desligue **Authentication → Sign In / Providers → Allow new users to sign up**.

### 2. Netlify

O site é publicado automaticamente pelo Netlify a cada mudança no branch `main`. As configurações de build e de rotas estão em `netlify.toml`.

Em **Site configuration → Environment variables**, crie (sem marcar "Contains secret values"):

| Variável | Onde pegar |
|---|---|
| `VITE_SUPABASE_URL` | Supabase → Project Settings → API (Project URL) |
| `VITE_SUPABASE_ANON_KEY` | Supabase → Project Settings → API Keys (chave **Publishable** ou **anon**) |

Nunca use a chave **secret** ou **service_role**: ela dá acesso total ao banco.

Depois de criar ou mudar as variáveis, publique de novo em **Deploys → Trigger deploy → Deploy site**.

### 3. Rodar no computador

Precisa do [Node.js](https://nodejs.org) 20 ou mais novo.

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto (ele não vai para o GitHub):

```
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-publishable
```

```bash
npm run dev
```

O site abre em `http://localhost:5173`.

Outros comandos:

- `npm run build`: gera a versão de produção na pasta `dist`.
- `npm run lint`: verifica erros no código.

## Segurança

- Qualquer visitante pode **criar** um pedido, mas não consegue ver pedidos de outras pessoas.
- Só os e-mails da tabela `admins` veem e alteram pedidos.
- O total do pedido é calculado no navegador do cliente: na hora de confirmar o pagamento, confira os itens com os preços.

## Estrutura do projeto

```
src/
  config.js              número do WhatsApp e formatação de preço
  services/products.js   catálogo de produtos
  services/orderService.js  salvar pedidos e montar a mensagem do WhatsApp
  contexts/CartContext.jsx  carrinho (fica salvo no navegador)
  lib/supabase.js        conexão com o Supabase
  pages/                 páginas: Home, Loja, Produto, Carrinho, Checkout, PedidoSucesso, Admin
  components/            Header, Footer, ProductCard
  styles/                arquivos CSS
supabase/schema.sql      estrutura do banco de dados
netlify.toml             configuração do Netlify
```

Feito com React, Vite, React Router, Supabase e Netlify.
