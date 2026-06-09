import { createRouter, createWebHistory } from 'vue-router'
import ApiDemo from '../views/ApiDemo.vue'
import ElementDemo from '../views/ElementDemo.vue'
import EmpList from '../views/EmpList.vue'
import RouterDemo from '../views/RouterDemo.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: ApiDemo
  },
  {
    path: '/router-demo',
    name: 'RouterDemo',
    component: RouterDemo,
    redirect: '/router-demo/api-demo',  // 默认重定向到第一个子路由
    children: [
      {
        path: 'api-demo',
        name: 'ApiDemo-inner',
        component: ApiDemo
      },
      {
        path: 'element-demo',
        name: 'ElementDemo-inner',
        component: ElementDemo
      },
      {
        path: 'emp-list',
        name: 'EmpList-inner',
        component: EmpList
      }
    ]
  },
  {
    path: '/api-demo',
    name: 'ApiDemo',
    component: ApiDemo
  },
  {
    path: '/element-demo',
    name: 'ElementDemo',
    component: ElementDemo
  },
  {
    path: '/emp-list',
    name: 'EmpList',
    component: EmpList
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router