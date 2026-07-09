# get-news

Agregador de notícias em Next.js com feeds RSS, busca no Google News e bookmarks locais.

## Funcionalidades (v1)

- Feed agregado de RSS (BBC World, Reuters, TechCrunch)
- Busca no Google News por termo (ex: "Max Maciel") — sem API key
- NewsAPI opcional com NEWSAPI_KEY
- Filtros por fonte, categoria e data
- Bookmarks persistidos no navegador (localStorage)
- Cache server-side com TTL configurável
- Refresh manual do cache

## Pré-requisitos

- Node.js 20+

## Instalação

```bash
npm install
cp .env.example .env.local
npm run dev
```

Acesse http://localhost:3000

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|----------|-------------|-----------|
| NEWSAPI_KEY | Não | Habilita fonte NewsAPI |
| NEWS_CACHE_TTL_MS | Não | TTL do cache em ms (padrão: 900000 = 15 min) |

## API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | /api/news | Artigos agregados (filtros: q, source, category, from, to) |
| POST | /api/news/refresh | Limpa cache e rebusca feeds |
| GET | /api/sources | Lista fontes habilitadas |
| GET | /api/search?q=... | Busca Google News (filtros: from, to, refresh=true) |

### Exemplo: buscar notícias sobre Max Maciel

```bash
curl "http://localhost:3000/api/search?q=Max%20Maciel"
```

## Busca no Google News

1. Digite o termo (ex: `Max Maciel` ou `Max Maciel deputado distrital`)
2. Pressione Enter ou clique em **Buscar**
3. Veja resultados do Google News (locale pt-BR)
4. **Limpar busca** volta ao feed RSS padrão
5. **Refresh** atualiza o cache da busca

## Adicionar nova fonte

1. Crie um adapter em `src/sources/` implementando `NewsSource`
2. Registre em `src/sources/index.ts`

## Scripts

```bash
npm run dev      # desenvolvimento
npm run build    # build produção
npm run start    # servidor produção
npm run lint     # lint
```

## Smoke test

1. Carregar feed na home (sem API key)
2. Clicar Refresh
3. Testar filtros de data/categoria
4. Buscar "Max Maciel" no Google News
5. Limpar busca e confirmar retorno ao RSS
6. Bookmarkar artigo, recarregar página, confirmar persistência

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- rss-parser

## Licença

Privado — uso pessoal.
