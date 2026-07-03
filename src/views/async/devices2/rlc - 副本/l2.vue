<template>
  <div class="layout-main-col">
    <!-- 标题 -->
		<aa-title title="功率占比"><template #right-content></template></aa-title>
    <!-- 内容 -->
    <div class="flex1 ww100 flex-bc p20 ba1">
      <div class="flex1 hh100 flex-col-cc">
        <div class="wwhh relative p20">
          <img class="ww100" src="@/assets/imgs/tt2.png" />
          <div class="absolute-cc ww100 hh100" id="Pie_DevicesPower"></div>
          <div class="absolute-cc cursor tc f14">
            <div class="mb2">功率</div>
            <div>占比</div>
          </div>
        </div>
      </div>
      <div class="flex-col-cs flex1 relative i15">
        <div class="ww100 flex-sc tl p5 cursor" v-for="(v, i) in publicStore._public.DevicesPower?publicStore._public.DevicesPower:[]" :key="i">
          <div class="w10 h10 rad100 mr8" :style="{background: v.color}"></div>
          <div class="w100">{{v.name?v.name:'/'}}</div>
          <!-- <div class="w50">{{v.value}}</div> -->
          <div class="flex1">{{v.rate?v.rate:'0'}} %</div>
        </div>
      </div>
    </div>
		<!-- 底部 -->
		<aa-foot></aa-foot>
  </div>
</template>

<script lang="ts" setup>
  import ec from "@/utils/chart";
  const { drawChart } = ec();
  const { proxy }: any = getCurrentInstance();
  const publicStore = proxy.publicStore();
  const configStore = proxy.configStore();
  const state = reactive({
    ...publicStore.$state,
  });

  watch(() => publicStore._public.DevicesPower, async (val, old) => {
    if(proxy.isNull(val)) return
    if(JSON.stringify(val) == JSON.stringify(old)) return
    await nextTick()
    setChart(JSON.parse(JSON.stringify(val)))
  },{ immediate: false, deep: true })

	const setChart = async(data) => {
		let chart = 'Pie'
		let id = 'Pie_DevicesPower'
		let params = {
			colorList: [],
			labelShow: false,
			internalDiameterRatio: 0.8, 
			distance: 200, 
			alpha: 30, 
			pieHeight: 20, 
			opacity: 0.8
		}
		// let data = JSON.parse(JSON.stringify(publicStore._public.homepie))
		drawChart(chart, id, {}, data, params)
	}
</script>

<style scoped lang="scss">
.wwhh {
  width: 170px;
  height: 170px;
}
</style>
