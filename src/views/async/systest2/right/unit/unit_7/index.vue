<template>
	<div class="layout-col">
    <!-- 前置 -->
    <!-- <Fronts ref="frontsRef"/> -->
		<!-- 基础配置 -->
		<!-- <r1 /> -->
		<!-- 选择资源 -->
		<div class="layout-col bo-i16-1">
			<!-- 标题 -->
			<div class="ww100 flex-sc h40 plr10" style="background: rgba(7, 55, 100, 0.7)">
				<div class="fontStyle">步骤{{publicStore.active&&publicStore.active.type=='comm_1'?'一':'一'}}：选择资源</div>
			</div>
			<aa-foot></aa-foot>
			<div class="layout-row">
				<l1 class="hh100 flex2 flex-col" @init="init" @getChild="getChild" v-model:type="state.type" />
				<l2 class="hh100 flex5 flex-col bol-i16-1" />
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
  import l1 from '../../L1'
	import l2 from '../../L2'
	import l3 from '../../L3'
	import r1 from '../../R1'
	import { getChild } from '@/utils/system'
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
	const dictStore = proxy.dictStore()
	const state = reactive({
		...publicStore.$state,
		model: 't_test_task',
		type: 'airconditioner',
	})

	watch(() => publicStore.active, async(val, old) => {
		if(proxy.isNull(val)) return
		if(!proxy.isNull(old) && old.id == val.id) return
		console.log("监控unit_7")
    init(true)
	}, { immediate: false, deep: true });

  onMounted(async() => {
		console.log("初始化unit_7")
    init(true)
  })

	const init = async(status?: any) => { getChild(status, state.type) }

</script>

<style lang="scss">
 
</style>
