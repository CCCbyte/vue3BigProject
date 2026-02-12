<!-- 登录&注册 -->
 <template>
   <div class="container">
     <div class="image">
       <img src="../../assets/login_bg.jpg" alt="" />
     </div>
     <div class="login">

      <!-- 登录功能 -->
       <!-- 表单校验
        1 el-form => :model="ruleForm" 绑定整个表单的数据 数据不能自己编，需要根据接口文档
        2 el-form => :rules="rules" 绑定校验规则
        3 el-input => 给表单元素绑定Form的子属性 => v-model="ruleForm.username"
        4 el-form-item => prop="username" 绑定校验规则
        5 自定义校验规则 validator 一定要返回callback 成功了也要返回callback()
        -->
      <el-form 
      :model="formModel" 
      :rules="rules"
      ref="form" 
      class="form"
      v-if="register"
      >
        <div>
        <h1>登录</h1>
        </div>
        <el-form-item prop="username">
          <el-input v-model="formModel.username" placeholder="请输入用户名" >
          <template #prefix>
          <el-icon>
          <User />
          </el-icon>
          </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="formModel.password" placeholder="请输入密码" type="password">
          <template #prefix>
          <el-icon>
          <Lock />
          </el-icon>
          </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-checkbox label="记住我" name="remember"></el-checkbox>
        </el-form-item>
        <el-form-item>
          <el-button @click="userLogin">登录</el-button>
        </el-form-item>
        <el-form-item>
        <el-link :underline="false" @click="changeRegister">点我注册</el-link>
        </el-form-item>
      </el-form>

      <el-form 
      :model="formRegister" 
      :rules="rules"
      ref="form" 
      class="form"
      v-else
      >
        <div>
        <h1>注册</h1>
        </div>
        <el-form-item prop="username">
          <!-- 这种插槽写法需要引用，且写在input里面 -->
          <!-- :prefix-icon="User"  -->
          <!--这个写法是全局注册之后  -->
          <!-- v-model绑定动态数据 -->
          <!-- 除了绑定数据，还要绑定规则 -->
          <el-input v-model="formRegister.username" placeholder="请输入用户名" >
          <template #prefix>
          <el-icon>
          <User />
          </el-icon>
          </template>
          </el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="formRegister.password" placeholder="请输入密码" type="password">
          <template #prefix>
          <el-icon>
          <Lock />
          </el-icon>
          </template>
          </el-input>
        </el-form-item >
        <el-form-item prop="repassword">
          <el-input v-model="formRegister.repassword" placeholder="请再次输入密码" type="password">
          <template #prefix>
          <el-icon>
          <Lock />
          </el-icon>
          </template>
          </el-input>
        </el-form-item>
        <el-form-item>
          <el-button @click="userRegister">注册</el-button>
        </el-form-item>
        <el-form-item>
        <el-link :underline="false" @click="changeRegister">点我登录</el-link>
        </el-form-item>
      </el-form>
     </div>
   </div>

 </template>
 
 <script setup>
 //表单校验
import { ref,watch } from 'vue'
import {userRegisterService , userLoginService} from '@/api/user.js'
import {UseUserStore} from '@/stores'
import {useRouter} from 'vue-router'
//用于切换登录/注册界面
let register = ref(false)

const vueRouter = useRouter()
//用于按下登录/注册按钮之后的表单检验
const form = ref(null)

 //登录时整个用于提交的表单数据
 const formModel =ref({
   username:'',
   password:'',
 })

 //用户注册时整个用于提交表单的数据
 const formRegister =ref({
    username:'',
    password:'',
    repassword:''
 })

 //整个表单的校验规则
 //规则设置完后要绑定元素
 const rules = {
  //还可以加正则表达式，或者去除用户名里面的括号
  username:[
    {required:true,message:'请输入用户名',trigger:'blur'},
    {min:3 ,max:10 ,message:'用户名必须是3-10位的字符',trigger:'blur' }
  ],
  password:[
    {required:true,message:'请输入密码',trigger:'blur'},
    //这里正则表达式提示用户不能输入空字符
    {pattern:/^\S{6,15}$/,message:'密码必须是6-15位的非空字符'}
  ],
  repassword:[
    {required:true,message:'请输入密码',trigger:'blur'},
    //这里正则表达式提示用户不能输入空字符
    {pattern:/^\S{6,15}$/,message:'密码必须是6-15位的非空字符'},
    {
      //自定义校验规则
      validator:(rule,value,callback) =>{
        //如果注册时，
        if(value!==formRegister.value.password){
          callback(new Error('两次输入的密码不一致'))
        }else{
          callback()
        }
      },trigger:'blur'
    }
  ]
 }

 //登录和注册页面的切换
 const changeRegister=()=>{
  register.value=!register.value
 }
 //登录/注册页切换的时候，清空表单内容
 watch(register, ()=> {
  formModel.value = {
   username:'',
   password:'',
  },
  formRegister.value = {
    username:'',
    password:'',
    repassword:''
  }
 }) 
 
 //注册之前预检查表单 -> 注册 -> 切换到登录
 const userRegister = async()=>{
  try{  await form.value.validate()
  const res = await userRegisterService(formRegister.value)
  const userStore = UseUserStore()
  userStore.setToken(res.token)
  userStore.setUserInfo(res.data)
  ElMessage({
    showClose: true,
    message: '注册成功！',
    type: 'success',
  })
  register.value= !register.value}
  catch(err){
    ElMessage({
      showClose: true,
      message: '注册失败！',
      type: 'error',
    })
  }
 }

 //用户登录
const userLogin = async () => {
  try {
    await form.value.validate()
    const res = await userLoginService(formModel.value)
    const userStore = UseUserStore()
    userStore.setToken(res.token)
    //存入用户登录信息
    console.log('res.data',res.data);
    userStore.setUserInfo(res.data)
    ElMessage({
      showClose: true,
      message: '登录成功！',
      type: 'success',
    })
    vueRouter.push('/')
  } catch (err) {
    ElMessage({
      showClose: true,
      message: '用户名或密码错误！',
      type: 'error',
    })

  }
}

 </script>
 
 <style>
 .container{
  display:flex;
  flex-direction: row;
  height:100vh;
 }
 .container .image {
  width:50%;
  height:100vh;
  overflow:hidden;
 }
 .container .login{
  width:50%;
  height:100vh;
  padding-left:40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
 }
  .container .image img{
  width:100%;
  height: 100vh;
  border-radius: 10px;
 }
 </style>