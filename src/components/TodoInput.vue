<script setup>
import { useTodoStore } from '@/stores/todoStore'
const store = useTodoStore()
</script>

<template>
  <div class="todo__input-container">
    <input
      class="todo__input"
      v-model="store.newTodo"
      @keyup.enter="store.addTodo"
      placeholder="新しいタスクを入力"
    />
    <button class="todo__button" @click="store.addTodo">追加</button>
  </div>
</template>
