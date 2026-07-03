<template>
  <div class="topclass">
    <el-dialog v-model="state.isFalse" :title="title?title:state.title?state.title:'设备数据展示'" :before-close="onVisable" :draggable="true" width="60%">
      <div class="layout-row maxHeight i15 f16 white" v-if="!proxy.isNull(state.form) && !proxy.isNull(state.form.res)">
        <div class="flex1 hh100 flex-col hidden p15">
          <div class="ww100 hh100 flex-col overlay bgi23">
            <div class="ww100 pl10 ptb10 cursor" 
            :class="state.active&&state.active.sensorid == item.sensorid?'bgi22 white': index%2 == 1?'bgi23':'bgi18'" 
            v-for="(item, index) in state.list" :key="index" 
            @click="state.active = {...item}">
              {{item.sensor_name}}
            </div>
          </div>
        </div>
        <div class="flex2 hh100 flex-col hidden white ptb15 pr15">
          <div class="ww100 flex-sc mb15">
            <div class="f16 flex1">{{ state.active?state.active.sensor_name:'' }}</div>
            <div class="flex-cc bgi11 ptb5 rad2 cursor w80 ml15" @click.stop="handleClick('out')">
              <span class="mr2">导出</span>
            </div> 
            <div class="flex-cc bgi1 ptb5 rad2 cursor w80 ml15" @click.stop="state.status =!state.status; state.active.status = state.status; publicStore.rechart('Line_datass')">
              <span class="mr2">{{ state.status?'图表':'列表' }}</span>
            </div> 
          </div>
          <div class="layout-col i15 ba1">
            <div class="hh100 ww100 p20" id="Line_datass" v-if="!state.status"></div>
            <div class="row bgi22" v-if="state.status">
              <div :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i" v-show="v.show" :class="typeof(v.key) == 'object'?v.width +' '+ 'mlr5':v.width">{{v.name}}</div>
            </div>
            <div class="layout-col" v-if="state.status">
              <div class="table">
                <div class="row cursor" :class="index%2 == 1?'bgi23':'bgi18'" v-for="(item, index) in !isNull(state.active.res) && !isNull(state.active.res.throughputpower)?state.active.res.throughputpower:[]" :key="index" @click="handleClick('active', item)">
                  <div v-show="v.show" :class="v.width" :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i">
                    <span v-if="typeof(v.key) == 'object'" class="cursor mlr5" :class="kk=='add'||state.auth[kk] == false?'none':kk=='del'?'i8':'i21'" v-for="(vv, kk, ii) in v.key" :key="ii" @click.stop="handleClick(kk, item)">{{vv}}</span>
                    <span v-else-if="v.key=='*'">{{(state.page-1)*state.limit + index+1}}</span>
                    <span v-else-if="v.type == 'time'">{{item[v.key] == 0?'/':parseTime(item[v.key])}}</span>
                    <span v-else-if="v.type == 'select'" :class="find(v.list, [v.value, item[v.key]], 'color')?find(v.list, [v.value, item[v.key]], 'color'):''">
                      {{find(v.list, [v.value, item[v.key]], v.label)}}
                    </span>
                    <span v-else>{{isNull(item[v.key]) && v.key!=''? '/' : item[v.key]}}</span>
                  </div>
                </div>
                <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
    <!-- 过程详情 -->
    <ProcessDetail ref="processDetailRef" />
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
    content: [
      { width: 'w60',   show: true, align: 'center', key: '*', name: '序号' },
      { width: 'w50x4', show: true, align: 'center',  key: 'timestamp', name: '采样时间', type: 'time' },
      { width: 'w100x4', show: true, align: 'center',  key: 'value', name: '功率（kW）', type: 'number' },
    ],
    export: [
      { key: 'timestamp', name: '采样时间' }, 
      { key: 'value', name: '功率（kW）' },   
    ],
  })
  const props = defineProps({
    title: {
      type: String,
      default: ()=>{return ''}
    },
  })

  // 打开关闭弹窗
  const onVisable = async(val?:any, remark?:string) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    publicStore.rechart('Line_datass')
    state.form = Object.assign({}, val)
    init()
  }

  const init = async() => {
    let args = `id='${state.form.id}'`
    let query = {model: 't_test_task_sensor_complete', args: args}
    let res = await publicStore.http({Api: query})
    let list = proxy.isNull(res)? [] : res
    list.forEach(item => {
      item.sensor_name = item.sensorid
      if(!proxy.isNull(item.res)) item.res = JSON.parse(item.res)
      if(!proxy.isNull(state.form.attr.childs)) {
        state.form.attr.childs.forEach(v => {
          if(!proxy.isNull(v.sensors)) {
            let sensor = v.sensors.find(s => s.id == item.sensorid)
            if(!proxy.isNull(sensor)) {
              item.sensor_name = sensor.name
            }
          }
        })
      }
    })
    if(!proxy.isNull(list)) state.active = list[0]
    state.list = [...list]
  }

  const handleClick = async(remark, val) => {
    if(remark == 'out'){
      let list = state.active.res.throughputpower.map(v => {
        v.timestamp = proxy.parseTime(v.timestamp)
        return v
      })
      let name = state.active.sensor_name + '-数据日志'
      proxy.handleExport(state.export, list, name)
    }
  }

  watch(() => state.active, async(val, old) => {
    if(proxy.isNull(val)) return
    if(proxy.isNull(old) && val == old) return
    if(proxy.isNull(val.res)) 
    if(proxy.isNull(val.res.throughputpower)) return
    await nextTick()
    let chart = []
    if(!proxy.isNull(val.res.throughputpower)) {
      let chartData = val.res.throughputpower.map(v => { return [proxy.parseTime(v.timestamp, '{h}:{i}:{s}'), v.value, Number(v.timestamp)] })
      chart.push({name: '功率曲线', data: chartData})
    }
    setChart(chart)
  }, { immediate: false, deep: true })

	const setChart = async(data) => {
		let chart = 'Linee'
		let id = 'Line_datass'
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

  // 暴露给父组件
  defineExpose({
    onVisable
  })
</script>

<style lang="scss" scoped>
  :deep(input:-webkit-autofill) {
    -webkit-text-fill-color: #f5f5f5 !important;
  }
  :deep(.el-dialog__body){
    padding: 0 !important;
  }
  .maxHeight{
    height: 500px !important;
  }
  .formula {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .fraction {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
  }
  .numerator {
    border-bottom: 1px solid currentColor;
    padding: 0 4px;
    text-align: center;
  }
  .denominator {
    padding: 0 4px;
    text-align: center;
  }
  .var {
    font-style: italic;
    font-family: 'Times New Roman', serif;
  }
  .sub {
    font-size: 0.75em;
  }
</style>