<template>
  <div class="loading" role="status" aria-live="polite">
    <span class="spinner" aria-hidden="true"></span>
    <p>Carregando personagens...</p>
  </div>
</template>

<script>
export default {
  name: 'AppLoading'
}
</script>

<style scoped>
.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  color: #cbd8e1;
}

.spinner {
  width: 54px;
  height: 54px;
  border: 5px solid rgba(118, 232, 61, 0.16);
  border-top-color: #76e83d;
  border-radius: 50%;
  animation: spin 800ms linear infinite;
}

.loading p {
  margin-top: 16px;
  font-weight: 700;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
