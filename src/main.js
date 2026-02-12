import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import pinia from '@/stores/index.js'
import api from './api/user.js'
import '@/assets/main.scss'
import 'element-plus/dist/index.css'
import ElementPlus from 'element-plus'


//导入图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
const app = createApp(App)

// 全局注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}
app.config.globalProperties.$api = api
app.use(pinia)
app.use(router)
app.use(ElementPlus)
// app.use(ElementPlus, { size: 'small', zIndex: 3000 })//全局配置element-plus
app.mount('#app')
