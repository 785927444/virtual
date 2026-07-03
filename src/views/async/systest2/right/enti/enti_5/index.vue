<template>
	<div class="ww100 hh100 overlay">
    <!-- 前置 -->
    <Fronts ref="frontsRef"/>
		<!-- 基础配置 -->
		<r1 />
		<!-- 选择资源 -->
		<div class="ww100 flex-col bo-i16-1">
			<div class="layout-col overlay">
				<!-- 标题 -->
				<div class="ww100 flex-sc h40 plr10" style="background: rgba(7, 55, 100, 0.7)">
					<div class="fontStyle">步骤{{publicStore.active&&publicStore.active.type=='comm_1'?'二':'三'}}：选择资源</div>
					<div class="flex1 flex-ec" v-if="publicStore.active&&publicStore.active.attr && publicStore.active.attr.scene && publicStore.active.attr.scene == 'alleviating_heavy_overload'">
						<span>选择台区：</span>
						<span class="w50x3">
						<el-select class="ww100 setRegion" v-model="publicStore.active.attr.region" placeholder="请选择" @change="setRegion">
							<el-option v-for="item in state.regions" :key="item.value" :label="item.name" :value="item.value" />
						</el-select>
						</span>
						<!-- <span>{{publicStore.active.attr.region}}</span> -->
					</div>
				</div>
				<aa-foot></aa-foot>
				<div class="layout-row">
					<l1 class="hh100 flex2 flex-col" @init="init" @getChild="getChild" />
					<l2 class="hh100 flex5 flex-col bol-i16-1 maxHeight" />
				</div>
			</div>
		</div>
		<!-- 干扰配置 -->
		<l4 />
	</div>
</template>

<script lang="ts" setup>
  import l1 from '../../L1'
	import l2 from '../../L2'
	import l3 from '../../L3'
	import l4 from '../../L4'
	import r1 from '../../R1'
	import { getChild } from '@/utils/system'
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
	const dictStore = proxy.dictStore()
	const state = reactive({
		...publicStore.$state,
		model: 't_test_task',
    regions: [
      {name: '分布式台区', value: 'fbs'},
      {name: '科创楼台区', value: 'kcl'},
    ],
	})

	watch(() => publicStore.active, async(val, old) => {
		if(proxy.isNull(val)) return
		if(!proxy.isNull(old) && old.id == val.id) return
		console.log("监控enti_5")
    init(true)
	}, { immediate: false, deep: true });

  onMounted(async() => {
		console.log("初始化enti_5")
    init(true)
  })

	const init = async(status?: any) => { getChild(status) }

	const setRegion = () => {
		publicStore.active.attr.childs = []
		publicStore.active.attr.terminal = ''
	}
</script>

<style lang="scss" scoped>
  .maxHeight {
		min-height: 200px;
		// max-height: 500px;
	}
	:deep(.setRegion .el-select__wrapper) {
		background: none !important;
		box-shadow: 0 0 0 0px #0676A2 inset !important
	}
</style>
