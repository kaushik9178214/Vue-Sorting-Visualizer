<template>
  <div>
    <TopComponent
      v-bind:array="store.array"
      v-model="store.sizeOfArray"
      v-on:generateArray="store.generateArray"
    />
  </div>
</template>

<script setup lang="ts">
import TopComponent from "../components/TopComponent.vue";
import { useArrayStore } from "../store/array-store";
const store = useArrayStore();
</script>

<style scoped></style>
