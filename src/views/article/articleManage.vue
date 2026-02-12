<script setup>
import { ref, onMounted } from 'vue'
import { Edit, Delete } from '@element-plus/icons-vue'
import channelSelect from '@/components/channelSelect.vue'
import ArticleEdit from '@/components/ArticleEdit.vue'
import { getArticleListService,getArticleCategoryService,deletArticle,editArticle } from '@/api/article.js'
import { ElMessage } from 'element-plus'

// 全量文章
const articleList = ref([])
// 筛选后的文章
const filteredList = ref([])
// 当前页表格显示
const articleListTable = ref([])

//文章分类id列表
const articleCateIdList = ref([])

//获取文章分类信息
const getchannelList = async()=>{
  const res = await getArticleCategoryService()
  articleCateIdList.value = res.data
}
getchannelList()

// loading状态
const loading = ref(false)

// 分页 & 筛选参数
const params = ref({
  pagenum: 1,
  pagesize: 5,
  cate_id: null,
  cate_name:null,
  state: ''
})

// 获取完整文章列表
const getArticleList = async () => {
  loading.value = true
  const res = await getArticleListService()
  loading.value = false
  articleList.value = res.data
  filterAndPaginate()
}

// 筛选 + 分页函数
const filterAndPaginate = () => {
  // 前端筛选
  filteredList.value = articleList.value.filter(item => {
    //console.log('params.value.cate_id',params.value.cate_id) 对的
    //这里是因为文章分类的id和文章id混用了，导致搜索不出来
    /*
        let cateMatch

        if (!params.value.cate_name) {
          // 没选分类
          cateMatch = true
        } else {
          // 选了分类
          cateMatch = (item.cate_name === params.value.cate_name)
        }
    */
 const cateMatch =
  !params.value.cate_name ||
  item.cate_name === params.value.cate_name

const stateMatch =
  !params.value.state ||
  item.state === params.value.state

return cateMatch && stateMatch


    return cateMatch && stateMatch
  })
  // 分页
  const start = (params.value.pagenum - 1) * params.value.pagesize
  const end = start + params.value.pagesize
  articleListTable.value = filteredList.value.slice(start, end)
}

// 搜索按钮
const onSearch = () => {
  params.value.pagenum = 1
  filterAndPaginate()
}

// 重置按钮
const onReset = () => {
  params.value.pagenum = 1
  params.value.cate_id = null
  params.value.cate_name = null
  params.value.state = ''
  filterAndPaginate()
}

// 分页变化
const handleSizeChange = (size) => {
  params.value.pagesize = size
  params.value.pagenum = 1
  filterAndPaginate()
}

const handleCurrentChange = (page) => {
  params.value.pagenum = page
  filterAndPaginate()
}

const articleEditRef = ref()

// 新增文章
const onAddArticle =()=>{
  articleEditRef.value.open({})
}

// 编辑文章，传递选择文章信息给子组件open函数
const onEditArticle = async (row) => {
  articleEditRef.value.open(row)
}

// 删除文章
const onDeleteArticle = async (row) => {
  await deletArticle(row)
  getArticleList()
}

//从子组件传过来编辑成功
const editSuccess=()=>{
  getArticleList()
}

// 初始化
onMounted(() => {
  getArticleList()
})
</script>

<template>
<page-container title="文章管理">
  <template #extra>
    <el-button @click="onAddArticle">添加文章</el-button>
  </template>

  <!-- 筛选表单 -->
  <el-form :inline="true" class="formincline">
    <el-form-item label="文章分类">
      <channelSelect v-model:modelValue="params.cate_name" />
    </el-form-item>

    <el-form-item label="发布状态">
      <el-select v-model="params.state" placeholder="请选择状态">
        <el-option label="已发布" value="已发布"></el-option>
        <el-option label="未发布" value="未发布"></el-option>
      </el-select>
    </el-form-item>

    <el-form-item>
      <el-button type="primary" @click="onSearch">搜索</el-button>
      <el-button @click="onReset">重置</el-button>
    </el-form-item>
  </el-form>

  <!-- 文章表格 -->
  <el-table
    :data="articleListTable"
    v-loading="loading"
    style="width: 100%;"
    empty-text="暂无数据"
  >
  <!-- 设置 type 属性为 index 即可显示从 1 开始的索引号。 -->
    <el-table-column type="index" label="序号" width="80"></el-table-column>
    <el-table-column label="文章标题" prop="title">
      <template #default="{ row }">
        <el-link type="primary" :underline="false">{{ row.title }}</el-link>
      </template>
    </el-table-column>
    <el-table-column label="分类" prop="cate_name"></el-table-column>
    <el-table-column label="发布时间" prop="pub_date"></el-table-column>
    <el-table-column label="状态" prop="state"></el-table-column>
    <el-table-column label="操作" width="120">
      <template #default="{ row }">
        <el-button
          circle
          plain
          type="primary"
          :icon="Edit"
          @click="onEditArticle(row)"
        ></el-button>
        <el-button
          circle
          plain
          type="danger"
          :icon="Delete"
          @click="onDeleteArticle(row)"
        ></el-button>
      </template>
    </el-table-column>
  </el-table>

  <!-- 分页 -->
  <el-pagination
    v-model:current-page="params.pagenum"
    v-model:page-size="params.pagesize"
    :page-sizes="[2, 3, 5]"
    :background="true"
    layout="jumper, total, sizes, prev, pager, next"
    :total="filteredList.length"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  />
</page-container>

<!-- 编辑的抽屉组件 -->
  <ArticleEdit ref="articleEditRef" @success="editSuccess"></ArticleEdit>
</template>

<style scoped>
.el-form {
  margin-bottom: 20px;
}
/* 设置搜索框样式 */
.formincline .el-select{
--el-select-width: 220px;
}
</style>
