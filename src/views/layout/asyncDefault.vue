<template>
  <el-container class="window flex-col relative">
    <!-- 头部占位 -->
    <div class="relative ww100" v-if="route.path != '/home' || (route.path == '/home'&&(!configStore.distributId || configStore.distributId=='0'))">
      <img class="ww100" src="@/assets/imgs/top-cebg.png"/>
    </div>
    <async-title />
    <!-- 页面 -->
    <router-view/>
    <!-- 尾部占位 -->
    <div class="relative ww100 h60">
    </div>
    <async-foot />
  </el-container>
</template>

<script lang="ts" setup>
  import asyncTitle from '@/views/layout/asyncTitle'
  import asyncFoot from '@/views/layout/asyncFoot'
	const { proxy }:any = getCurrentInstance()
  const configStore = proxy.configStore()
  const route = useRoute()
</script>

<style lang="scss" scoped>

</style>
