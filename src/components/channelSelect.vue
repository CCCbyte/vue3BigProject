<template>
      <el-select  
      placeholder="请选择一个分类"
      :modelValue="modelValue"
      @update:modelValue="emit('update:modelValue',$event)"
       >
          <el-option 
          v-for="channel in channelList" 
          :key="channel.id" 
          :label="channel.cate_name" 
          :value="channel.cate_name" >
          </el-option>
      </el-select>
</template>
<script setup>
import {ref, defineEmits,defineProps} from 'vue'
import { getArticleCategoryService }from '@/api/article.js'


//从父组件传值，绑定下拉框
const props = defineProps({
  modelValue:{
    // 这个意思是，父组件传过来的值可以是number，也可以是string
    type:[Number,String]
  }
})

//把下拉框选择的值回传给父组件
const emit = defineEmits(['update:modelValue'])
//获取文章分类列表

const channelList = ref([])

const getchannelList = async()=>{
  const res = await getArticleCategoryService()
  channelList.value = res.data
}
getchannelList()
</script>