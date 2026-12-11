const API_BASE_URL = 'https://rickandmortyapi.com/api'

export async function getCharacters(page = 1) {
  const response = await fetch(`${API_BASE_URL}/character?page=${page}`)

  if (!response.ok) {
    throw new Error('Nao foi possivel carregar os personagens.')
  }

  return response.json()
}
