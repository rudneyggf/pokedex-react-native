# pokedex-react-native
Projeto número 01 da etapa 3 da disciplina de programação para dispositivos móveis.

## Executar o app

```sh
npm ci
npm run web
```

Para abrir o Expo no celular, use `npm start`.

## Onde fica cada parte

| Arquivo | Responsabilidade |
| --- | --- |
| `src/app/_layout.js` | Barra inferior com as abas Início, Lista e Sobre |
| `src/app/index.js` | Tela inicial e carrossel dos parceiros de Kanto |
| `src/app/pokemon/_layout.js` | Pilha de navegação da lista e dos detalhes |
| `src/app/pokemon/index.js` | Lista com `FlatList` e paginação |
| `src/app/pokemon/[id].js` | Detalhes do Pokémon indicado pela rota |
| `src/app/sobre.js` | Informações sobre a PokéAPI e integrantes |
| `api/services.js` | Consultas e adaptação dos dados da PokéAPI |

A lista envia o número do Pokémon para a rota `/pokemon/[id]`. A tela de detalhes consulta a PokéAPI com esse número. A página Sobre descreve os endpoints usados.
