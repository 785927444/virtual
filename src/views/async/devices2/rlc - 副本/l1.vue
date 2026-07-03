<template>
  <div class="layout-col">
		<!-- 标题 -->
		<aa-title title="RLC负载功率情况"><template #right-content></template></aa-title>
		<!-- 内容 -->
		<div class="layout-col ba1 p20 i15">
			<div class="ww100 flex-bc mb10">
				<span class="flex1">总功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="ww100 hh100 bgi1 z1 absolute l0 t0"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor((Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0) + Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0) + Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0))) : '0' }} kW</span>
			</div>
      <div class="p5"></div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">R型总功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi7 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0) + Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0) + Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">R型A相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi7 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.R_A_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.R_A_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">R型B相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi7 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.R_B_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.R_B_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">R型C相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi7 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.R_C_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.R_C_PHASE_P||0)) : '0' }} kW</span>
			</div>
      <div class="p5"></div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">L型总功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi6 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0) + Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0) + Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">L型A相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi6 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.L_A_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.L_A_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">L型B相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi6 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.L_B_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.L_B_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">L型C相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi6 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.L_C_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.L_C_PHASE_P||0)) : '0' }} kW</span>
			</div>
      <div class="p5"></div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">C型总功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi8 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.R_A_PHASE_P||0) + Number(publicStore._public.homeInfo.R_B_PHASE_P||0) + Number(publicStore._public.homeInfo.R_C_PHASE_P||0) + Number(publicStore._public.homeInfo.L_A_PHASE_P||0) + Number(publicStore._public.homeInfo.L_B_PHASE_P||0) + Number(publicStore._public.homeInfo.L_C_PHASE_P||0) + Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">C型A相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi8 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.C_A_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.C_A_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">C型B相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi8 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.C_B_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.C_B_PHASE_P||0)) : '0' }} kW</span>
			</div>
			<div class="ww100 flex-bc mb10">
				<span class="flex1">C型C相功率</span>
				<div class="flex3 h14 relative ml10 mr20 rad15 hidden">
					<div v-if="publicStore._public.homeInfo" class="hh100 bgi8 z1 absolute l0 t0" :style="{width: ((Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) / ((Number(publicStore._public.homeInfo.C_A_PHASE_P||0) + Number(publicStore._public.homeInfo.C_B_PHASE_P||0) + Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) || 1)) * 100 + '%'}"></div>
          <div class="ww100 hh100 black-rgba30"></div>
				</div>
				<span class="flex1">{{ publicStore._public.homeInfo ? Math.floor(Number(publicStore._public.homeInfo.C_C_PHASE_P||0)) : '0' }} kW</span>
			</div>
		</div>
		<!-- 底部 -->
		<aa-foot></aa-foot>
  </div>
</template>

<script lang="ts" setup>
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const state = reactive({
	  ...publicStore.$state,
  })
</script>

<style scoped lang="scss">

</style>