<script setup>
import {ref } from 'vue'
import channelSelect from '@/components/channelSelect.vue'
import {DocumentAdd} from '@element-plus/icons-vue'
import { QuillEditor } from '@vueup/vue-quill'
import { editArticle,addArticle } from'@/api/article.js'
import '@vueup/vue-quill/dist/vue-quill.snow.css';
import { ElMessage } from 'element-plus'
const emit = defineEmits(['success'])

//可视化抽屉组件
const visibleDrawer = ref(false)

//默认数据
const defaultForm ={
  title:'', //标题
  cate_id:'', //分类id
  cover_img:'', //封面图片 file对象
  content:'', //content 内容
  state:'', //状态
  cate_name:''//分类名称
}

//表单数据
const formModel = ref({...defaultForm
})
/*
组件对外暴露一个open方法，基于open传来的参数，区分添加还是编辑
open({}) => 表单无需重新渲染，说明是添加
open({id,catename,}) => 表单需要重新渲染，说明是编辑
open调用后，要打开抽屉组件
*/
const open = (row)=>{
    visibleDrawer.value = true
    //编辑
    if(row.cate_id){
      formModel.value = row
    }else{
      formModel.value = {...defaultForm}
    }
}

//图片参数
const imageUrl = ref('')

//图片上传
const onSelectImg = (uploadFile)=>{
  // 给imageUrl传值，显示上传的文件
  imageUrl.value = URL.createObjectURL(uploadFile.raw)
  //将图片存在formModel.value.cover_img里面，将来用于提交
  formModel.value.cover_img = uploadFile.raw
}

//发布/草稿逻辑
const onPublish = async (state)=>{
  if(state === '发布'){
    formModel.value.state = '已发布'
    //如果有cate_id，则修改文章，否则添加文章
    if(formModel.value.cate_id){
      // 这里没用.value是因为后面加了...解构
      await editArticle(formModel)
      ElMessage.success('修改成功')
      visibleDrawer.value = false
      emit('success')
    }else{
      console.log('formModel.value',formModel.value);
      await addArticle(formModel.value)
      ElMessage.success('新增成功')
      visibleDrawer.value = false
      emit('success')
    }

  }else{
    formModel.value.state = '未发布'

    visibleDrawer.value = false
  }
}
//暴露给父组件
defineExpose({
  open
})
</script>

<template>
  <el-drawer
    v-model="visibleDrawer"
    :title="formModel.cate_id ? '编辑文章' : '添加文章'"
    direction="rtl"
    size="50%"
  >
    <!-- 发表文章表单 -->
    <el-form 
    :model="formModel" 
    ref="formRef" 
    label-width="100px">
      <el-form-item label="文章标题" prop="title">
        <el-input v-model="formModel.title" placeholder="请输入标题"></el-input>
      </el-form-item>
      <el-form-item v-model="formModel.cate_name" label="文章分类" prop="cate_name">
        <channelSelect
          v-model="formModel.cate_name"
          width="100%"
        ></channelSelect>
      </el-form-item>
      <el-form-item label="文章封面" prop="cover_img"> 
        <el-upload
          class="avatar-uploader"
          :show-file-list="false"
          :auto-upload="false"
          :on-change="onSelectImg"
        >
          <img v-if="imageUrl" :src="imageUrl" class="avatar" />
          <el-icon v-else class="avatar-uploader-icon" style="width: 100px;height: 100px;border-color: black;"><DocumentAdd /></el-icon>
        </el-upload>
      </el-form-item>
      <el-form-item label="文章内容" prop="content">
        <div class="editor">
        <QuillEditor 
          theme="snow"
          v-model:content="formModel.content"
          content-type="html">
        </QuillEditor>
        </div>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="onPublish('发布')">发布</el-button>
        <el-button type="info" @click="onPublish('草稿')">草稿</el-button>
      </el-form-item>
    </el-form>
  </el-drawer>
</template>

<style lang="scss" scoped>
.avatar-uploader {
  :deep() {
    .avatar {
      width: 178px;
      height: 178px;
      display: block;
    }
    .el-upload {
      border: 1px dashed var(--el-border-color);
      border-radius: 6px;
      cursor: pointer;
      position: relative;
      overflow: hidden;
      transition: var(--el-transition-duration-fast);
    }
    .el-upload:hover {
      border-color: var(--el-color-primary);
    }
    .el-icon.avatar-uploader-icon {
      font-size: 28px;
      color: #8c939d;
      width: 178px;
      height: 178px;
      text-align: center;
    }
  }
}
.editor {
  width: 100%;
  :deep(.ql-editor) {
    min-height: 200px;
  }
}
</style>
