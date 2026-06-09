<!-- JS: 控制模板部分的数据和行为 -->
<script setup>
// import ApiDemo from "./views/ApiDemo.vue";
// import EmpList from "./views/EmpList.vue";
// import ElementDemo from "./views/ElementDemo.vue";
</script>

<!-- Template: 控制页面的结构 -->
<template>
  <!-- 导航栏 -->
  <nav>
    <router-link to="/router-demo">Router Demo</router-link> |
    <router-link to="/api-demo">API Demo</router-link> |
    <router-link to="/element-demo">Element Demo</router-link> |
    <router-link to="/emp-list">Emp List</router-link>
  </nav>

  <!-- 路由视图 -->
  <router-view />
</template>

<!-- CSS: 控制模板部分的样式 -->
<style scoped></style>
