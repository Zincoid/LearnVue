// import './assets/main.css'  // 引入全局样式

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'


const app = createApp(App)  // 创建 Vue 应用实例 根组件是 App.vue
app.use(ElementPlus)  // 全局注册 ElementPlus 组件库
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)  // 全局注册 ElementPlus 图标组件
}
app.use(router)  // 使用路由器
app.mount('#app')  // 将根组件 App 挂载到 index.html 中的 #app 元素上
