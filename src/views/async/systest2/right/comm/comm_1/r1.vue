<template>
	<div class="ww100 flex-col bo-i16-1" style="border-bottom: none;">
		<!-- 标题 -->
		<div class="ww100 flex-sc h40 plr10" style="background: rgba(7, 55, 100, 0.7)">
      <div class="fontStyle">步骤{{publicStore.active&&publicStore.active.type=='comm_1'?'一':'二'}}：基础配置</div>
		</div>
    <aa-foot></aa-foot>
    <div class="ww100 flex-col warp p15">
      <!-- 协议 -->
      <div class="flex-sc">
        <div>选择协议：</div>
        <div class="flex-sc mr20 cursor" v-for="(v, i) in dictStore.agreements" :key="v.value" @click.stop="configStore.agreement = v.value; publicStore.active.attr.agreement = v.value;">
          <div class="w14 h14 rad100 m-auto cursor flex-cc p2 mr10" :class="!isNull(publicStore.active)&&!isNull(publicStore.active.attr)&&!isNull(publicStore.active.attr.agreement) && publicStore.active.attr.agreement == v.value?'bgi16 white':'bg-white'">
            <i-ep-select v-if="!isNull(publicStore.active)&&!isNull(publicStore.active.attr)&&!isNull(publicStore.active.attr.agreement) && publicStore.active.attr.agreement == v.value" class="f10" />
          </div>
          <div>{{v.name}}</div>
        </div>
      </div>
      <!-- 次数 -->
      <div class="flex-sc mt15">
        <div>通讯次数：</div>
        <el-input type="number" v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.count" placeholder="请输入数字" >
          <template #suffix><span class="unit-text">次</span></template>
        </el-input>
      </div>
      <!-- 频率 -->
      <div class="flex-sc mt15">
        <div>通讯频率：</div>
        <el-input type="number" v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.frequency" placeholder="请输入数字" >
          <template #suffix><span class="unit-text">秒</span></template>
        </el-input>
      </div>
    </div>
	</div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
  const dictStore = proxy.dictStore()
  let frontRefs = $ref()
	const state = reactive({
		...publicStore.$state,
	})

  // 点击方法
  const handleClick = (remark, val) => {
    if(proxy.isNull(publicStore.active)) return
    if(proxy.isNull(publicStore.active.attr)) publicStore.active.attr = {}
  }
</script>

<style lang="scss">
 
</style>
