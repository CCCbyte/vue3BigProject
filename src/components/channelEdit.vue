<template>
  <el-dialog
    v-model="dialogVisible" 
    :title="formModel.id ? '编辑分类': '添加分类'" 
    width="500"
  >

    <el-form 
    :model="formModel" 
    label-width="100px" 
    :rules="rules"
    ref="formRef"
    style="padding-right: 30px;">
      <el-form-item label="分类名称" prop="cate_name">
        <el-input placeholder="请输入分类名称" v-model="formModel.cate_name"></el-input>
      </el-form-item>
      <el-form-item label="分类别名" prop="cate_alias">
        <el-input placeholder="请输入分类别名" v-model="formModel.cate_alias"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="submitForm">
          确定
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref ,defineEmits} from 'vue'
import { addArticleCategoryService,editCategoryService }from '@/api/article.js'
//控制弹窗
const dialogVisible = ref(false)

const emit = defineEmits(['success'])
//获取表单值
const formRef =ref()

//把这个方法暴露出去给其他组件使用
//这里只有编辑的时候才传过来了row的信息
const open = (row) => {
  //console.log(row)
  dialogVisible.value = true
  formModel.value = {...row}
}

//绑定表单元素
const formModel = ref({
  id:'',
  cate_name:'',
  cate_alias:''
})

//设置规则
const rules = {
  cate_name:[
    {required:true,message:'分类名称不能为空',trigger:'blur'},
    {pattern: /^\S{1,10}$/,
      message:'分类名称必须是 1-10 位的非空字符',
      trigger:'blur'
    }],
  cate_alias:[
    {required:true,message:'分类别名不能为空',trigger:'blur'},
    {pattern: /^\S[a-zA-Z0-9]{1,15}$/,
      message:'分类名称必须是 1-15位 的英文字符或数字',
      trigger:'blur'
    },
  ]
}

//提交
const submitForm = async ()=>{

await formRef.value.validate()
const isEdit =formModel.value.id


//如果有id，就说明是编辑
if(isEdit){
  await editCategoryService(formModel.value)
  ElMessage({
    showClose: true,
    message: '修改成功！',
    type: 'success',
  })
}else{
  //没有id，就说明是添加
  //添加
  await addArticleCategoryService(formModel.value)
  ElMessage({
    showClose: true,
    message: '添加成功！',
    type: 'success',
  })
}
  dialogVisible.value = false
  emit('success')
}

defineExpose({
  open
})
</script>

<style>
</style>
