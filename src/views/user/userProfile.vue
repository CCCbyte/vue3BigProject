<!-- 个人详情 -->
 <template>
  <pageContainer title="个人资料">
    <el-form
    :model="formData"
    >
      <el-form-item >
        <label>用户名</label>
        <el-input 
        v-model="formData.username"
        disabled>
      </el-input>
      </el-form-item>
      <el-form-item >
        <label>昵称</label>
        <el-input v-model="formData.nickname"></el-input>
      </el-form-item>
      <el-form-item >
        <label>密码</label>
        <el-input v-model="formData.password"></el-input>
      </el-form-item>
      <el-form-item >
        <label>邮箱地址</label>
        <el-input v-model="formData.email"></el-input>
      </el-form-item>
      <el-form-item>
        <el-button @click="changeInfor">修改提交</el-button>
      </el-form-item>
    </el-form>
  </pageContainer>
 </template>

 <script setup>
import pageContainer from '@/components/pageContainer.vue'
import { UseUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import { onMounted, ref } from 'vue'
const formData = ref({
  username: '',
  password: '',
  email: '',
  nickname:''
})

// 表单的副本  
const userStore = UseUserStore()

//获取用户信息
const getUserInfo = async () => {
  const data = await userStore.getUser()
  // 创建副本，避免直接修改 Pinia
  formData.value = {...data}
}

//修改用户信息提交
const changeInfor=()=>{
userStore.changeInfor(formData)
getUserInfo()
}
onMounted(() => {
  getUserInfo()
})

 </script>
 
 <style>
 .userInfo{
  display: flex;
 }
 .username .name{
  margin-left:500px ;
 }
 </style>