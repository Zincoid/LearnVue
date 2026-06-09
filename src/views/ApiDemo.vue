<script setup>
import { ref, onMounted } from 'vue'

// 响应式数据
const count = ref(0)

// 方法
function increment() {
  count.value++
}

// 钩子函数
onMounted(() => {
  console.log('组件挂载完成')
})
</script>

<template>
    <button @click="increment">Count: {{ count }}</button>
</template>

<style scoped>
</style>
