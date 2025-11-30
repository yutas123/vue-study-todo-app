<script setup>
// 必要な機能のインポート
import { ref, computed } from 'vue'  // リアクティブな状態管理のために必要
import { useTodoStore } from '@/stores/todoStore'  // Todoデータの状態管理
import { watchEffect } from 'vue'

// Pinia ストアのインスタンスを作成
const store = useTodoStore()

// フィルター状態の管理
const currentFilter = ref('all') // 'all', 'active', 'completed'

// フィルターされたTodoリストを取得
const filteredTodos = computed(() => {
  switch (currentFilter.value) {
    case 'active':
      console.log('未完了のTodo:', store.activeTodos);
      return store.activeTodos
    case 'completed':
      return store.completedTodos
    default:
      return store.todos
  }
})

watchEffect(() => {
  console.log('現在のfilteredTodos:', filteredTodos)
})

// 編集モードの状態管理
const editingTodoId = ref(null)  // 現在編集中のTodoのID
const editingText = ref('')      // 編集中のテキスト

/**
 * 編集モードを開始する関数
 * @param {Object} todo - 編集対象のTodoオブジェクト
 */
const startEdit = (todo) => {
  console.log(`tpdo : ${todo}`);
  editingTodoId.value = todo.id    // 編集対象のIDを設定
  editingText.value = todo.text    // 編集フィールドに現在のテキストを設定
}

/**
 * 編集内容を保存する関数
 * @param {number} todoId - 保存対象のTodoのID
 */
const saveEdit = (todoId) => {
  if (editingText.value.trim()) {  // 空白文字のみの場合は保存しない
    store.updateTodo(todoId, editingText.value.trim())
  }
  // 編集モードを終了
  editingTodoId.value = null
  editingText.value = ''
}

/**
 * 編集をキャンセルする関数
 * 編集モードを終了し、変更を破棄する
 */
const cancelEdit = () => {
  editingTodoId.value = null
  editingText.value = ''
}

// v-if練習用の状態管理
const isVisible = ref(false)  // 表示/非表示の状態
const count = ref(0)          // カウンター
</script>

<template>
  <!-- フィルターボタンと残りのタスク数 -->
  <div class="todo__filters">
    <div class="todo__remaining">
      残り: {{ store.activeTodos.length }}個
    </div>
    <button
      class="todo__filter-btn"
      :class="{ 'todo__filter-btn--active': currentFilter === 'all' }"
      @click="currentFilter = 'all'"
    >
      すべて
    </button>
    <button
      class="todo__filter-btn"
      :class="{ 'todo__filter-btn--active': currentFilter === 'active' }"
      @click="currentFilter = 'active'"
    >
      未完了
    </button>
    <button
      class="todo__filter-btn"
      :class="{ 'todo__filter-btn--active': currentFilter === 'completed' }"
      @click="currentFilter = 'completed'"
    >
      完了済み
    </button>
  </div>

  <!-- Todoリストのメインコンテナ -->
  <ul class="todo__list">
    <!-- 各Todoアイテムをループで表示 -->
    <li v-for="todo in filteredTodos"
        :key="todo.id"
        class="todo__item"
        :class="{ 'todo__item--completed': todo.completed }"
    >
      <!-- 完了状態を切り替えるチェックボックス -->
      <input
        type="checkbox"
        class="todo__checkbox"
        :checked="todo.completed"
        @change="store.toggleTodo(todo)"
      />
      <!-- 通常表示モード: テキストと編集ボタンを表示 -->
      <div v-if="editingTodoId !== todo.id" class="todo__text-container">
        <span class="todo__text">{{ todo.text }}</span>
        <!-- 編集ボタン: クリックで編集モードを開始 -->
        <div class="todo__button-container">
          <button class="todo__edit-button" @click="startEdit(todo)">
            ✎
          </button>
          <button class="todo__delete-button" @click="store.deleteTodo(todo.id)">
            ×
          </button>
        </div>
      </div>
      <!-- 編集モード: 入力フィールドを表示 -->
      <input
        v-else
        class="todo__edit-input"
        v-model="editingText"
        ref="editInput"
        @blur="saveEdit(todo.id)"
        @keyup.enter="saveEdit(todo.id)"
        @keyup.esc="cancelEdit"
      />
    </li>
  </ul>

  <!-- v-if練習セクション -->
  <div class="practice-section">
    <h3>v-if練習コーナー</h3>

    <!-- 基本的な表示/非表示の練習 -->
    <div class="practice-item">
      <h4>基本的な表示/非表示</h4>
      <button class="practice-button" @click="isVisible = !isVisible">
        {{ isVisible ? '非表示にする' : '表示する' }}
      </button>
      <div v-if="isVisible" class="practice-content">
        こんにちは！これはv-ifのデモです
      </div>
    </div>

    <!-- 条件による切り替えの練習 -->
    <div class="practice-item">
      <h4>条件による切り替え</h4>
      <button class="practice-button" @click="count++">
        カウントアップ (現在: {{ count }})
      </button>
      <div v-if="count > 5" class="practice-content practice-content--highlight">
        カウントが5を超えました！
      </div>
      <button class="practice-button practice-button--reset" @click="count = 0">
        リセット
      </button>
    </div>
  </div>
</template>

<style scoped>
.todo__filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  align-items: center;
}

.todo__remaining {
  margin-right: auto;
  color: #666;
  font-size: 0.9rem;
}

.todo__filter-btn {
  padding: 8px 16px;
  border: 1px solid #ddd;
  border-radius: 4px;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.todo__filter-btn:hover {
  background: #f5f5f5;
}

.todo__filter-btn--active {
  background: #4CAF50;
  color: white;
  border-color: #4CAF50;
}

.todo__filter-btn--active:hover {
  background: #45a049;
}

.todo__list {
  list-style: none;
  padding: 0;
}

.todo__item {
  display: flex;
  align-items: center;
  padding: 8px;
  border-bottom: 1px solid #eee;
}

.todo__checkbox {
  margin-right: 10px;
}

.todo__text-container {
  flex-grow: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.todo__text {
  flex-grow: 1;
}

.todo__button-container {
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: all 0.2s;
}

.todo__item:hover .todo__button-container {
  opacity: 1;
}

.todo__edit-button,
.todo__delete-button {
  border: none;
  background: none;
  cursor: pointer;
  font-size: 16px;
  padding: 4px 8px;
  border-radius: 4px;
  transition: all 0.2s;
}

.todo__edit-button {
  color: #666;
}

.todo__delete-button {
  color: #dc3545;
}

.todo__edit-button:hover {
  background-color: #f0f0f0;
  color: #333;
}

.todo__delete-button:hover {
  background-color: #ffebee;
  color: #c82333;
}

.todo__edit-input {
  flex-grow: 1;
  padding: 6px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin: 0 8px;
}

.todo__item--completed .todo__text {
  text-decoration: line-through;
  color: #999;
}

/* 練習セクションのスタイル */
.practice-section {
  margin-top: 2rem;
  padding: 1rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background-color: #f9f9f9;
}

.practice-section h3 {
  margin-top: 0;
  color: #333;
  font-size: 1.2rem;
}

.practice-item {
  margin: 1rem 0;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  background-color: white;
}

.practice-item h4 {
  margin-top: 0;
  color: #666;
  font-size: 1rem;
}

.practice-button {
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  background-color: #4CAF50;
  color: white;
  cursor: pointer;
  transition: background-color 0.2s;
}

.practice-button:hover {
  background-color: #45a049;
}

.practice-button--reset {
  background-color: #f44336;
  margin-left: 1rem;
}

.practice-button--reset:hover {
  background-color: #da190b;
}

.practice-content {
  margin-top: 1rem;
  padding: 1rem;
  border-radius: 4px;
  background-color: #e8f5e9;
  color: #2e7d32;
}

.practice-content--highlight {
  background-color: #fff3e0;
  color: #e65100;
  font-weight: bold;
}
</style>
