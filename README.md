# Vip's Fibra

Site institucional da Vip's Fibra — React + Vite + TypeScript + Tailwind, pré-renderizado por rota para SEO, hospedado como arquivos estáticos num Apache.

## Rodar localmente

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`.

## Mudar um preço, telefone ou link

Tudo que muda com frequência está em `src/data/`:

- `contacts.ts` — WhatsApp, 0800, e-mail, endereço, Instagram e as mensagens padrão dos CTAs.
- `links.ts` — Central do Assinante (SGP), teste de velocidade, Portal do Colaborador, TV Play.
- `internetPlans.ts` — os 6 planos de internet fibra (nome, velocidade, preço, benefícios).
- `mobilePlans.ts` — os 6 planos do Vip's Móvel (nome, franquia em GB, preço).
- `coverage.ts` — as localidades atendidas.
- `apps.ts` — apps em destaque e categorias do PlayHub.
- `homeOffer.ts` — o banner principal da home.

Nenhum componente deve ter número, preço ou URL externa escritos direto no código — se precisar mudar algo e não achar em `src/data/`, é sinal de que faltou centralizar.

## Build e deploy

```bash
npm run build
```

Isso gera o cliente, o bundle de SSR, roda o pré-render (`scripts/prerender.mjs`) e grava `dist/<rota>/index.html` para cada página, mais `dist/sitemap.xml` e `dist/robots.txt`. O conteúdo de `dist/` é o que vai para o Apache — ele já inclui `.htaccess`.

Para conferir o build antes de publicar:

```bash
npm run preview
```

## Rotas do site

| Rota | Conteúdo |
|---|---|
| `/` | Home |
| `/internet-fibra` | Planos de internet fibra |
| `/movel` | Planos de celular (Vip's Móvel) |
| `/vips-mais` | TV Play, apps PlayHub e DigiLivro |
| `/internet-rural` | Internet rural |
| `/cobertura` | Localidades atendidas |
| `/atendimento` | Canais de contato e acesso rápido |

Links antigos com âncora (`/#planos`, `/#cobertura`, `/#tvplay`, `/#apps`, `/#rural`, `/#contato`) redirecionam automaticamente para a rota nova equivalente.
