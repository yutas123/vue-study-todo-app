<script setup>
import { useTodoStore } from '@/stores/todoStore'
const store = useTodoStore()
</script>

<template>
  <p class="todo__remaining">残りのタスク: {{ store.activeTodos.length }}個</p>
</template>
