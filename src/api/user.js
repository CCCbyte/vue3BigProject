import request from '@/utils/request'
const UserInfoList = [
  {
    username: '张三333',
    password: '123456',
    nickname: '小张同学',
    email: '123456@qq.com',
  },
  {
    username: '李四444',
    password: 'abc123',
    nickname: '程序猿阿四',
    email: 'lisi@qq.com',
  },
  {
    username: '王五555',
    password: 'wangwu888',
    nickname: '摸鱼小能手',
    email: 'wangwu@qq.com',
  },
  {
    username: '赵六666',
    password: 'zhaoliu666',
    nickname: '咖啡续命中',
    email: 'zhaoliu@qq.com',
  },
  {
    username: '孙七777',
    password: 'sunqi777',
    nickname: '周末不加班',
    email: 'sunqi@qq.com',
  },
  {
    username: '周八888',
    password: 'zhouba888',
    nickname: '前端小菜鸟',
    email: 'zhouba@qq.com',
  },
  {
    username: '吴九999',
    password: 'wujiu999',
    nickname: 'Bug制造机',
    email: 'wujiu@qq.com',
  },
  {
    username: '郑十101010',
    password: 'zhengshi1010',
    nickname: '代码搬运工',
    email: 'zhengshi@qq.com',
  },
  {
    username: '钱十一111111',
    password: 'qian111',
    nickname: '深夜改Bug',
    email: 'qian11@qq.com',
  },
  {
    username: '冯十二',
    password: 'feng1212',
    nickname: '努力找工作',
    email: 'feng12@qq.com',
  }
]

//用户注册
export const userRegisterService = ( userInfo ) => {
    return Promise.resolve({
        code: 200,
        message: '注册成功',
        data: UserInfoList.push(userInfo),
        token: createToken(userInfo)
    })
}

//创建token函数
export const createToken = (userInfo) => {
    return 'token' + userInfo.password
}
//用户登录
export const userLoginService =( userInfo ) => {
    return new Promise((resolve,reject)=>{
      const index = UserInfoList.findIndex(item => item.username === userInfo.username && item.password === userInfo.password)
      if(index === -1){
        //这里直接抛异常
        reject({
           message: '用户或密码错误',
          code: 401,
        })
      }else{
        resolve({
          code: 200,
          message: '登录成功',
          data: UserInfoList[index],
          token:createToken(UserInfoList[index])
        })
      }
    })
}

//获取用户基本信息
export const getUserInfo = (userInfo)=>{
      return new Promise((resolve,reject)=>{
      const index = UserInfoList.findIndex(item => item.username === userInfo.username && item.password === userInfo.password)
      if(index === -1){
        //这里直接抛异常
        reject({
           message: '用户不存在！',
          code: 401,
        })
      }else{
        resolve({
          code: 200,
          message: '查找成功',
          data: UserInfoList[index],
        })
      }
    })
}

//修改用户基本信息
export const changeUserInfo =(userInfo)=>{
    return new Promise((resolve,reject)=>{
      const index = UserInfoList.findIndex(item => item.username === userInfo.username && item.password === userInfo.password)
      if(index === -1){
        //这里直接抛异常
        reject({
           message: '用户不存在！',
          code: 401,
        })
      }else{
        UserInfoList[index] = userInfo
        resolve({
          code: 200,
          message: '修改成功',
          data: UserInfoList[index],
        })
      }
    })
}
export default{
    userRegisterService,
    userLoginService,
    getUserInfo,
    changeUserInfo
}