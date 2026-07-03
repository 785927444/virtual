<template>
  <div class="layout-col">
  <!-- <div class="ww100 flex-col-ss h50x8 hidden"> -->
		<!-- 标题 -->
		<aa-title title="趋势曲线图">
      <template #right-content>
        <div class="flex-sc cursor bgi16 ptb4 plr12 rad2 mr15" v-if="state.tabs==2" @click="state.tabs=1;getInit()">隐藏功率曲线</div>
        <div class="flex-sc cursor bgi16 ptb4 plr12 rad2 mr15" v-if="state.tabs!=2" @click="state.tabs=2;getInit()">显示功率曲线</div>
      </template>
    </aa-title>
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
    tabs: 2,
  })

  watch(() => publicStore.active, async(val, old) => {
    if(proxy.isNull(val)) return
    if(proxy.isNull(val.res)) return
    await nextTick();
    getInit()
  }, { immediate: false, deep: true });

  const getInit = () => {
    let val = {...publicStore.active}
    if(!proxy.isNull(val.res.throughput)) {
      let chartData = val.res.throughput.map(v => { return [proxy.parseTime(v.timestamp, '{h}:{i}:{s}'), v.value, Number(v.timestamp)] })
      let chart = [{name: '实际曲线', data: chartData}]
      getChartData(chart)
      if(state.tabs==2) {
        if(!proxy.isNull(val.res.throughputpower)) {
          chart.push({name: '功率曲线', data: val.res.throughputpower.map(v => { return [proxy.parseTime(v.timestamp, '{h}:{i}:{s}'), v.value, Number(v.timestamp)] })})
        }
      }
      setChart(chart)
    }
  }

  // 自动获取曲线
  const getChartData = (data) => {
    if(publicStore.active.type.indexOf('unit')==-1) return 
    const chart = [{name: '目标曲线', data: []}]
    if(!proxy.isNull(publicStore.active.attr.fields)){
      publicStore.active.attr.fields.forEach((v, i) => {
        if(!proxy.isNull(v.datetime) && (v.value || v.value == 0)) {
          const length = publicStore.active.attr.fields.length
          v.datetime.forEach((vv, ii) => {
            const currentTime = new Date(vv).getTime()
            const newTime = currentTime + 0
            const currentDate = proxy.parseTime(currentTime, '{m}-{d} {h}:{i}:{s}')
            const newDate = proxy.parseTime(newTime, '{m}-{d} {h}:{i}:{s}')
            if(i!=0) {
              if(ii==0) {
                chart[0].data.push([currentDate, publicStore.active.attr.fields[i-1].value, currentTime])
              }
              if(i==length-1 && ii!=0) {
                chart[0].data.push([currentDate, v.value, currentTime])
              }else{
                chart[0].data.push([newDate, v.value, newTime])
              }
            }else{
              chart[0].data.push([currentDate, publicStore.active.attr.fields[i].value, currentTime])
            }
          })
        }
      })
      data.push(chart[0])
    }
  }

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
      legendX: 'center',
			legendShow: true,
			labelShow: false,
			areaShow: true,
			y_name: publicStore.active.type=='unit_7'||publicStore.active.type=='unit_8'?'℃' : publicStore.active.type=='unit_3'||publicStore.active.type=='unit_4'?'%' : 'kW',
			tool_dw: '', 
			tool_name_x: '日期：', 
			tool_name_y: '数值：', 
		}
    if(state.tabs==2) {
      attr.y_name2 = 'kW'
      attr.y_name2_i = 2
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
  