const API_BASE_URL = 'https://rickandmortyapi.com/api'

export async function getCharacters(page = 1) {
  const response = await fetch(`${API_BASE_URL}/character?page=${page}`)

  if (!response.ok) {
    throw new Error('Nao foi possivel carregar os personagens.')
  }

  return response.json()
}

export async function searchCharacters(name = '', season = '') {
  if (!name && !season) {
    return getCharacters(1)
  }

  let characters = []

  if (name) {
    let page = 1
    while (page) {
      const response = await fetch(`${API_BASE_URL}/character?name=${encodeURIComponent(name)}&page=${page}`)
      if (response.status === 404) {
        return { info: { count: 0, pages: 0, next: null, prev: null }, results: [] }
      }
      if (!response.ok) {
        throw new Error('Nao foi possivel pesquisar personagens.')
      }
      const data = await response.json()
      characters.push(...data.results)
      page = data.info.next ? page + 1 : null
    }
  } else {
    characters = null
  }

  if (season) {
    const seasonCode = `S${season.padStart(2, '0')}`
    let episodePage = 1
    let seasonCharacterUrls = new Set()
    let hasNextEpisodePage = true

    while (hasNextEpisodePage) {
      const response = await fetch(`${API_BASE_URL}/episode?page=${episodePage}`)
      if (!response.ok) {
        throw new Error('Nao foi possivel carregar os episodios.')
      }
      const data = await response.json()

      data.results
        .filter((episode) => episode.episode.startsWith(seasonCode))
        .forEach((episode) => {
          episode.characters.forEach((url) => seasonCharacterUrls.add(url))
        })

      hasNextEpisodePage = Boolean(data.info.next)
      episodePage += 1
    }

    if (!characters) {
      const characterIds = [...seasonCharacterUrls]
        .map((url) => url.split('/').pop())
        .filter(Boolean)

      characters = []
      for (let index = 0; index < characterIds.length; index += 20) {
        const chunk = characterIds.slice(index, index + 20)
        const response = await fetch(`${API_BASE_URL}/character/${chunk.join(',')}`)
        if (response.ok) {
          const data = await response.json()
          characters.push(...(Array.isArray(data) ? data : [data]))
        }
      }
    } else {
      characters = characters.filter((character) => seasonCharacterUrls.has(character.url))
    }
  }

  return {
    info: {
      count: characters.length,
      pages: 1,
      next: null,
      prev: null
    },
    results: characters
  }
}
