<template>
  <main class="app-shell">
    <header class="hero">
      <p class="eyebrow">Rick and Morty</p>
      <h1>Portal de Personagens</h1>
      <p class="subtitle">Explore os habitantes de todas as dimensoes.</p>
    </header>

    <form class="search-panel" @submit.prevent="runSearch">
      <label class="search-field">
        <span>Nome do personagem</span>
        <input v-model="searchName" type="search" placeholder="Ex: Rick, Morty, Summer...">
      </label>

      <label class="season-field">
        <span>Temporada</span>
        <select v-model="selectedSeason">
          <option value="">Todas</option>
          <option v-for="season in 7" :key="season" :value="String(season)">
            Temporada {{ season }}
          </option>
        </select>
      </label>

      <button class="search-button" type="submit">Pesquisar</button>
      <button v-if="searchActive" class="clear-button" type="button" @click="clearSearch">Limpar</button>
    </form>

    <Loading v-if="isLoading" />

    <section v-else-if="errorMessage" class="state-panel error-panel" role="alert">
      <h2>Algo deu errado</h2>
      <p>{{ errorMessage }}</p>
      <button type="button" @click="loadCharacters(currentPage)">Tentar novamente</button>
    </section>

    <section v-else-if="characters.length === 0" class="state-panel">
      <h2>Nenhum personagem encontrado</h2>
      <p>Nao existem personagens nesta pagina.</p>
    </section>

    <template v-else>
      <HologramViewer
        :character="selectedCharacter"
        :index="selectedIndex"
        :total="characters.length"
        @previous="previousCharacter"
        @next="nextCharacter"
      />
      <CharacterList :characters="characters" @select="selectCharacter" />
      <Pagination
        v-if="!searchActive"
        :current-page="currentPage"
        :total-pages="totalPages"
        :has-previous="Boolean(pagination.prev)"
        :has-next="Boolean(pagination.next)"
        @previous="goToPreviousPage"
        @next="goToNextPage"
      />
    </template>
  </main>
</template>

<script>
import { getCharacters, searchCharacters } from './services/api'
import CharacterList from './components/CharacterList.vue'
import Pagination from './components/Pagination.vue'
import Loading from './components/Loading.vue'
import HologramViewer from './components/HologramViewer.vue'

export default {
  name: 'App',
  components: {
    CharacterList,
    Pagination,
    Loading,
    HologramViewer
  },
  data() {
    return {
      characters: [],
      pagination: {
        prev: null,
        next: null
      },
      currentPage: 1,
      totalPages: 1,
      isLoading: true,
      errorMessage: '',
      searchName: '',
      selectedSeason: '',
      searchActive: false,
      selectedIndex: 0
    }
  },
  created() {
    this.loadCharacters(1)
  },
  computed: {
    selectedCharacter() {
      return this.characters[this.selectedIndex] || null
    }
  },
  methods: {
    async loadCharacters(page) {
      this.isLoading = true
      this.errorMessage = ''

      try {
        const data = await getCharacters(page)
        this.characters = data.results
        this.pagination = {
          prev: data.info.prev,
          next: data.info.next
        }
        this.currentPage = page
        this.totalPages = data.info.pages
        this.selectedIndex = 0
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } catch (error) {
        this.characters = []
        this.errorMessage = error.message || 'Nao foi possivel acessar a API.'
      } finally {
        this.isLoading = false
      }
    },
    goToPreviousPage() {
      if (this.pagination.prev) {
        this.loadCharacters(this.currentPage - 1)
      }
    },
    goToNextPage() {
      if (this.pagination.next) {
        this.loadCharacters(this.currentPage + 1)
      }
    },
    async runSearch() {
      this.isLoading = true
      this.errorMessage = ''
      this.searchActive = Boolean(this.searchName.trim() || this.selectedSeason)

      try {
        const data = await searchCharacters(this.searchName.trim(), this.selectedSeason)
        this.characters = data.results
        this.pagination = {
          prev: data.info.prev,
          next: data.info.next
        }
        this.currentPage = 1
        this.totalPages = data.info.pages || 1
        this.selectedIndex = 0
      } catch (error) {
        this.characters = []
        this.errorMessage = error.message || 'Nao foi possivel realizar a pesquisa.'
      } finally {
        this.isLoading = false
      }
    },
    async clearSearch() {
      this.searchName = ''
      this.selectedSeason = ''
      this.searchActive = false
      await this.loadCharacters(1)
    },
    selectCharacter(character) {
      const index = this.characters.findIndex((item) => item.id === character.id)
      if (index >= 0) {
        this.selectedIndex = index
        document.querySelector('.hologram-viewer')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    },
    previousCharacter() {
      if (this.characters.length > 1) {
        this.selectedIndex = (this.selectedIndex - 1 + this.characters.length) % this.characters.length
      }
    },
    nextCharacter() {
      if (this.characters.length > 1) {
        this.selectedIndex = (this.selectedIndex + 1) % this.characters.length
      }
    }
  }
}
</script>

<style>
* {
  box-sizing: border-box;
}

html {
  background: #08131e;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background:
    radial-gradient(circle at 80% 10%, rgba(55, 145, 112, 0.15), transparent 28rem),
    linear-gradient(145deg, #071019 0%, #0b1d2b 100%);
  color: #eef6fa;
  font-family: Inter, "Segoe UI", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
}

button,
input {
  font: inherit;
}

.app-shell {
  width: min(1180px, calc(100% - 32px));
  margin: 0 auto;
  padding: 48px 0 60px;
}

.hero {
  margin-bottom: 32px;
  text-align: center;
}

.eyebrow {
  margin: 0 0 6px;
  color: #76e83d;
  font-size: 0.82rem;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.22em;
}

.hero h1 {
  margin: 0;
  font-size: clamp(2rem, 5vw, 4rem);
  line-height: 1;
  letter-spacing: -0.04em;
}

.subtitle {
  margin: 12px 0 0;
  color: #9fb1be;
}

.search-panel {
  display: grid;
  grid-template-columns: minmax(220px, 1fr) 180px auto auto;
  align-items: end;
  gap: 12px;
  margin-bottom: 26px;
  padding: 16px;
  border: 1px solid rgba(75, 202, 255, 0.18);
  border-radius: 16px;
  background: rgba(11, 35, 53, 0.86);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.18);
}

.search-field,
.season-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  color: #91b1c3;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.search-field input,
.season-field select {
  width: 100%;
  height: 46px;
  border: 1px solid rgba(112, 210, 244, 0.22);
  border-radius: 9px;
  outline: none;
  background: rgba(3, 18, 32, 0.88);
  color: #edfaff;
  padding: 0 13px;
  text-transform: none;
}

.search-field input:focus,
.season-field select:focus {
  border-color: #60cdec;
  box-shadow: 0 0 0 3px rgba(96, 205, 236, 0.1);
}

.search-button,
.clear-button {
  height: 46px;
  border-radius: 9px;
  border: 1px solid #76e83d;
  font-weight: 900;
  cursor: pointer;
}

.search-button {
  min-width: 110px;
  background: #76e83d;
  color: #09121a;
}

.clear-button {
  padding: 0 14px;
  background: transparent;
  color: #76e83d;
}

@media (max-width: 760px) {
  .search-panel {
    grid-template-columns: 1fr 1fr;
  }

  .search-field {
    grid-column: 1 / -1;
  }
}

@media (max-width: 480px) {
  .search-panel {
    grid-template-columns: 1fr;
  }

  .search-field {
    grid-column: auto;
  }

  .search-button,
  .clear-button {
    width: 100%;
  }
}

.state-panel {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  border: 1px solid rgba(118, 232, 61, 0.15);
  border-radius: 18px;
  background: rgba(13, 27, 42, 0.78);
  text-align: center;
}

.state-panel h2 {
  margin: 0 0 8px;
}

.state-panel p {
  margin: 0 0 20px;
  color: #aebdc8;
}

.state-panel button {
  padding: 12px 18px;
  border: 0;
  border-radius: 10px;
  background: #76e83d;
  color: #09121a;
  font-weight: 900;
  cursor: pointer;
}
</style>
