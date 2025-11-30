<script setup>
import { useTodoStore } from '@/stores/todoStore'
import { onMounted } from 'vue'  // onMountedを追加
import TodoInput from './components/TodoInput.vue'
import TodoList from './components/TodoList.vue'
import TodoCounter from './components/TodoCounter.vue'

const store = useTodoStore()

// コンポーネントのマウント時にTodoデータを取得
onMounted(async () => {
  await store.fetchTodos()
})

</script>

<template>
  <div>
    <h1>Todoリスト</h1>
    <TodoInput />
    <TodoList />
    <TodoCounter />
  </div>
</template>
