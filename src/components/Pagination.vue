<template>
  <nav class="pagination" aria-label="Paginacao dos personagens">
    <button
      type="button"
      :disabled="!hasPrevious"
      @click="$emit('previous')"
    >
      Anterior
    </button>

    <p>Pagina <strong>{{ currentPage }}</strong> de <strong>{{ totalPages }}</strong></p>

    <button
      type="button"
      :disabled="!hasNext"
      @click="$emit('next')"
    >
      Proxima
    </button>
  </nav>
</template>

<script>
export default {
  name: 'AppPagination',
  props: {
    currentPage: {
      type: Number,
      required: true
    },
    totalPages: {
      type: Number,
      required: true
    },
    hasPrevious: {
      type: Boolean,
      required: true
    },
    hasNext: {
      type: Boolean,
      required: true
    }
  },
  emits: ['previous', 'next']
}
</script>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  margin-top: 34px;
}

.pagination p {
  min-width: 150px;
  margin: 0;
  color: #b8c7d3;
  text-align: center;
}

.pagination strong {
  color: #76e83d;
}

button {
  min-width: 110px;
  min-height: 44px;
  border: 1px solid #76e83d;
  border-radius: 10px;
  background: #76e83d;
  color: #09121a;
  font-weight: 900;
  cursor: pointer;
  transition: 180ms ease;
}

button:hover:not(:disabled) {
  background: #9af56b;
  transform: translateY(-2px);
}

button:disabled {
  border-color: #40505d;
  background: #26343e;
  color: #7e8e99;
  cursor: not-allowed;
}

@media (max-width: 520px) {
  .pagination {
    flex-wrap: wrap;
  }

  .pagination p {
    order: -1;
    width: 100%;
  }

  button {
    flex: 1;
  }
}
</style>
