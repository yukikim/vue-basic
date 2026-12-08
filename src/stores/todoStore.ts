import { defineStore } from 'pinia'
import { ref } from 'vue'

type Todo = {
  id: number
  title: string
  completed: boolean
}

export const useTodoStore = defineStore('todo', () => {
  const todos = ref<Todo[]>([])
  const isLoading = ref(false)
  const errorMessage = ref('')

  const fetchTodos = async () => {
    isLoading.value = true
    errorMessage.value = ''

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5')

      if (!response.ok) {
        throw new Error('データの取得に失敗しました。')
      }

      todos.value = await response.json()
    } catch (error) {
      const message = error instanceof Error ? error.message : '不明なエラーが発生しました。'
      errorMessage.value = message
    } finally {
      isLoading.value = false
    }
  }

  return {
    todos,
    isLoading,
    errorMessage,
    fetchTodos
  }
})
