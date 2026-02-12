import {defineStore} from "pinia";
import {ref} from "vue";
import {getUserInfo,changeUserInfo} from "@/api/user";

//用户token模块
export const UseUserStore = defineStore('big-user',()=>{

  //定义state getters actions
  const token = ref('')

  //设置token
  const setToken = (newToken)=>{
    token.value = newToken
  }

  //移除token
  const removeToken =()=>{
    token.value=''
  }

  //用户信息模块
  //获取用户信息，这里信息不全，只有用户名和密码
   const user = ref({})
   const getUser = async() =>{
   const res =  await getUserInfo(storeUserInfo.value)//获取请求参数
   user.value = res.data
   return user.value
  }

  //清除用户信息
  const clearUser = ()=>{
    user.value={}
  }


//存储用户名，密码信息
  const storeUserInfo = ref({})
  const setUserInfo = (userInfo)=>{
    storeUserInfo.value = userInfo
  }

  //修改用户信息
const changeInfor = async (UserInfor)=>{
  try{
    await changeUserInfo(UserInfor.value)
    ElMessage.success('修改成功')
  }
  catch(err){
    ElMessage.error('修改失败')
  }

}
  return{
    token,
    setToken,
    removeToken,
    user,
    getUser,
    clearUser,
    setUserInfo,
    changeInfor,
    storeUserInfo
  }
},
  {
    persist: true //持久化
  })