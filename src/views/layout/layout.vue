<template>
  <div class="common-layout">
    <el-container class="layout-container">
      <el-aside width="200px" >
        <el-scrollbar>
          <el-menu 
          :default-openeds="['1','3']"
          :default-active="$route.path"
          router>
            <el-menu-item index="/article/channel">
              <template #title>
                <el-icon><Management/></el-icon>
                文章分类
              </template>
            </el-menu-item>
            <el-menu-item index="/article/manage">
              <template #title>
                <el-icon><Promotion/></el-icon>
                文章管理
              </template>
            </el-menu-item>
            <el-sub-menu index="/user">
              <template #title>
                <el-icon><UserFilled/></el-icon>
                个人中心
              </template>
              <el-menu-item index="/user/profile">
                  <el-icon><User /></el-icon>
                  基本资料
              </el-menu-item>
            </el-sub-menu>
          </el-menu>
        </el-scrollbar>
      </el-aside>
      <el-container class="content-container">
        <el-header class="header">用户名称
          <div>
            <el-dropdown class="setting">
              <el-icon>
                <setting/>
              </el-icon>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item>基本资料</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>
        <el-main>
          <router-view></router-view>
        </el-main>
        <el-footer class="footer">大事件 Created by CYN</el-footer>
      </el-container>
    </el-container>
  </div>
</template>

<script setup>

</script>

<style>
.common-layout{
  height: 100vh; /* 使容器占满整个视口高度 */
}
.layout-container {
  height: 100%;
}

.content-container {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.header{
  display: flex;
  background-color: white;
}
.setting{
    padding-left: 1320px;
}

</style>