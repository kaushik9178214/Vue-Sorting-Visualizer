<template>
  <div><MainScreen /> <BarComponent :size="100" /></div>
</template>

<script setup lang="ts">
import BarComponent from "./components/BarComponent.vue";
import MainScreen from "./screens/MainScreen.vue";
</script>

<style scoped></style>
