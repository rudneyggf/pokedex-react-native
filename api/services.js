const API_URL = "https://pokeapi.co/api/v2";
const SPRITES_URL = "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

export const GEN1_TOTAL = 151;
export const PAGE_SIZE = 30;

async function consultarPokemon(caminho, signal) {
  const resposta = await fetch(`${API_URL}/pokemon${caminho}`, { signal });

  if (!resposta.ok) {
    throw new Error(`Falha na consulta à PokéAPI (HTTP ${resposta.status})`);
  }

  return resposta.json();
}

export async function listarPokemon({ offset = 0, signal } = {}) {
  const limite = Math.min(PAGE_SIZE, Math.max(0, GEN1_TOTAL - offset));
  if (limite === 0) return [];

  const { results } = await consultarPokemon(`?limit=${limite}&offset=${offset}`, signal);

  return results.map(({ name, url }) => {
    const numero = Number(url.split("/").filter(Boolean).pop());
    return { numero, nome: name, sprite: `${SPRITES_URL}/${numero}.png` };
  });
}

export async function buscarDetalhes(id, signal) {
  const pokemon = await consultarPokemon(`/${id}`, signal);

  return {
    numero: pokemon.id,
    nome: pokemon.name,
    imagem: pokemon.sprites.other?.["official-artwork"]?.front_default || pokemon.sprites.front_default,
    tipos: pokemon.types.map(({ type }) => type.name),
    altura: pokemon.height / 10,
    peso: pokemon.weight / 10,
    habilidades: pokemon.abilities.map(({ ability }) => ability.name.replace("-", " ")),
    stats: pokemon.stats.map(({ stat, base_stat }) => ({ nome: stat.name, valor: base_stat })),
  };
}
