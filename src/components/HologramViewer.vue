<template>
  <section v-if="character" class="hologram-viewer" aria-label="Visualizador holografico">
    <div class="viewer-panel">
      <button class="arrow arrow-left" type="button" :disabled="total <= 1" aria-label="Personagem anterior" @click="$emit('previous')">
        &#8249;
      </button>

      <div class="hologram-stage">
        <div class="beam"></div>
        <img class="hologram-character" :src="character.image" :alt="character.name">

        <div class="platform">
          <div class="platform-ring"></div>
        </div>
      </div>

      <button class="arrow arrow-right" type="button" :disabled="total <= 1" aria-label="Proximo personagem" @click="$emit('next')">
        &#8250;
      </button>

      <div class="character-info">
        <p class="signal">SIG // PERSONAGEM {{ index + 1 }} / {{ total }}</p>
        <h2>{{ character.name }}</h2>
        <div class="status-line">
          <span class="status-dot" :class="statusClass"></span>
          {{ statusLabel }}
        </div>
        <dl>
          <div><dt>Especie</dt><dd>{{ character.species }}</dd></div>
          <div><dt>Genero</dt><dd>{{ genderLabel }}</dd></div>
          <div><dt>Origem</dt><dd>{{ character.origin.name }}</dd></div>
          <div><dt>Localizacao</dt><dd>{{ character.location.name }}</dd></div>
          <div><dt>Episodios</dt><dd>{{ character.episode.length }}</dd></div>
        </dl>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'HologramViewer',
  props: {
    character: {
      type: Object,
      default: null
    },
    index: {
      type: Number,
      default: 0
    },
    total: {
      type: Number,
      default: 0
    }
  },
  emits: ['previous', 'next'],
  computed: {
    statusLabel() {
      return { Alive: 'Vivo', Dead: 'Morto', unknown: 'Desconhecido' }[this.character.status] || 'Desconhecido'
    },
    statusClass() {
      return {
        Alive: 'status-alive',
        Dead: 'status-dead',
        unknown: 'status-unknown'
      }[this.character.status] || 'status-unknown'
    },
    genderLabel() {
      return {
        Female: 'Feminino',
        Male: 'Masculino',
        Genderless: 'Sem genero',
        unknown: 'Desconhecido'
      }[this.character.gender] || this.character.gender
    }
  }
}
</script>

<style scoped>
.hologram-viewer {
  margin: 0 0 30px;
}

.viewer-panel {
  position: relative;
  display: grid;
  grid-template-columns: minmax(280px, 1.25fr) minmax(260px, 0.75fr);
  align-items: center;
  min-height: 430px;
  overflow: hidden;
  border: 1px solid rgba(71, 198, 255, 0.32);
  border-radius: 24px;
  background:
    linear-gradient(rgba(4, 24, 46, 0.25), rgba(2, 12, 28, 0.78)),
    url("../assets/hologram-platform.png") center 78% / cover no-repeat,
    #07162b;
  box-shadow: inset 0 0 60px rgba(41, 156, 255, 0.12), 0 24px 60px rgba(0, 0, 0, 0.32);
}

.viewer-panel::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(0deg, transparent 0 7px, rgba(80, 208, 255, 0.025) 8px 9px);
  pointer-events: none;
}

.hologram-stage {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  height: 390px;
  isolation: isolate;
}

.hologram-character {
  position: relative;
  z-index: 3;
  width: 255px;
  height: 255px;
  margin-bottom: 52px;
  border: 2px solid rgba(98, 223, 255, 0.7);
  border-radius: 50%;
  object-fit: cover;
  filter: sepia(10%) saturate(130%) hue-rotate(145deg) brightness(1.08) drop-shadow(0 0 20px rgba(63, 192, 255, 0.9));
  animation: hologram-flicker 3s infinite alternate;
  mix-blend-mode: screen;
}

.beam {
  position: absolute;
  z-index: 2;
  bottom: 74px;
  width: 290px;
  height: 280px;
  clip-path: polygon(30% 100%, 70% 100%, 100% 0, 0 0);
  background: linear-gradient(to bottom, transparent 4%, rgba(64, 199, 255, 0.24) 100%);
  filter: blur(5px);
}

.platform {
  position: absolute;
  z-index: 4;
  bottom: 34px;
  width: 330px;
  height: 70px;
  border: 1px solid rgba(92, 218, 255, 0.75);
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(66, 210, 255, 0.95) 0 12%, rgba(20, 111, 182, 0.8) 28%, rgba(8, 35, 70, 0.9) 62%);
  box-shadow: 0 0 28px rgba(54, 184, 255, 0.85), inset 0 0 18px rgba(116, 226, 255, 0.7);
}

.platform-ring {
  width: 74%;
  height: 48%;
  margin: 12px auto 0;
  border: 2px solid rgba(151, 231, 255, 0.8);
  border-radius: 50%;
}

.character-info {
  position: relative;
  z-index: 5;
  margin-right: 70px;
  padding: 28px;
  border-left: 2px solid rgba(75, 202, 255, 0.5);
  background: linear-gradient(90deg, rgba(4, 27, 48, 0.92), rgba(4, 27, 48, 0.58));
  backdrop-filter: blur(8px);
}

.signal {
  margin: 0 0 8px;
  color: #62cdf5;
  font-size: 0.68rem;
  font-weight: 900;
  letter-spacing: 0.16em;
}

.character-info h2 {
  margin: 0 0 12px;
  color: #effcff;
  font-size: clamp(1.5rem, 3vw, 2.4rem);
  line-height: 1;
}

.status-line {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 18px;
  font-weight: 800;
}

.status-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  box-shadow: 0 0 12px currentColor;
}

.status-alive { color: #76e83d; background: #76e83d; }
.status-dead { color: #ff5c5c; background: #ff5c5c; }
.status-unknown { color: #adb8c0; background: #adb8c0; }

dl {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin: 0;
}

dl div {
  min-width: 0;
}

dt {
  color: #69b2c9;
  font-size: 0.66rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

dd {
  margin: 3px 0 0;
  overflow: hidden;
  color: #d9f4ff;
  font-size: 0.84rem;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.arrow {
  position: absolute;
  z-index: 8;
  top: 50%;
  width: 48px;
  height: 48px;
  border: 1px solid rgba(99, 213, 255, 0.65);
  border-radius: 50%;
  background: rgba(4, 27, 48, 0.92);
  color: #75dfff;
  font-size: 2.2rem;
  line-height: 38px;
  cursor: pointer;
  transform: translateY(-50%);
}

.arrow:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.arrow-left { left: 18px; }
.arrow-right { right: 18px; }

@keyframes hologram-flicker {
  0%, 92%, 100% { opacity: 0.88; transform: translateY(0); }
  94% { opacity: 0.55; transform: translateY(-2px); }
  96% { opacity: 1; transform: translateY(1px); }
}

@media (max-width: 760px) {
  .viewer-panel {
    grid-template-columns: 1fr;
  }

  .hologram-stage {
    height: 330px;
  }

  .hologram-character {
    width: 220px;
    height: 220px;
  }

  .character-info {
    margin: -5px 18px 18px;
  }

  .arrow {
    top: 165px;
  }
}
</style>
