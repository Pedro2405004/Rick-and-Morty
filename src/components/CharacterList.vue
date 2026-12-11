<template>
  <section class="character-grid" aria-label="Lista de personagens">
    <CharacterCard
      v-for="character in characters"
      :key="character.id"
      :character="character"
      @select="$emit('select', $event)"
    />
  </section>
</template>

<script>
import CharacterCard from './CharacterCard.vue'

export default {
  name: 'CharacterList',
  components: {
    CharacterCard
  },
  props: {
    characters: {
      type: Array,
      default: () => []
    }
  },
  emits: ['select']
}
</script>

<style scoped>
.character-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 22px;
  width: 100%;
}

@media (max-width: 520px) {
  .character-grid {
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 14px;
  }
}
</style>
