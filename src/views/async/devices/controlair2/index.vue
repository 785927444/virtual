<template>
  <div class="layout-col">
    <!-- 面包屑 -->
    <div class="ww100 flex-sc bs9 h40 mb15">
      <div class="cursor hh100 ptb10 plr20 i21 bs1">空调控制</div>
      <div class="cursor hh100 ptb10 plr20 i15">其他控制</div>
      <div class="flex1 hh100 flex-ec">
        <img src="@/assets/imgs/uu1.png" />
        <span class="ml15 cc cursor" @click.stop="toPath('/home')">首页</span>
        <span class="mlr10 cc">/</span>
        <span class="mr15">空调控制</span>
        <img src="@/assets/imgs/uu2.png" />
      </div>
    </div>
		<div class="layout-col">
      <air />
		</div>
  </div>
</template>

<script lang="ts" setup>
  import air from "./air";
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
	const state = reactive({
		...publicStore.$state,
	})
</script>

<style lang="scss">
 
</style>
