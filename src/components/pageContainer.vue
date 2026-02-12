 <script setup>

 defineProps({
  title:{
    required:true,
    type:String
  }
 })
 </script>

 <template>
  <el-card class="page-container">
    <template #header>
      <div class="header">
        <span> {{ title }}</span>
        <div class="extra">
          <slot name="extra"></slot>
        </div>
      </div>
    </template>

    <slot></slot>
  </el-card>

 </template>
 
 <style>
 .page-container{
  min-height:100%;
  /* 让其border+padding的值也算在width里面 */
  box-sizing:border-box;
 }
 .header{
  display: flex;
  justify-content:space-between;
  align-items:center;
 }
 </style>