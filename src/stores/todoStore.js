// stores/todoStore.js
import { defineStore } from 'pinia'
import axios from 'axios'

// JSONPlaceholderの無料APIを使用
const API_URL = 'https://jsonplaceholder.typicode.com/todos'

export const useTodoStore = defineStore('todos', {
  state: () => ({
    newTodo: '',
    todos: [],
  }),

  getters: {
    completedTodos: (state) => state.todos.filter((todo) => todo.completed),
    activeTodos: (state) => state.todos.filter((todo) => !todo.completed),
  },

  actions: {
    // 起動時にデータを取得
    async fetchTodos() {
      try {
        const response = await axios.get(API_URL)

        // APIからの応答を整形（最初の10件のみ使用）
        this.todos = response.data.slice(0, 10).map(todo => ({
          id: todo.id,
          text: todo.title,  // APIの形式に合わせて変更
          completed: todo.completed
        }))
      } catch (error) {
        console.error('Todo取得エラー:', error)
        // エラー時はデフォルトデータを使用
        this.todos = [
          { id: 1, text: '買い物に行く', completed: false },
          { id: 2, text: '本を読む', completed: false },
        ]
      }
    },

    async addTodo() {
      if (this.newTodo.trim()) {
        try {
          const response = await axios.post(API_URL, {
            title: this.newTodo,
            completed: false,
          })

          console.log(response);
          // APIからの応答を整形
          this.todos.push({
            id: response.data.id,
            text: this.newTodo,
            completed: false,
          })
          this.newTodo = ''
        } catch (error) {
          console.error('Todo追加エラー:', error)
        }
      }
    },

    async toggleTodo(todo) {
      try {
        await axios.patch(`${API_URL}/${todo.id}`, {
          completed: !todo.completed
        })
        todo.completed = !todo.completed
      } catch (error) {
        console.error('Todo更新エラー:', error)
      }
    },

    async updateTodo(todoId, newText) {
      try {
        await axios.patch(`${API_URL}/${todoId}`, {
          title: newText
        })
        const todo = this.todos.find(t => t.id === todoId)
        console.log('todo:', todo);
        if (todo) {
          todo.text = newText
        }
      } catch (error) {
        console.error('Todo編集エラー:', error)
      }
    },

    async deleteTodo(todoId) {
      try {
        await axios.delete(`${API_URL}/${todoId}`)
        const index = this.todos.findIndex(todo => todo.id === todoId)
        if (index !== -1) {
          this.todos.splice(index, 1)
        }
      } catch (error) {
        console.error('Todo削除エラー:', error)
      }
    },
  },
})
