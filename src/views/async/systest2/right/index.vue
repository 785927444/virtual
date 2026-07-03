<template>
  <div class="layout-col">
		<!-- 标题 -->
		<aa-title :title="!isNull(publicStore.active)?(!publicStore.active.id?'创建用例 - ':'') + publicStore.active.name:'- - -'">
			<template #right-content>
				<!-- <div class="ml10 cursor flex-sc i21" @click.stop="helpRef.onVisable(publicStore.active)">
          <span class="mr2">【帮助</span>
					<i-ep-questionFilled class="f12" />】
				</div> -->
				<div class="flex1 flex-ec mt12" v-if="!isNull(publicStore.active)&&publicStore.active.id">
					<div class="plr20 i7 flex-cc cursor" @click.stop="proxy.toPath('/systestlog2', {type: publicStore.active.type, model_id: publicStore.active.id, status: '1', tab: '1'})">
						<span class="mt5">正在执行</span>
						<span class="white ml12 f22">{{ !isNull(publicStore.active)&&publicStore.active.executeCount?publicStore.active.executeCount:'0' }}</span>
					</div>
					<div class="h30 flex-cc hidden mlr15">
						<img class="hh100 w2" src="@/assets/imgs/line.png" />
					</div>
					<div class="plr20 i7 flex-cc cursor" @click.stop="proxy.toPath('/systestlog2', {type: publicStore.active.type, model_id: publicStore.active.id, status: '2', tab: '2'})">
						<span class="mt5">执行结束</span>
						<span class="white ml12 f22">{{ !isNull(publicStore.active)&&publicStore.active.completeCount?publicStore.active.completeCount:'0' }}</span>
					</div>
				</div>
			</template>
		</aa-title>
    <!-- 内容 -->
    <div class="layout-col ba1 p15" v-if="!isNull(publicStore.active)&&publicStore.active.type&&publicStore.active.parent_id!='0'">
			<!-- 控制终端 -->
			<comm v-if="publicStore.active.type.includes('comm')" />
		  <!-- 算法性能 -->
			<calc v-if="publicStore.active.type.includes('calc')" />
		  <!-- 总体性能 -->
			<enti v-if="publicStore.active.type.includes('enti') || publicStore.active.type.includes('dircl')" />
		  <!-- 单体资源 -->
			<unit v-if="publicStore.active.type.includes('unit')" />
		</div>
		<!-- 底部 -->
		<aa-foot></aa-foot>
		<!-- 帮助 -->
		<Help ref="helpRef" />
  </div>
</template>

<script lang="ts" setup>
  import Comm from './comm'
	import Calc from './calc'
	import Enti from './enti'
	import Unit from './unit'
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
	let helpRef = $ref()
	const state = reactive({
		...publicStore.$state,
	})
</script>

<style lang="scss">
 
</style>
