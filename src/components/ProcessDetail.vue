<template>
  <div class="topclass">
    <el-dialog v-model="state.isFalse" :title="state.title?state.title:'过程数据展示'" :before-close="onVisable" :draggable="true" :destroy-on-close="true" width="60%">
      <div class="layout-col maxHeight i15 f16 white" v-if="!proxy.isNull(state.form) && !proxy.isNull(state.form.res) && !proxy.isNull(state.form.res.result)">
        <!-- 数据展示 -->
        <div class="layout-col overlay p20">
          <!-- 曲线 -->
          <div class="ww100 h50x6 i15 ba1 p20 mb20">
            <div class="hh100 ww100" id="Line_data_record"></div>
          </div>
          <!-- 内容 -->
          <div class="layout-col ba1">
            <div class="row bgi22">
              <div :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i" v-show="v.show" :class="typeof(v.key) == 'object'?v.width +' '+ 'mlr5':v.width">{{v.name}}</div>
            </div>
            <div class="table">
              <div class="row cursor" :class="index%2 == 1?'bgi23':'bgi18'" v-for="(item, index) in state.list" :key="index" @click="handleClick('active', item)">
                <div v-show="v.show" :class="v.width" :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i">
                  <span v-if="typeof(v.key) == 'object'" class="cursor mlr5" :class="kk=='sensorcontrol'||kk=='sensoralarm'||kk=='sensorset'||kk=='add'||state.auth[kk] == false?'none':kk=='del'?'i8':'i21'" v-for="(vv, kk, ii) in v.key" :key="ii" @click.stop="handleClick(kk, item)">{{vv}}</span>
                  <span v-else-if="v.key=='*'">{{(state.page-1)*state.limit + index+1}}</span>
                  <span v-else-if="v.type == 'time'">{{item[v.key] == 0?'/':parseTime(item[v.key])}}</span>
                  <span v-else-if="v.type == 'select'" :class="find(v.list, [v.value, item[v.key]], 'color')?find(v.list, [v.value, item[v.key]], 'color'):''">
                    {{find(v.list, [v.value, item[v.key]], v.label)}}
                  </span>
                  <span v-else-if="v.type == 'switch'">
                    <el-switch v-model="item[v.key]" :active-text="v.value[1].name" :inactive-text="v.value[0].name" :active-value="v.value[1].value" :inactive-value="v.value[0].value" inline-prompt @change="handleClick('switch', item)"></el-switch>
                  </span>
                  <span v-else-if="v.type == 'input'"><el-input v-model="item[v.value]" placeholder="请输入" style="width: 150px;" size="small" /></span>
                  <span v-else-if="v.type == 'preload'&&v.filed">{{item[v.key]?item[v.key][v.filed]:''}}</span>
                  <span v-else-if="v.type == 'image'" class="flex-sc warp">
                    <div class="flex-sc" v-if="typeof(item[v.key]) == 'string'">
                      <el-image class="w25 h25 m2 rad3 cursor" v-if="item[v.key].length!=0" :src="I(item[v.key])" :preview-src-list="state.srcList" @click.stop="state.srcList= [];state.srcList.push(I(item[v.key]))" />
                      <span class="w50 h25 ca flex-sc" v-else>暂无</span>
                    </div>
                    <div class="flex-sc" v-else v-for="(img, ii) in item[v.key]" :key="ii">
                      <el-image :class="ii==0?'':'ml5'" class="w25 h25 rad3 cursor" :src="I(img)" :preview-src-list="state.srcList" @click.stop="state.srcList= [];state.srcList.push(I(img))" />
                    </div>
                  </span>
                  <span v-else>{{isNull(item[v.key]) && v.key!=''? '/' : item[v.key]}}</span>
                </div>
              </div>
              <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
            </div>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
  import ec from "@/utils/chart"
  const { drawChart } = ec()
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  // const route = useRoute()
  const state = reactive({
	  ...publicStore.$state,
    content: [],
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
    publicStore.rechart('Line_data_record')
    if(!state.isFalse) return
    state.form = Object.assign({}, val)
    state.remark = remark
    if(state.remark == 'average'){
      state.title = '响应速度过程'
      state.dw = 's'
      state.content = [
        { width: 'w70',   show: true, align: 'center', key: '*', name: '序号' },
        { width: 'w50x4', show: true, align: 'left', key: 'start', name: '开始时间', type: 'time' },  
        { width: 'w50x4', show: true, align: 'left', key: 'end', name: '结束时间', type: 'time' },
        { width: 'flex1', show: true, align: 'left', key: 'average', name: '响应速度(s)' },
      ]
    } else if(state.remark == 'acs'){
      state.title = '响应速率过程'
      state.dw = 'kW/s'
      state.content = [
        { width: 'w70',   show: true, align: 'center', key: '*', name: '序号' },
        { width: 'w50x4', show: true, align: 'left', key: 'start', name: '开始时间', type: 'time' },  
        { width: 'w50x4', show: true, align: 'left', key: 'end', name: '结束时间', type: 'time' },
        { width: 'w50x4', show: true, align: 'left', key: 'acs', name: '响应速率(kW/s)' },
        { width: 'w50x4', show: true, align: 'left', key: 'initial', name: '起始功率(kW)' },
        { width: 'flex1', show: true, align: 'left', key: 'arrival', name: '首个达标功率(kW)' },
      ]
    } else if(state.remark == 'accuracy'){
      state.title = '功率调节误差过程'
      state.dw = '%'
      state.content = [
        { width: 'w70',   show: true, align: 'center', key: '*', name: '序号' },
        { width: 'w50x4', show: true, align: 'left', key: 'start', name: '开始时间', type: 'time' },  
        { width: 'w50x4', show: true, align: 'left', key: 'end', name: '结束时间', type: 'time' },
        { width: 'w50x3', show: true, align: 'left', key: 'accuracy', name: '功率调节误差(%)' },
        { width: 'w50x3', show: true, align: 'left', key: 'initial', name: '起始功率(kW)' },
        { width: 'w50x3', show: true, align: 'left', key: 'target', name: '目标功率(kW)' },
        { width: 'flex1', show: true, align: 'left', key: 'avgpower', name: '平均调节功率(kW)' },
      ]
    }
    state.list = [...state.form.res.result]
    getChart()
          // { width: 'w50x2', show: true, align: 'left', key: 'average', name: '响应速度' },
      // { width: 'w50x2', show: true, align: 'left', key: 'acs', name: '响应速率' },
      // { width: 'w50x3', show: true, align: 'left', key: 'accuracy', name: '功率调节误差' },
    console.log("")
  }

  const getChart = async() => {
    await nextTick()
    let chart = [{name: `${state.title}曲线`, data: []}]
    chart[0].data = state.list.map((v, i) => {
      let start = proxy.parseTime(v.start, '{h}:{i}:{s}')
      let end = proxy.parseTime(v.end, '{h}:{i}:{s}')
      let timestamp = `${start} ${end}`
      let value = v[state.remark]? v[state.remark] : ''
      return [timestamp, value, v.start]
    })
    console.log("xxxcc", chart)
    setChart(chart)
  }

	const setChart = async(data) => {
		let chart = 'Line'
		let id = 'Line_data_record'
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
      legendX: 'right',
			legendShow: true,
			labelShow: false,
			areaShow: true,
			y_name: state.dw,
			tool_dw: '', 
			tool_name_x: '时间：', 
			tool_name_y: '数值：', 
		}
    if(state.tabs==2) {
      attr.y_name2 = '功率kW'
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
    max-height: 550px;
    min-height: 200px;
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