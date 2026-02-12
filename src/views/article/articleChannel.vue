<!-- 频道管理 -->
 <script setup>
 import { onMounted, ref } from 'vue'
 import{ getArticleCategoryService,deletArticleCategoryService } from '@/api/article'
  import {Delete, Edit} from '@element-plus/icons-vue'
  import channelEdit from '@/components/channelEdit.vue'
import { ElMessage } from 'element-plus'
 //书籍分类列表
 const articleChannel = ref([])
//加载状态
const loading =ref(false)

//往对话框组件传递信息
const dialog = ref()


 //获取书籍分类列表
 const getChannelList = async () =>{
 loading.value = true
 const res =  await getArticleCategoryService()
 //应该是不加[]，但是数据只有一个
  articleChannel.value = res.data
  loading.value = false
 }
 getChannelList()

//编辑
const onEditChannel = (row) => {
dialog.value.open(row)

}

//删除
const onDelChannel = async (row) => {
  await deletArticleCategoryService(row)
  ElMessage.success('删除成功')
  getChannelList()

}

//添加频道
const addChannel = () =>{
  //添加时传递空对象
dialog.value.open({})
}

//子组件传递消息了之后，重新刷新获取组件列表
const onSuccess = ()=>{
  getChannelList()
}

</script>

 <template>
 <page-container title="文章分类">
  <template #extra>
    <el-button @click="addChannel">添加分类</el-button>
  </template>
  <el-table 
  style="width: 100%;" 
  :data="articleChannel" 
  v-loading="loading">
    <el-table-column label="序号" width="100" type="index"></el-table-column>
    <el-table-column label="分类名称" prop="cate_name"></el-table-column>
    <el-table-column label="分类别名" prop="cate_alias"></el-table-column>
    <el-table-column label="操作" width="100" style="display: flex;">
      <template #default="{ row , $index}">
        <el-button @click="onEditChannel(row, $index)" :icon="Edit" type="primary" circle plain></el-button>
        <el-button @click="onDelChannel(row, $index)" :icon="Delete" type="danger" circle plain></el-button>
      </template>
    </el-table-column>

    <template #empty>
      <el-empty description="无数据"></el-empty>
    </template>
  </el-table>

  <channelEdit ref="dialog" @success="onSuccess"></channelEdit>
 </page-container>
 </template>
 
 
 <style>

 </style>