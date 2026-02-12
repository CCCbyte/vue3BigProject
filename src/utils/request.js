import axios from 'axios'
import { UseUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import router from '@/router'
const BASE_URL='https://m1.apifoxmock.com/m1/7808088-7555115-default'
const instance = axios.create({
  //1.基础地址，超时时间
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})
  
//请求拦截器
instance.interceptors.request.use(
  (config)=>{
  //携带Token
  const userStore = UseUserStore()
  if(userStore.token){
    config.headers.Authorization = userStore.token
  }
   return config
},
  (err) =>Promise.reject(err)
)

//响应拦截器
instance.interceptors.response.use(
  (res)=>{

    //判断是否请求成功
  if(res.status === 200){
    return res
  }
  //否则业务失败，给出错误提示
  ElMessage.error(res.data.Message || '服务异常')
  return Promise.reject(res.data)
},
  (err) =>{
    //?是可选链操作符，是 ES2020 的新特性
    //等同于err.response && err.response.status === 401
  if(err.response?.status === 401){
    ElMessage.error('请求过期，请重新登录')
    //token过期，跳转到登录页面
    router.push('/api/login')
  }

  ElMessage.error(err.response?.data?.Message || '服务异常')
  return Promise.reject(err)

} 
)


export default instance