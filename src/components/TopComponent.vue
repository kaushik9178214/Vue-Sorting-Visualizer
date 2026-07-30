<template>
  <div>
    <MDBInput v-model="arraySize" label="Enter size of array"></MDBInput>
    <MDBBtn v-on:click="requestToGenerateArray">Generate Array</MDBBtn>
    <div v-if="array.length">Generated array:{{ array }}</div>
    <DropDownComponent />
    <MDBBtn>Start</MDBBtn>
  </div>
</template>

<script setup lang="ts">
import { MDBBtn, MDBInput } from "mdb-vue-ui-kit";
import DropDownComponent from "./DropDownComponent.vue";
defineProps<{
  array: number[];
}>();
const arraySize = defineModel<number>();
const emits = defineEmits<{
  (e: "generateArray"): void;
}>();
const requestToGenerateArray = (): void => {
  emits("generateArray");
};
</script>

<style scoped></style>
