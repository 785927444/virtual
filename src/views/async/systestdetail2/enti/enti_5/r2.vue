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
    <GanRao />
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
    const length = publicStore.active.attr.fields.length
    const fields = publicStore.active.attr.fields[length-1]
    const value = fields.value
    const datetime = fields.datetime
    const start_time = Date.parse(datetime[0])
    const end_time = Date.parse(datetime[1])
    let chart = []
    if(!proxy.isNull(val.res.throughputpower)) {
      let chartData = val.res.throughputpower.map(v => { return [proxy.parseTime(v.timestamp, '{h}:{i}:{s}'), v.value, Number(v.timestamp)] })
      chart.push({name: '实际曲线', data: chartData})
    }
    if(val.attr.scene == 'alleviating_heavy_overload'){
      const pointsCount = 10
      const step = (end_time - start_time) / (pointsCount - 1)
      const chartData4 = Array.from({ length: pointsCount }, (_, i) => {
        const currentTime = start_time + i * step
        return [
          proxy.parseTime(currentTime, '{h}:{i}:{s}'),
          value,
          currentTime
        ]
      })
      chart.push({name: '阈值曲线', data: chartData4})
    }else{
      if(!proxy.isNull(val.generate) && !proxy.isNull(val.generate.fhqx)) {
        let maxData = null
        let chartData3 = val.generate.fhqx.map(v => { 
          if (!maxData || Number(v.timestamp) > Number(maxData.timestamp)) maxData = v
          return [proxy.parseTime(v.timestamp, '{h}:{i}:{s}'), v.value, Number(v.timestamp)] 
        })
        if(maxData){
          if(Number(maxData.timestamp) < end_time) {
            let addItem = [proxy.parseTime(end_time, '{h}:{i}:{s}'), maxData.value, Number(end_time)]
            if(!proxy.isNull(chartData3)) chartData3.push(addItem)
          }
        }
        chart.push({name: '目标功率', data: chartData3})
      }
    }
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
    let markTimes = []
    let alldatas = [...datas]
    if(!proxy.isNull(publicStore.active) && !proxy.isNull(publicStore.active.attr) && !proxy.isNull(publicStore.active.attr.interfere)) {
      publicStore.active.attr.interfere.forEach(v => {
        let t = new Date(v.interferetime).getTime()
        let time = proxy.parseTime(t, '{h}:{i}:{s}')
        let item = [time, '', t]
        alldatas.push(item)
        markTimes.push({time: time, name: '干扰项', value: time})
        series.forEach((v, n) => {
          if ( n == 0) {
            let data = v.data
            let leftPoint = null
            let rightPoint = null
            const sortedData = [...data].sort((a, b) => a[2] - b[2])
            for (let i = 0; i < sortedData.length; i++) {
              const current = sortedData[i]
              if (current[2] < t) {
                leftPoint = current 
              } else if (current[2] > t) {
                rightPoint = current
                break
              }
            }
            if(!proxy.isNull(leftPoint)) leftPoint[3] = time
            if(!proxy.isNull(rightPoint)) rightPoint[3] = time
            // console.log(`左侧点:`, leftPoint)
            // console.log(`右侧点:`, rightPoint)
          }
        })
      })
    }
    let tempDatas = alldatas.sort((a, b) => a[2] - b[2])
    tempDatas.forEach(v => {
      let x = xAxis.find(a=>a == v[0])
      if(!x) xAxis.push(v[0])
      if(v[1] < 0) delete attr.min
    })
    if(!proxy.isNull(markTimes)) attr.markTimes = markTimes

    drawChart(chart, id, attr, {series: series, xAxis: {data: xAxis}}, {});
	}

</script>
  
<style scoped lang="scss">

</style>
  