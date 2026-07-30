import { defineStore } from "pinia";
import { ref } from "vue";

export const useArrayStore = defineStore("arr", () => {
  const sizeOfArray = ref<number>(0);
  const array = ref<number[]>([]);
  const generateArray = () => {
    array.value = [];
    if (sizeOfArray) {
      for (let i = 0; i < sizeOfArray.value; i++) {
        const element = Math.floor(Math.random() * 100 + 1);
        array.value.push(element);
      }
    }
  };

  // QuickSort function — sorts an array in place
  const quickSort = (arr: number[], low = 0, high = arr.length - 1): void => {
    // Base condition: only sort if there are at least two elements
    if (low < high) {
      // Partition the array — place pivot in correct position
      const pivotIndex = partition(arr, low, high);

      // Recursively sort the left side (elements smaller than pivot)
      quickSort(arr, low, pivotIndex - 1);

      // Recursively sort the right side (elements greater than pivot)
      quickSort(arr, pivotIndex + 1, high);
    }
  };

  // Partition function — rearranges elements around a pivot
  const partition = (arr: number[], low: number, high: number): number => {
    // Choose the last element in the current range as pivot
    const pivot = arr[high]!;

    // 'i' keeps track of the boundary for elements smaller than the pivot
    // Initially set one position before the start (since no small elements yet)
    let i = low - 1;

    // Loop through the array section (excluding the pivot)
    for (let j = low; j < high; j++) {
      // If the current element is smaller than the pivot...
      if (pivot > arr[j]!) {
        // Step 1: Move the small-elements boundary one step right
        i++;

        // Step 2: Swap current element (arr[j]) with element at boundary (arr[i])
        // This puts the smaller element to the left side of the array
        const temp = arr[i]!;
        arr[i] = arr[j]!;
        arr[j] = temp;
      }
    }

    // After loop ends:
    // Place the pivot right after the last smaller element
    // Swap pivot (arr[high]) with element at position (i + 1)
    const temp = arr[i + 1]!;
    arr[i + 1] = arr[high]!;
    arr[high] = temp;

    // Return the pivot's correct index — it’s now in the right place
    return i + 1;
  };

  return {
    sizeOfArray,
    generateArray,
    array,
  };
});
