<template>
  <article class="character-card" role="button" tabindex="0" @click="$emit('select', character)" @keydown.enter="$emit('select', character)">
    <img :src="character.image" :alt="character.name" class="character-image">

    <div class="character-content">
      <h2>{{ character.name }}</h2>

      <p class="location">
        <span class="location-label">Localizacao atual</span>
        <strong>{{ character.location.name }}</strong>
      </p>

      <p class="status" :class="statusClass">
        <span class="status-dot" aria-hidden="true"></span>
        {{ statusLabel }}
      </p>

      <div class="traits">
        <span>{{ character.species }}</span>
        <span>{{ genderLabel }}</span>
        <span>{{ character.episode.length }} eps.</span>
      </div>

      <p class="origin">
        <span>Origem</span>
        <strong>{{ character.origin.name }}</strong>
      </p>
    </div>
  </article>
</template>

<script>
export default {
  name: 'CharacterCard',
  props: {
    character: {
      type: Object,
      required: true
    }
  },
  emits: ['select'],
  computed: {
    statusLabel() {
      const labels = {
        Alive: 'Vivo',
        Dead: 'Morto',
        unknown: 'Desconhecido'
      }
      return labels[this.character.status] || 'Desconhecido'
    },
    statusClass() {
      const classes = {
        Alive: 'status-alive',
        Dead: 'status-dead',
        unknown: 'status-unknown'
      }
      return classes[this.character.status] || 'status-unknown'
    },
    genderLabel() {
      const labels = {
        Female: 'Feminino',
        Male: 'Masculino',
        Genderless: 'Sem genero',
        unknown: 'Desconhecido'
      }
      return labels[this.character.gender] || this.character.gender
    }
  }
}
</script>

<style scoped>
.character-card {
  overflow: hidden;
  min-width: 0;
  background: rgba(13, 27, 42, 0.92);
  border: 1px solid rgba(118, 232, 61, 0.16);
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.22);
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
  cursor: pointer;
}

.character-card:hover {
  transform: translateY(-6px);
  border-color: rgba(118, 232, 61, 0.65);
  box-shadow: 0 22px 44px rgba(0, 0, 0, 0.38);
}

.character-image {
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-bottom: 1px solid rgba(118, 232, 61, 0.12);
}

.character-content {
  padding: 18px;
}

h2 {
  margin: 0 0 14px;
  overflow: hidden;
  color: #f7fbff;
  font-size: 1.22rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.location {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 58px;
  margin: 0 0 14px;
  color: #c4d1dc;
  line-height: 1.35;
}

.location-label {
  color: #7f96a8;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.location strong {
  color: #dce8ef;
  font-size: 0.95rem;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  padding: 7px 11px;
  border-radius: 999px;
  font-weight: 800;
  font-size: 0.82rem;
}

.status-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  box-shadow: 0 0 12px currentColor;
}

.status-alive {
  color: #76e83d;
  background: rgba(118, 232, 61, 0.1);
}

.status-alive .status-dot {
  background: #76e83d;
}

.status-dead {
  color: #ff5c5c;
  background: rgba(255, 92, 92, 0.1);
}

.status-dead .status-dot {
  background: #ff5c5c;
}

.status-unknown {
  color: #adb8c0;
  background: rgba(173, 184, 192, 0.11);
}

.status-unknown .status-dot {
  background: #adb8c0;
}

.traits {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 12px;
}

.traits span {
  padding: 5px 8px;
  border: 1px solid rgba(159, 195, 211, 0.16);
  border-radius: 7px;
  color: #bcd0dc;
  background: rgba(159, 195, 211, 0.06);
  font-size: 0.72rem;
}

.origin {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin: 12px 0 0;
  color: #9fb1be;
  font-size: 0.78rem;
}

.origin strong {
  color: #dce8ef;
  font-size: 0.86rem;
}
</style>
