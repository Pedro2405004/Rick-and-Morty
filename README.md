# Rick and Morty - Portal de Personagens

Aplicacao web desenvolvida em Vue.js 3 com a Vue CLI para consumir a API publica de Rick and Morty.

## Objetivo

Este projeto apresenta uma listagem dinamica de personagens, trabalhando componentes reutilizaveis, props, eventos, requisicoes HTTP, estados de interface, responsividade e paginacao.

## Tecnologias

- Vue.js 3
- Vue CLI
- JavaScript
- HTML5
- CSS3
- Fetch API

## Funcionalidades

- Consumo direto do endpoint `/api/character`
- Cards com fotografia, nome e localizacao atual
- Identificacao visual de status: Vivo, Morto ou Desconhecido
- Paginacao com botoes Anterior e Proxima
- Numeracao da pagina atual e do total de paginas
- Estados de carregamento, erro, lista vazia e sucesso
- Pesquisa por nome e filtragem por temporada
- Visualizador holografico inspirado na plataforma anexada
- Navegacao entre personagens um por vez
- Caracteristicas principais: especie, genero, origem, localizacao e episodios
- Layout responsivo em computadores, tablets e smartphones

## Integracao com a API

O projeto usa o endpoint principal:

`https://rickandmortyapi.com/api/character?page=1`

A configuracao das requisicoes esta centralizada em `src/services/api.js`. Os dados de paginacao sao obtidos a partir da propriedade `info`.

Documentacao oficial: https://rickandmortyapi.com/documentation/#rest

## Estrutura de pastas

```text
rickymorty/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CharacterCard.vue
│   │   ├── CharacterList.vue
│   │   ├── Pagination.vue
│   │   └── Loading.vue
│   ├── services/
│   │   └── api.js
│   ├── App.vue
│   └── main.js
├── package.json
└── README.md
```

## Instalacao

Na pasta do projeto, execute:

```bash
npm install
```

## Executar localmente

```bash
npm run serve
```

Depois, acesse o endereco exibido pelo Vue CLI, normalmente `http://localhost:8080`.

## Build de producao

```bash
npm run build
```

## Evidencias

Adicione neste espaco capturas de tela da aplicacao funcionando:

1. Tela inicial na pagina 1
2. Navegacao para a proxima pagina
3. Estado de carregamento
4. Layout responsivo
