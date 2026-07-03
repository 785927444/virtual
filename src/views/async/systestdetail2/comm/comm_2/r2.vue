<template>
  <div class="ww100 flex-col">
		<!-- 标题 -->
		<aa-title title="数据分析与监测"><template #right-content></template></aa-title>
    <!-- 内容 -->
    <div class="ww100 flex-col i15 ba1 p20" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">
      <div class="ww100 flex-col" :class="index==0?'':'mt15'" v-for="(item, index) in publicStore.active.attr.childs?publicStore.active.attr.childs:[]" :key="index">
        <!-- <div class="fontStyle bs p10 " v-if="!isNull(publicStore._public) && !isNull(publicStore._public.deviceTypes)">{{find(publicStore._public.deviceTypes, ['type', item['type']], 'name')}}</div> -->
        <div class="flex-col h100x4 ww100 hidden" v-for="(v, i) in !isNull(item.items)?item.items:[]" :key="i">
          <!-- 标题 -->
          <div class="ww100 flex-bc plr10 bs" style="border-bottom: none;">  
            <span class="flex-sc white h42">
              <span class="mr25" v-if="!isNull(item.sensors)">待测设备：{{v.sensor_id? find(item.sensors, ['id', v.sensor_id], 'name') : ''}}</span>
              <!-- <span class="mlr5">-</span> -->
              <span class="mr25" v-if="!isNull(item.meas)">控制属性：{{v.code? find(item.meas, ['code', v.code], 'name') : ''}}</span>
              <!-- <span class="mlr5">-</span> -->
              <span class="mr25" v-if="!isNull(item.meas)">测量属性：{{v.code2? find(item.meas, ['code', v.code2], 'name') : ''}}</span>
              <span v-if="find(publicStore._public.templateControls, ['code', v.code], 'action_type') != 'count'">
                【
                <span v-for="(vx, ix) in find(publicStore._public.templateControls, ['code', v.code], 'action')">
                  <span v-if="ix!=0" class="mlr15">|</span>
                  <span>名称：{{vx.action_name}}</span>
                  <span class="mlr5">-</span>
                  <span>值：{{vx.action_code}}</span>
                </span>
                】
              </span>
            </span>
            <div class="flex-ec bgi11 ptb3 plr6 rad2 cursor" @click.stop="handleClick('out',item, v, publicStore._public[`RecordData_${i}`])">
              <span class="mr2 white">导出</span>
            </div> 
          </div>
          <!-- 内容 -->
          <div class="layout-row p20 bs">
            <!-- 列表 -->
            <div class="flex2 layout-col">
              <div class="row bgi22">
                <div :style="{textAlign: vvv.align}" v-for="(vvv, iiii) in state.content" :key="iiii" v-show="vvv.show" :class="typeof(vvv.key) == 'object'?vvv.width +' '+ 'mlr5':vvv.width">
                  <span v-if="vvv.key == 'value'">
                    <span>{{vvv.name}}</span>
                    <span v-if="v.sensor_id && publicStore._public && publicStore._public.devices">
                      <span v-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'airconditioner' && v.code == '2024'">℃</span>
                      <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'centralair' && v.code == 'room_Temperature_set'">℃</span>
                      <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'photovoltaic' && v.code == 'C_AGC'">kW</span>
                      <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'energy' && v.code == 'Input_Power_Control'">kW</span>
                      <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'charge' && v.code == 'Input_Power_Control'">kW</span>
                      <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'FAN' && v.code == 'Max_Pwr_Set'">kW</span>
                    </span>
                  </span>
                  <span v-else>{{vvv.name}}</span>
                </div>
              </div>
              <div class="layout-col">
                <div class="table">
                  <div class="row cursor" :class="indexs%2 == 1?'bgi23':'bgi18'" v-for="(items, indexs) in !isNull(publicStore._public) && !isNull(publicStore._public[`RecordData_${i}`])?publicStore._public[`RecordData_${i}`]:[]" :key="i+indexs" @click="handleClick('active', items)">
                    <div v-show="vvv.show" :class="vvv.width" :style="{textAlign: vvv.align}" v-for="(vvv, iiii) in state.content" :key="iiii">
                      <span v-if="typeof(vvv.key) == 'object'" class="cursor mlr5" :class="kk=='add'||state.auth[kk] == false?'none':kk=='del'?'i8':'i21'" v-for="(vv, kk, ii) in vvv.key" :key="ii">{{vv}}</span>
                      <span v-else-if="vvv.key=='*'">{{(state.page-1)*state.limit + indexs+1}}</span>
                      <span v-else-if="vvv.type == 'time'">{{items[vvv.key] == 0?'/':parseTime(items[vvv.key])}}</span>
                      <span v-else-if="vvv.type == 'select'" :class="find(vvv.list, [vvv.value, items[vvv.key]], 'color')?find(vvv.list, [vvv.value, items[vvv.key]], 'color'):''">
                        {{find(vvv.list, [vvv.value, items[vvv.key]], vvv.label)}}
                      </span>
                      <span v-else-if="vvv.key == 'value'">
                        <span v-if="find(publicStore._public.templateControls, ['code', v.code], 'action_type') == 'count'">{{isNull(items[vvv.key]) && vvv.key!=''? '/' : items[vvv.key]}}</span>
                        <span v-else>{{ find(find(publicStore._public.templateControls, ['code', v.code], 'action'), ['action_code', items[vvv.key]], 'action_name')? find(find(publicStore._public.templateControls, ['code', v.code], 'action'), ['action_code', items[vvv.key]], 'action_name') : items[vvv.key] }}</span>
                      </span>
                      <span v-else>{{isNull(items[vvv.key]) && vvv.key!=''? '/' : items[vvv.key]}}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <!-- 曲线 -->
            <div class="flex3 hh100 ml20 flex-col hidden">
              <div class="hh100 ww100 hidden" :id="`Line_data_${v.sensor_id}_${v.code}`"></div>
            </div>
          </div>
        </div>
      </div>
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
    content: [
      { width: 'w60',   show: true, align: 'center', key: '*', name: '序号' },
      { width: 'w50x4', show: true, align: 'center',  key: 'timestamp', name: '测量时间', type: 'time' },
      { width: 'w50x2', show: true, align: 'center',  key: 'value', name: '测量值' },
      { width: 'w80', show: true, align: 'center',  key: 'error', name: '误差%' },
      { width: 'w80', show: true, align: 'center',  key: 'result', name: '结果' },
    ],
    export: [
      { key: 'timestamp', name: '采样时间' }, 
      // { key: 'value2', name: '目标值' }, 
      { key: 'value', name: '测量值' }, 
      { key: 'error', name: '误差%' }, 
      { key: 'result', name: '结果' },
    ],
  })

  watch(() => publicStore.active, async(val, old) => {
    // console.log("publicStore.active---", publicStore.active)
    if(proxy.isNull(val)) return
    if(proxy.isNull(val.res)) return
    if(proxy.isNull(val.attr)) return
    if(proxy.isNull(val.attr.childs)) return
    await nextTick();
    // console.log('val.res.childs---', val.res.childs)
    val.res.childs.forEach(v => {
      v.items.forEach((vv, ii) => {
        if(!proxy.isNull(vv.throughput)){
          let id = `Line_data_${vv.sensor_id}_${vv.code}`
          let list = []
          let chartData = []
          let chartData2 = []
          let errorData2 = []
          // let control = publicStore._public.templateControls.find(a=>a.sensor_type == v.type && a.code == vv.code)
          vv.throughput.forEach(vvv => {
            list.unshift({...vvv})
            // if(control && control.action && control.action_type != 'count'){
            //   let action = control.action.find(b=>b.action_code == vvv.value)
            //   let action2 = control.action.find(c=>c.action_code == vvv.value2)
            //   if(action) vvv.value = action.action_name
            //   if(action2) vvv.value2 = action2.action_name
            // }
            chartData.push([proxy.parseTime(vvv.timestamp, '{h}:{i}:{s}'), vvv.value, vvv.timestamp]) 
            chartData2.push([proxy.parseTime(vvv.timestamp, '{h}:{i}:{s}'), vvv.value2, vvv.timestamp])
            errorData2.push([proxy.parseTime(vvv.timestamp, '{h}:{i}:{s}'), vvv.error, vvv.timestamp])
          })
          let chart = [
            {name: '实际曲线', data: chartData},
            {name: '目标曲线', data: chartData2},
            {name: '误差曲线', data: errorData2},
          ]
          setChart1(chart, id)
          // let charterror = [{name: '误差曲线', data: errorData2}]
          // setChart1(charterror, id+'error')
          publicStore._public[`RecordData_${ii}`] = [...list]
        }
      })
    })
  }, { immediate: false, deep: true });

	const setChart1 = async(data, id) => {
		let chart = 'Linee'
    let colorList = [
      {color: '#60E7FF', start: 'rgba(96, 231, 255, 1)', end: 'rgba(96, 231, 255, 0)'}, 
      {color: '#FFC860', start: 'rgba(255, 200, 96, 0.5)', end: 'rgba(255, 200, 96, 0.1)'},
      {color: '#FF41A4', start: 'rgba(247, 198, 204, 1)', end: 'rgba(251, 215, 236, 0)'}
    ]
    if(id.indexOf('error') != -1) {
      colorList = [
        {color: '#FF41A4', start: 'rgba(247, 198, 204, 1)', end: 'rgba(251, 215, 236, 0)'},
        {color: '#60E7FF', start: 'rgba(96, 231, 255, 1)', end: 'rgba(96, 231, 255, 0)'}, 
        {color: '#FFC860', start: 'rgba(255, 200, 96, 0.5)', end: 'rgba(255, 200, 96, 0.1)'},
      ]
    }
    let attr = {
			min: 0, 
			// max: 100,
      min2: 0, 
      // max2: 100, 
			extent: 4, 
			colorList: colorList,
			legendArr: [],
      legendX: 'center',
			legendShow: true,
			labelShow: false,
			areaShow: true,
			y_name: '测量值',
      y_name2: '误差%',
      y_name2_i: 2,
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

  const handleClick = async(remark, item, val, data) => {
    if(remark == 'out'){
      let control = publicStore._public.templateControls.find(a=>a.sensor_type == item.type && a.code == val.code)
      let list = data.map(v => {
        if(control && control.action && control.action_type != 'count'){
          let action = control.action.find(b=>b.action_code == v.value)
          let action2 = control.action.find(c=>c.action_code == v.value2)
          if(action) v.value = action.action_name
          if(action2) v.value2 = action2.action_name
        }
        v.timestamp = proxy.parseTime(v.timestamp)
        return v
      })
      let title = ''
      if(!proxy.isNull(item.sensors) && val.sensor_id) {
        let sensor_name = proxy.find(item.sensors, ['id', val.sensor_id], 'name')
        title += sensor_name + '-'
      }
      if(!proxy.isNull(item.meas) && val.code) {
        let meas_name = proxy.find(item.meas, ['code', val.code], 'name')
        title += meas_name + '-'
      }
      let name = title + '数据日志'
      proxy.handleExport(state.export, list, name)
    }
  }
</script>
  
<style scoped lang="scss">

</style>
  