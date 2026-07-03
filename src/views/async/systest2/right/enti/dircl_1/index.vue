<template>
	<div class="layout-row">
		<div class="hh100 flex1 flex-col hidden">
			<div class="layout-col bo-i16-1 p15">
        <div class="ww100 p12 bod-i16-1 flex-sc" style="background: rgba(7, 55, 100, 0.7)">
					<div class="flex1 fontStyle">数据导入</div>
					<div class="flex-sc cursor bgi16 ptb8 plr12 rad2 ml15" @click.stop="handleClick('template')">
						<i-ep-pieChart  class="f12 fw mr5" />
						<span>下载测试模板</span>
					</div>
					<div class="flex-sc cursor bgi11 ptb8 plr12 rad2 ml15" @click.stop="handleClick('in')">
						<i-ep-setting class="f12 fw mr5" />
						<span>导入测试数据</span>
					</div>
				</div>
				<div class="layout-col mt15">
					<div class="ww100 flex-sc h50 plr10 mb1" style="background: rgba(7, 55, 100, 0.7)">
						<div class="fontStyle">数据展示</div>
					</div>	
					<div class="layout-col p15" style="background: rgba(7, 55, 100, 0.7)">
						<div class="ww100 hh100 flex-cc i15" v-if="isNull(state.data)"><span class="cursor" @click.stop="handleClick('in')">请导入数据</span></div>
						<div class="ww100 hh100 flex-col" v-else>
							<div class="ww100 flex-sc">
								<!-- 1 -->
								<div class="flex-sc mr50">
                  <span class="w80">场景类型：</span>
									<div class="flex1 flex-sc">
										<span class="i16">{{ publicStore.active.attr.scene?find(state.scenes, ['value', publicStore.active.attr.scene], 'name') : '' }}</span>
									</div>								
								</div>
								<!-- 2 -->
								<!-- <div class="flex-sc mr50">
                  <span class="w80">控制策略：</span>
									<div class="flex1 flex-sc">
										<span class="i16">{{ publicStore.active.attr.strategy?find(state.strategys, ['value', publicStore.active.attr.strategy], 'name') : '' }}</span>
									</div>								
								</div> -->
								<!-- 2 -->
								<div class="flex-sc" v-if="!isNull(publicStore.active.attr.fields)">
									<div class="flex-sc mr50">
										<span class="w80">开始调控：</span>
										<div class="flex1 flex-sc">
											<span class="i16">
												<span v-if="publicStore.active.attr.fields[0]['datetime']">
													<span v-if="publicStore.active.attr.fields[0]['datetime'][0]">{{ publicStore.active.attr.fields[0]['datetime'][0] }}</span>
												</span>
											</span>
										</div>								
									</div>
									<div class="flex-sc mr50">
										<span class="w80">结束调控：</span>
										<div class="flex1 flex-sc">
											<span class="i16">
												<span v-if="publicStore.active.attr.fields[0]['datetime']">
													<span v-if="publicStore.active.attr.fields[0]['datetime'][1]">{{ publicStore.active.attr.fields[0]['datetime'][1] }}</span>
												</span>
											</span>
										</div>								
									</div>
									<div class="flex-sc mr50">
										<span class="w80">调控功率：</span>
										<div class="flex1 flex-sc">
											<span class="i16">
												<span v-if="publicStore.active.attr.fields[0]['value']">
													<span v-if="publicStore.active.attr.fields[0]['value']">{{ publicStore.active.attr.fields[0]['value'] }} kW</span>
												</span>
											</span>
										</div>								
									</div>
								</div>
							</div>
							<div class="ww100 flex1 flex-col-ss p20 mt15" v-show="!isNull(state.data)">
                <div class="hh100 ww100" id="Line_datas"></div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
    <!-- 新增ImportData组件 -->
    <ImportDatax :state="state" ref="importRef"/>
	</div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
	const dictStore = proxy.dictStore()
  import ec from "@/utils/chart"
  const { drawChart } = ec()
	let importRef = $ref()
	const state = reactive({
		...publicStore.$state,
		model: 't_test_task',
    scenes: [
      {name: '削峰', value: 'peak_shaving'},
      {name: '填谷', value: 'valley_filling'},
      {name: '缓解重过载', value: 'alleviating_heavy_overload'},
      {name: '需求响应', value: 'demand_response'},
    ],
    strategys: [
      // {name: '自适应', value: '1'},
      {name: '经济优先', value: 'economically_optimal'},
      {name: '响应优先', value: 'response_priority'},
    ],
	})

	watch(() => publicStore.active, async(val, old) => {
		if(proxy.isNull(val)) return
		if(!proxy.isNull(old) && old.id == val.id) return
		console.log("监控dircl_1")
    // init(true)
	}, { immediate: false, deep: true });

  onMounted(async() => {
		console.log("初始化dircl_1")
    // init(true)
  })

  // 点击方法
  const handleClick = async(remark, val) => {
    if(remark == 'template'){
			const link = document.createElement('a');
			link.href = '/templates/virtual.xlsx';
			link.download = '测试模板.xlsx';
			link.click();
    }
    if (remark == 'in') {
      // 准备导入配置
      importRef.onVisable({},'', (dataList) => {
				// console.log("dataList---", dataList)
				publicStore.rechart('Line_datas')
        state.data = dataList
				if(proxy.isNull(state.data)) return 
				let attr = {}
				let res = {}
				let chart = [{name: '实际曲线', data: []}, {name: '目标曲线', data: []}]
				let value = ''
				if(!proxy.isNull(state.data[0])){
          let item = state.data[0][0]
					attr.terminal = 1000000
					attr.scene = item.scene?item.scene:''
					attr.strategy = item.strategy?item.strategy:''
					// let start = item.begintime? new Date(item.begintime).getTime() : ''
					// let end = item.endtime? new Date(item.endtime).getTime() : ''
					value = item.value?item.value:''
					attr.fields = [{datetime: [item.begintime?item.begintime:'', item.endtime?item.endtime:''], value: value}]
				}
				if(!proxy.isNull(state.data[1])){
					let min = 0
					let max = 0
					let target = 0
					let lists = state.data[1].map(v => {
						const isNumericTimestamp = /^-?\d+$/.test(String(v.timestamp).trim())
						v.timestamp += ''
						if(!isNumericTimestamp || !isFinite(v.value)){
							v.timestamp = Date.parse(v.timestamp) + ''
						}
						return v
					})
					lists = lists.sort((a,b)=>a.timestamp-b.timestamp)
          res.throughputpower = lists.map(v => { return {timestamp: v.timestamp, value: v.value} })
					if(!proxy.isNull(lists)) {
						let first = lists[0]
						// 削峰
						if(attr.scene == 'peak_shaving') target = Number(first.value) - Number(value)
						// 填谷
						if(attr.scene == 'valley_filling') target = Number(first.value) + Number(value)
						// 缓解重过载
						if(attr.scene == 'alleviating_heavy_overload') target = Number(first.value) + Number(value)
						// 需求响应
						if(attr.scene == 'demand_response') target = Number(first.value) + Number(value)
					}
          chart[0].data = lists.map(v => { 
						min = min == 0? v.timestamp : v.timestamp < min? v.timestamp : min
						max = max == 0? v.timestamp : v.timestamp > max? v.timestamp : max
						return [proxy.parseTime(v.timestamp, '{m}-{d} {h}:{i}:{s}'), v.value, v.timestamp] 
					})
					chart[1].data = [
						[proxy.parseTime(min, '{m}-{d} {h}:{i}:{s}'), target, min],
						[proxy.parseTime(max, '{m}-{d} {h}:{i}:{s}'), target, max],
					]
				}
				publicStore.active.attr = {...publicStore.active.attr, ...attr}
				publicStore.active.res = {...res}
				setTimeout(() => { 
          setChart(chart)
				}, 100)
				// console.log("publicStore.active---2", publicStore.active)
      }) 
    }
  }

	const setChart = async(data) => {
		let chart = 'Linee'
		let id = 'Line_datas'
		let attr = {
			// min: 0, 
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
			y_name: publicStore.active.type=='unit_7'||publicStore.active.type=='unit_8'?'℃' : 'kW',
			tool_dw: '', 
			tool_name_x: '日期：', 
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
</script>

<style lang="scss">
 
</style>
