<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useTodoStore } from '../stores/todoStore'
import NestedTodoList from './NestedTodoList.vue'

const todoStore = useTodoStore()
const { todos, isLoading, errorMessage } = storeToRefs(todoStore)

onMounted(() => {
  if (todos.value.length === 0) {
    todoStore.fetchTodos()
  }
})
</script>

<template>
  <section class="pinia-example">
    <h2>Pinia + APIデータ取得の例</h2>
    <button @click="todoStore.fetchTodos">再取得</button>

    <p v-if="isLoading">読み込み中...</p>
    <p v-else-if="errorMessage">{{ errorMessage }}</p>

    <ul v-else>
      <li v-for="todo in todos" :key="todo.id">
        <input type="checkbox" :checked="todo.completed" disabled />
        {{ todo.title }}
      </li>
    </ul>

    <NestedTodoList />
  </section>
</template>

<style scoped>
.pinia-example {
  margin-top: 2rem;
  padding: 1rem;
  border: 1px solid #90caf9;
  border-radius: 0.5rem;
}

button {
  margin-bottom: 1rem;
}

ul {
  margin: 0;
  padding-left: 1.2rem;
}
</style>
