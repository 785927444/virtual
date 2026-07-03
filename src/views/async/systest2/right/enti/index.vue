<template>
	<div class="layout-col">
		<!-- 中部 -->
		<div class="layout-col" v-if="!isNull(publicStore.active)">
			<!-- 调峰调节性能测试 -->
			<enti_1 v-if="publicStore.active.type == 'enti_1'" />
			<!-- APC调节性能测试 -->
			<enti_2 v-if="publicStore.active.type == 'enti_2'" />
			<!-- 分布式台区缓解重过载场景的虚拟电厂响应能力测试 -->
			<enti_3 v-if="publicStore.active.type == 'enti_3'" />
			<!-- 分布式台区日内需求响应场景的虚拟电厂响应能力测试 -->
			<enti_4 v-if="publicStore.active.type == 'enti_4'" />
			<!-- 策略与算法抗干扰能力测试 -->
			<enti_5 v-if="publicStore.active.type == 'enti_5'" />
			<!-- 虚拟电厂调节能力测试 -->
			<dircl_1 v-if="publicStore.active.type == 'dircl_1'" />
		</div>
		<!-- 底部 -->
    <TabBar />
	</div>
</template>

<script lang="ts" setup>
  import Enti_1 from './enti_1'
	import Enti_2 from './enti_2'
	import Enti_3 from './enti_3'
	import Enti_4 from './enti_4'
	import Enti_5 from './enti_5'
	import dircl_1 from './dircl_1'
	import TabBar from './../TabBar'
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
	const state = reactive({
		...publicStore.$state,
		tabs: [
			{value: 'enti_1', name: '总体资源调峰调节测试'},
			{value: 'enti_2', name: '总体资源APC调节测试'},
			{value: 'enti_3', name: '总体资源缓解重过载测试'},
			{value: 'enti_4', name: '总体资源需求响应测试'},
			{value: 'enti_5', name: '策略与算法抗干扰能力测试'},
			{value: 'dircl_1', name: '虚拟电厂调节能力测试'},
		],
		model: 't_test_task',
	})

	watch(() => publicStore.active, async(val, old) => {
		if(proxy.isNull(val)) return
		if(!proxy.isNull(old) && old.id == val.id) return
		console.log("监控-性能")
		init()
	}, { immediate: false, deep: true });

	onMounted(async() => {
		console.log("初始化-性能")
		init()
	})

	const init = async() => { 
		// 原有代码：初始化attr并校验终端有效性
		if(proxy.isNull(publicStore.active.attr)) {
			publicStore.active.attr = {};
		} else {
      const validTerminalIds = publicStore._public?.terminals?.map(t => t.id) || [];
      if(publicStore.active.attr.terminal) {
      // 统一转为数组
      const terminals = Array.isArray(publicStore.active.attr.terminal) 
        ? publicStore.active.attr.terminal 
        : [publicStore.active.attr.terminal]
      // 过滤有效ID
      const validTerminals = terminals.filter(id => validTerminalIds.includes(id))
      // 更新或删除
      validTerminals.length === 0 
        ? delete publicStore.active.attr.terminal
        : publicStore.active.attr.terminal = validTerminals
			}
		}
	}

	const getDevicesData = async() => {
		if (proxy.isNull(publicStore._public.terminals)) return
		let key = publicStore._public.terminals.map((a) => { return "mo:Hash:sensor:" + a.id })
		let query = {model: "redis", key: key}
    let res = await publicStore.http({getApi: query})
		publicStore._public.terminals.forEach(vv => {
			let redis_exist = res.find(a=>a.sensor_id == vv.id)
			Object.assign(vv, redis_exist? redis_exist : {})
			if(!proxy.isNull(publicStore.active) && !proxy.isNull(publicStore.active.attr) && !proxy.isNull(publicStore.active.attr.terminal) && publicStore.active.attr.terminal == vv.id){
        vv.up_adjustable = publicStore.active.attr.up_adjustable? publicStore.active.attr.up_adjustable : ''
				vv.down_adjustable = publicStore.active.attr.down_adjustable? publicStore.active.attr.down_adjustable : ''
			}
		})
	} 

</script>

<style lang="scss">
 
</style>