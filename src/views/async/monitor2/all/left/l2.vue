<template>
  <div class="layout-col" style="overflow: visible;">
    <!-- 标题 -->
		<aa-title title="当日充电桩充放功率情况"><template #right-content></template></aa-title>
    <!-- 内容 -->
    <div class="layout-col ptb12 pl10 pr25 ba1" style="overflow: visible;">
      <div class="hh100 ww100" id="Line_DevicesOutputPower3"></div>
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

	watch(() => publicStore._public.DevicesOutputPower3, async(val, old) => {
		if(proxy.isNull(val)) return
		if(JSON.stringify(val) == JSON.stringify(old)) return
		await nextTick();
		setChart(val);
	}, { immediate: false, deep: true });

	const setChart = async(data) => {
		let chart = 'Linee'
		let id = 'Line_DevicesOutputPower3'
		let attr = {
				// min: 0, 
				// max: 100,
				extent: 4, 
				colorList: [{color: '#FFC860', start: 'rgba(255, 200, 96, 0.5)', end: 'rgba(255, 200, 96, 0.1)'}],
				legendArr: [],
				legendShow: false,
				labelShow: false,
				areaShow: true,
				y_name: 'kW',
				tool_dw: '', 
				tool_name_x: '日期：', 
				tool_name_y: '数值：', 
		}
    let datas = []
    let series = {data: []}
    series = data.map(v => {
      datas = [...datas, ...v.data]
      attr.legendArr.push(v.name)
      if(v.data.length>20) attr.symbol = true
      let data = [...new Map(v.data.map(item => [item[0], item])).values()]
      return {data}
    })
    let xAxis = []
    let tempDatas = datas.sort((a, b) => a[2] - b[2])
    tempDatas.forEach(v => {
      let x = xAxis.find(a=>a == v[0])
      if(!x) xAxis.push(v[0])
      if(v[1] < 0) delete attr.min
    })
		let today = proxy.getToday()
		const start = proxy.parseTime(today.start, '{m}-{d} {h}:{i}:{s}')
		const end = proxy.parseTime(today.end, '{m}-{d} {h}:{i}:{s}')
		xAxis.unshift(start)
		if(!proxy.isNull(xAxis) && xAxis.length == 1) {
			xAxis.push(end)
			attr.max = 10
		}
		drawChart(chart, id, attr, {series: series, xAxis: {data: xAxis}}, {});
	}
</script>

<style scoped lang="scss">

</style>
