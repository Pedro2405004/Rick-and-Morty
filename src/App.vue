<template>
  <main class="app-shell">
    <header class="hero">
      <p class="eyebrow">Rick and Morty</p>
      <h1>Portal de Personagens</h1>
      <p class="subtitle">Explore os habitantes de todas as dimensoes.</p>
    </header>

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
      <CharacterList :characters="characters" />
      <Pagination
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
import { getCharacters } from './services/api'
import CharacterList from './components/CharacterList.vue'
import Pagination from './components/Pagination.vue'
import Loading from './components/Loading.vue'

export default {
  name: 'App',
  components: {
    CharacterList,
    Pagination,
    Loading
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
      errorMessage: ''
    }
  },
  created() {
    this.loadCharacters(1)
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
