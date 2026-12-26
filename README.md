# UpMoney

Controle financeiro pessoal que calcula quanto dá para gastar em cada semana do mês.

No ar: https://upmoneymilitao.vercel.app

![Resumo do mês e controle da semana no UpMoney](docs/telas.jpg)

Foi feito para o celular. Os valores da imagem são inventados.

## O que faz

- A pessoa informa quanto recebeu no mês e quanto quer guardar.
- Gasto fixo, como aluguel, é marcado como pago. Gasto com meta, como mercado, tem um limite para o mês.
- O que sobra vira a categoria Livre, recalculada a cada mudança.
- O mês é dividido em quatro semanas, e o app mostra quanto ainda dá para gastar em cada uma.

## Feito com

Next.js 15 (App Router), TypeScript, Prisma, PostgreSQL, Better Auth, SWR, Zod e Tailwind CSS.

## Rodar

```bash
npm install
cp .env.example .env     # preencha o banco e os segredos
npx prisma migrate dev
npm run dev              # http://localhost:3000
```

## Onde está

| O quê | Onde |
|---|---|
| Tabelas | `prisma/schema.prisma` |
| Rotas da API | `src/app/api` |
| Regras do mês, das semanas e dos gastos | `src/services` |
| Telas | `src/components/2.0` |
