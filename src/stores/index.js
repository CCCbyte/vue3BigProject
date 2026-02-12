import { createPinia } from 'pinia'
import persist from 'pinia-plugin-persistedstate'
const pinia =createPinia()
pinia.use(persist)
export default pinia

import {UseUserStore} from './modules/userInfo'
export {UseUserStore} 
