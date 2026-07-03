<template>
  <div class="layout-col">
		<!-- 标题 -->
		<aa-title title="趋势曲线图"><template #right-content></template></aa-title>
    <!-- 内容 -->
    <div class="layout-row i15 ba1 p20">
      <div class="hh100 ww100" id="Line_datas"></div>
    </div>
    <!-- 底部 -->
    <aa-foot></aa-foot>
  </div>
</template>

<script lang="ts" setup>
  import ec from "@/utils/chart"
  const { drawChart } = ec()
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  const state = reactive({
	  ...publicStore.$state,
  })

  watch(() => publicStore.active, async(val, old) => {
    if(proxy.isNull(val)) return
    if(proxy.isNull(val.res)) return
    await nextTick();
    let chart = []
    if(!proxy.isNull(val.res.throughputpower)) {
      let min = 0
      let max = 0
      let target = 0
      let value = 0
      let lists = val.res.throughputpower.map(v => {
        const isNumericTimestamp = /^-?\d+$/.test(String(v.timestamp).trim())
        v.timestamp += ''
        if(!isNumericTimestamp || !isFinite(v.value)){
          v.timestamp = Date.parse(v.timestamp)
        }
        return v
      })
      lists = lists.map(v => { return {timestamp: v.timestamp, value: v.value} })
      let scene = publicStore.active.attr.scene
      if(!proxy.isNull(publicStore.active.attr.fields)){
        let item = publicStore.active.attr.fields[0]
        value = item.value?item.value:''
      }
      if(!proxy.isNull(lists)) {
        let first = lists[0]
        // 削峰
        if(scene == 'peak_shaving') target = Number(first.value) - Number(value)
        // 填谷
        if(scene == 'valley_filling') target = Number(first.value) + Number(value)
        // 缓解重过载
        if(scene == 'alleviating_heavy_overload') target = Number(first.value) + Number(value)
        // 需求响应
        if(scene == 'demand_response') target = Number(first.value) + Number(value)
      }
      let chartData = lists.map(v => { 
        min = min == 0? v.timestamp : v.timestamp < min? v.timestamp : min
        max = max == 0? v.timestamp : v.timestamp > max? v.timestamp : max
        return [proxy.parseTime(v.timestamp, '{h}:{i}:{s}'), v.value, Number(v.timestamp)] 
      })
      let chartData2 = [
        [proxy.parseTime(min, '{h}:{i}:{s}'), target, min],
        [proxy.parseTime(max, '{h}:{i}:{s}'), target, max],
      ]
      chart.push({name: '实际曲线', data: chartData})
      chart.push({name: '目标曲线', data: chartData2})
    }
    console.log("chart---", chart)
    // if(!proxy.isNull(val.generate) && !proxy.isNull(val.generate.fdqx)) {
    //   let chartData2 = val.generate.fdqx.map(v => { return [proxy.parseTime(v.timestamp, '{h}:{i}:{s}'), v.value, Number(v.timestamp)] })
    //   chart.push({name: '发电预测', data: chartData2})
    // }
    // if(!proxy.isNull(val.generate) && !proxy.isNull(val.generate.fhqx)) {
    //   let chartData3 = val.generate.fhqx.map(v => { return [proxy.parseTime(v.timestamp, '{h}:{i}:{s}'), v.value, Number(v.timestamp)] })
    //   chart.push({name: '负荷预测', data: chartData3})
    // }
    setChart(chart)
  }, { immediate: false, deep: true });

	const setChart = async(data) => {
		let chart = 'Linee'
		let id = 'Line_datas'
		let attr = {
			min: 0, 
			// max: 100,
			extent: 4, 
			colorList: [
        {color: '#60E7FF', start: 'rgba(96, 231, 255, 1)', end: 'rgba(96, 231, 255, 0)'}, 
        {color: '#FFC860', start: 'rgba(255, 200, 96, 0.5)', end: 'rgba(255, 200, 96, 0.1)'},
        {color: '#FF41A4', start: 'rgba(247, 198, 204, 1)', end: 'rgba(251, 215, 236, 0)'}
      ],
			legendArr: [],
			legendShow: true,
			labelShow: false,
			areaShow: true,
			y_name: 'kW',
			tool_dw: '', 
			tool_name_x: '时间：', 
			tool_name_y: '数值：', 
		}
    let datas = []
    let series = {data: []}
    series = data.map(v => {
      datas = [...datas, ...v.data]
      attr.legendArr.push(v.name)
      if(v.data.length>20) attr.symbol = true
      let data = v.data
      return {data}
    })
    let xAxis = []
    let tempDatas = datas.sort((a, b) => a[2] - b[2])
    tempDatas.forEach(v => {
      let x = xAxis.find(a=>a == v[0])
      if(!x) xAxis.push(v[0])
      if(v[1] < 0) delete attr.min
    })
    drawChart(chart, id, attr, {series: series, xAxis: {data: xAxis}}, {});
	}

</script>
  
<style scoped lang="scss">

</style>
  