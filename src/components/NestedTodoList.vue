<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useTodoStore } from '../stores/todoStore'

const todoStore = useTodoStore()
const { todos } = storeToRefs(todoStore)
</script>

<template>
  <div class="nested-container">
    <h3>ネストした子コンポーネント</h3>
    <p>Piniaストアの同じ状態を子コンポーネントでもそのまま利用できます。</p>

    <ul>
      <li v-for="todo in todos" :key="todo.id">
        {{ todo.title }}
      </li>
    </ul>
  </div>
</template>

<style scoped>
.nested-container {
  margin-top: 1rem;
  padding: 1rem;
  border: 1px solid #cfd8dc;
  border-radius: 0.5rem;
}
</style>
