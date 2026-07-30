<template>
  <div
    class="border border-dark barCss bg-danger text-light"
    :style="{ '--varHeight': size, width: '40px' }"
  >
    {{ size }}
  </div>
</template>

<script setup lang="ts">
defineProps<{
  size: number;
}>();
</script>

<style scoped>
.barCss {
  height: calc(var(--varHeight) * 1px);
}
</style>
