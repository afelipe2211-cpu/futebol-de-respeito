# Futebol de Respeito — MVP

Site-app para reservar e pagar vagas. O jogador só aparece como confirmado depois do webhook do Stripe confirmar o pagamento.

## Incluído
- Jogo aberto com data, local, preço e capacidade.
- Checkout Stripe em euros com métodos elegíveis, incluindo cartão e MB WAY quando ativado na conta.
- Confirmação automática por webhook.
- Lista pública de pagos e lista de espera.
- Banco Supabase com jogos e reservas.
- Layout responsivo para iPhone e Android.

## Instalação
1. Crie um projeto no Supabase.
2. Abra o SQL Editor e execute `supabase/schema.sql`.
3. Crie uma conta/projeto Stripe e ative os métodos de pagamento elegíveis.
4. Copie `.env.example` para `.env.local` e preencha as chaves.
5. Execute `npm install` e depois `npm run dev`.
6. No Stripe, crie um webhook apontando para `https://SEU-DOMINIO/api/stripe-webhook` e selecione `checkout.session.completed` e `checkout.session.expired`.
7. Copie o segredo do webhook para `STRIPE_WEBHOOK_SECRET`.

## Publicação
Pode ser publicado na Vercel. Depois, cadastre a URL pública em `NEXT_PUBLIC_SITE_URL` e no webhook Stripe.

## Observações importantes
- Nunca exponha `SUPABASE_SERVICE_ROLE_KEY` no navegador.
- A tela `/admin` ainda é demonstrativa. A administração imediata pode ser feita pelo Table Editor do Supabase.
- Antes de uso real, adicione autenticação Supabase ao painel administrativo, política de cancelamento e informações de privacidade.
