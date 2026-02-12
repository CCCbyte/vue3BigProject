import { createRouter, createWebHistory } from 'vue-router'
import { UseUserStore } from '@/stores'
 
//createRouter创建路由实例
//history: createWebHistory
//Hash: createWebHashHistory 

//import.meta.env.BASE_URL 是vite中的环境变量，不写死
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [

     {
      path:'/layout',
      component:() => import('../views/layout/layout.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('../views/login/loginPage.vue')
      //登录&注册页面
    },
    {
      
      path: '/',
      name: 'home',
      component: () => import('../views/layout/layoutContainer.vue'),
      redirect: '/article/manage',
      children:[{
           //文章管理
          path: '/article/manage',
          name: 'articleManage',
          component: () => import('../views/article/articleManage.vue')
        },
        {
          //文章频道
          path:'/article/channel',
          name:'articleChannel',
          component:() => import('../views/article/articleChannel.vue')
        }
        ,{
          //个人资料
          path:'/user/profile',
          name:'userProfile',
          component:() => import('../views/user/userProfile.vue')
        }
      ]
    },

    {

    }
  ]
})

// 登陆访问拦截
//如果token不存在且访问的不是login界面，直接跳转到login页面
router.beforeEach((to)=>{
  const useUserStore = UseUserStore()
  if(!useUserStore.token && to.path !== '/login'){
    router.push('/login')
  }
})
export default router
