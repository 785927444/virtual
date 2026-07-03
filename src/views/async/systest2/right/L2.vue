<template>
	<div class="layout-col" style="border-top: none;">
    <div class="layout-row">
      <!-- 选择设备 -->
      <div class="layout-col">
        <!-- 标题 -->
        <div class="ww100 flex-sc h40 plr10 bgi22">
          <div class="white" @click="tabss">关联设备</div>
          <div class="flex1 flex-ec">
            <span class="cursor i7 flex-ec" @click.stop="regulateRef.onVisable()" v-if="publicStore.active.attr && publicStore.active.attr.strategy && (publicStore.active.type.indexOf('enti')!=-1 || publicStore.active.type.indexOf('calc')!=-1)">
              <span class="w15 h15 flex-cc"><i-ep-setting /></span>
              <span class="ml5 mr5">成本</span>
            </span>
          </div>
        </div>
        <!-- 内容 -->
        <div class="layout-col">
          <div class="table" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr) && !isNull(publicStore.active.attr.terminal) && !isNull(publicStore._public) && !isNull(publicStore._public.childs)">
            <div class="ww100 flex-col cursor" v-for="(item, index) in !isNull(publicStore._public)&&publicStore._public.childs?publicStore._public.childs:[]" :key="index" :class="index%2 == 1?'bgi23':'bgi18'">
              <div class="row" style="padding: 6px 2px;">
                <div class="flex-sc flex1" style="display: flex;" @click.stop="handleClick('active', item)">
                  <div class="w30">
                    <span class="w14 h14 rad100 m-auto cursor flex-cc p2" :class="!isNull(publicStore.active.attr.childs)&&publicStore.active.attr.childs.find(a=>a.type == item['type'])?'bgi16 white':'bg-white'">
                    <i-ep-select v-if="!isNull(publicStore.active.attr.childs)&&publicStore.active.attr.childs.find(a=>a.type == item['type'])" class="f10" />
                    </span>
                  </div>
                  <div class="flex-sc">
                    <span v-if="!isNull(publicStore._public) && !isNull(publicStore._public.deviceTypes)">{{find(publicStore._public.deviceTypes, ['type', item['type']], 'name')}}</span>
                    <span v-else>{{ item['type'] }}</span>
                  </div>
                  <!-- 成本 -->
                  <div class="flex-sc" v-if="publicStore.active.attr && publicStore.active.attr.strategy && !isNull(publicStore._public.RegulateCost) && (publicStore.active.type.indexOf('enti')!=-1 || publicStore.active.type.indexOf('calc')!=-1)">
                    <div class="ml15 flex-sc">
                      <span>【成本价】：</span>
                      <div class="flex1"> 
                        <span>{{ find(publicStore._public.RegulateCost, ['type', item['type']], 'regulate_cost') }}</span>
                        <!-- <el-input class="ww100" v-model="item['price']" type="number" placeholder="输入数字" size="small" @change="handleClick('change', item)" /> -->
                      </div>
                    </div>
                    <div class="f12 ml5 mr5">{{ find(publicStore._public.RegulateCost, ['type', item['type']], 'cost_unit') }}</div>
                  </div>
                </div>
                <!-- 属性 -->
                <!-- <div class="w50x3" v-if="!isNull(item.meas) && !isNull(configStore.user) && configStore.user.role_id == '1'"></div> -->
                <div class="w50x4 flex-sc" style="display: flex;" v-if="!isNull(item.meas) && !isNull(configStore.user) && publicStore.active.type.indexOf('unit')!=-1">
                  <span>控制点：</span>
                  <div class="flex1 flex-sc">
                    <el-select class="ww100" v-model="item.code" placeholder="控制点" clearable filterable size="small" @change="handleClick('change', item)">
                      <el-option v-for="sel in publicStore._public&&publicStore._public.templateControls?publicStore._public.templateControls.filter(a=>a.sensor_type == item.type):[]" :key="sel['code']" :value="sel['code']" :label="sel['name']" />
                    </el-select>
                  </div>
                </div>
                <!-- <div class="w50x2" v-else><el-input style="width: 100%;" v-model="v.code" placeholder="测量属性" /></div> -->
                <!-- 设备 -->
                <div class="flex-ec i7" style="display: flex;" @click.stop="state.timer = true; getInitList(item)">
                  <span class="cursor bo-i7-1 i7 rad100 p2 w13 h13 flex-cc"><i-ep-plus /></span>
                  <span class="ml5 mr5">设备</span>
                </div>
              </div>
              <!-- 设备选择 -->
              <div class="ww100 flex-sc plr5 pb5 warp" v-if="!isNull(publicStore.active.attr.childs) && !isNull(find(publicStore.active.attr.childs, ['type', item.type], 'items'))">
                <div class="ww25 flex-sc p5 cursor" style="padding-top: 5px; padding-bottom: 5px;" v-for="(v, i) in find(publicStore.active.attr.childs, ['type', item.type], 'items')" :key="i">
                  <div class="ww100 flex-sc rad2 ptb5 plr10 f12" style="background: rgba(0, 216, 255, 0.3)" v-if="!isNull(item.sensors)" @click.stop="find(publicStore.active.attr.childs, ['type', item.type], 'items').splice(i, 1)" >
                    <span class="flex1 line1">{{ find(item.sensors, ['id', v.sensor_id], 'name') }}</span>
                    <i-ep-circle-close class="cursor i7" />
                  </div>
                  <div class="w50x4 pr10" v-else>{{ v.sensor_id }}</div>
                </div>
              </div>
              <div class="ww100 flex-col" v-else></div>
            </div>
            <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
          </div>
          <div class="ww100 hh100 flex-cc mmt5" v-else>无关联设备</div>
        </div>
      </div>
      <!-- 已选设备 -->
      <div class="layout-col bol-i16-1" v-if="isNull(publicStore.active) && !isNull(publicStore.active.attr) && !isNull(publicStore._public) && (publicStore.active.type.indexOf('enti')!=-1 || publicStore.active.type.indexOf('calc')!=-1)">
        <!-- 标题 -->
        <div class="ww100 flex-sc h40 plr10 bgi22">
          <div class="white" @click="tabss">已选设备</div>
          <div class="flex1 flex-ec"></div>
        </div>
        <!-- 内容 -->
         <div class="layout-col">
          <div class="layout-col overlay" v-if="!isNull(publicStore.active.attr.childs)">
            <div class="p5" :class="i%2 == 1?'bgi23':'bgi18'" v-for="(v, i) in publicStore.active.attr.childs" :key="i">
              <div class="ww100 flex-col">
                <!-- <div>终端：{{ find(publicStore._public.terminals, ['id', item.terminal], 'name') }}</div> -->
                <div class="p5 flex-sc">设备类型：
                  <span v-if="publicStore._public.deviceTypes">{{ find(publicStore._public.deviceTypes, ['type', v.type], 'name') }}</span>
                  <span class="tr flex1">已选：{{ !isNull(v.items)?v.items.length:0 }}个</span>
                </div>
                <div class="p5 flex-ss">
                  <div>已选设备：</div>
                  <div v-if="!isNull(v.items) && !isNull(publicStore._public.devices)" class="flex1 flex-sc warp hidden">
                    <div class="ww49 mml1 mb5 flex-sc rad2 ptb5 plr10 f12" style="background: rgba(0, 216, 255, 0.3)" v-for="(vv, ii) in !isNull(v.items)?v.items:[]" :key="ii">
                      <span class="ww100 line1">
                        {{ find(publicStore._public.devices, ['id', vv.sensor_id], 'name') }}
                      </span>
                    </div>
                  </div>
                  <div class="w50x4 i15" v-else>无</div>
                </div>
              </div>
            </div>
          </div>
          <div class="ww100 hh100 flex-cc" v-else>请选择设备</div>
         </div>
      </div>
    </div>
    <!-- 设置 -->
    <el-dialog v-model="state.isFalse" title="选择设备" :draggable="true" width="72%" :before-close="onVisables" >
      <div class="ww100 flex-col ce plr10" v-if="!isNull(publicStore.active.attr) && !isNull(publicStore.active.attr)">
        <div class="ww100 flex-col hidden" v-if="!isNull(state.item)">
          <div class="ww100 h100x5 flex-col" v-if="!isNull(state.item.sensors)">
            <div class="ww100 flex-sc white mb20">
              <span class="i15">区域：</span>
              <span class="w50x4">
                <el-select size="large" style="width: 100%;" v-model="state.bay1" placeholder="选择区域" clearable filterable>
                  <el-option v-for="sel in !isNull(state.bays)?state.bays:[]" :key="sel['value']" :value="sel['value']" :label="sel['name']" />
                </el-select>
              </span>
              <span class="i15 ml15">工况：</span>
              <span class="w50x4">
                <el-select size="large" style="width: 100%;" v-model="state.offline1" placeholder="选择工况" clearable filterable>
                  <el-option v-for="sel in offlines" :key="sel['value']" :value="sel['value']" :label="sel['name']" />
                </el-select>
              </span>
              <span class="i15 ml15">设备：</span>
              <span class="w50x4"><el-input size="large" style="width: 100%;" v-model="state.search1" placeholder="输入设备" /></span>
              <span class="rad4 ptb8 plr20 flex-cc cursor bgi16 white ml15 f16" @click.stop="handleClick('controls')">批量控制</span>
              <span class="flex1 tr i15 f18">
                <span class="ml20">在线:<span class="f24 mlr5 fw">{{ state.online_sum1 }}</span></span>
                <span class="ml20">可选:<span class="f24 mlr5 fw">{{ state.sum1 }}</span></span>
              </span>
            </div>
            <div class="row bgi22">
              <div :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i" v-show="v.show" :class="typeof(v.key) == 'object'?v.width +' '+ 'mlr5':v.width">
                <span v-if="v.key=='-'">
                   <span v-if="publicStore.active.type.indexOf('unit')!=-1">选择</span>
                  <span v-else class="flex-cc cursor" @click.stop="handleClick('clicks')">
                    <span class="w14 h14 rad2 cursor flex-cc p2 mr10" :class="state.click?'bgi16 white':'bg-white'"><i-ep-select v-if="state.click" class="f10" /></span>
                  </span>
                </span>
                <span v-else>{{v.name}}</span>
              </div>
            </div>
            <div class="table">
              <div class="row cursor" :class="index%2 == 1?'bgi23':'bgi18'" :key="index" @click="handleClick('click', item)" v-for="(item, index) in 
              state.bay1&&!state.offline1&&!state.search1?state.item.sensors.filter(a => a.bayNum == state.bay1): 
              !state.bay1&&state.offline1&&!state.search1?state.item.sensors.filter(a => a.offline == state.offline1):
              !state.bay1&&!state.offline1&&state.search1?state.item.sensors.filter(a => a.name.indexOf(state.search1)!=-1):
              state.bay1&&!state.offline1&&state.search1?state.item.sensors.filter(a => a.bayNum == state.bay1&&a.name.indexOf(state.search1)!=-1):
              state.bay1&&state.offline1&&!state.search1?state.item.sensors.filter(a => a.bayNum == state.bay1&&a.offline == state.offline1):
              !state.bay1&&state.offline1&&state.search1?state.item.sensors.filter(a => a.offline == state.offline1&&a.name.indexOf(state.search1)!=-1):
              state.bay1&&state.offline1&&state.search1?state.item.sensors.filter(a => a.bayNum == state.bay1&&a.offline == state.offline1&&a.name.indexOf(state.search1)!=-1):
              state.item.sensors" >
                <div v-show="v.show" :class="v.width" :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i">
                  <span v-if="typeof(v.key) == 'object'" class="cursor mlr5" :class="kk=='del'?'i8':'i21'" v-for="(vv, kk, ii) in v.key" :key="ii" @click.stop="handleClick(kk, item)">{{vv}}</span>
                  <span v-else-if="v.key=='*'">{{(state.page-1)*state.limit + index+1}}</span>
                  <span v-else-if="v.key=='-'" class="flex-cc">
                    <span class="w14 h14 rad2 cursor flex-cc p2 mr10" :class="item.click?'bgi16 white':'bg-white'"><i-ep-select v-if="item.click" class="f10" /></span>
                  </span>
                  <span v-else-if="v.key == 'Power'">
                    <!-- 分体空调 -->
                    <span v-if="item.type == 'airconditioner'">{{isNull(item['Total_Power'])? '/' : item['Total_Power']}}</span>
                    <!-- 中央空调 -->
                    <span v-else-if="item.type == 'airconditionerfz'">{{isNull(item['T_Power'])? '/' : item['T_Power']}}</span>
                    <!-- 光伏设备 -->
                    <span v-else-if="item.type == 'photovoltaic'">{{isNull(item['Total_active_power'])? '/' : item['Total_active_power']}}</span>
                    <!-- 风机设备 -->
                    <span v-else-if="item.type == 'FAN'">{{isNull(item['Inv_Power'])? '/' : item['Inv_Power']}}</span>
                    <!-- 充电设备 -->
                    <span v-else-if="item.type == 'charge'">{{isNull(item['Input_Power'])? '/' : item['Input_Power']}}</span>
                    <!-- 储能设备 -->
                    <span v-else-if="item.type == 'energy'">{{isNull(item['Total_active_power'])? '/' : item['Total_active_power']}}</span>
                    <!-- 智能电表 -->
                    <span v-else-if="item.type == 'METER'">{{isNull(item['Total_active_power'])? '/' : item['Total_active_power']}}</span>
                    <!-- RLC负载 -->
                    <span v-else-if="item.type == 'RLC'">{{isNull(item['Total_active_power'])? '/' : item['Total_active_power']}}</span>
                    <!-- 其他 -->
                    <span v-else>{{isNull(item['Total_active_power'])? '/' : item['Total_active_power']}}</span>
                  </span>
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
      <div class="ww100 flex-ec mt15 pr20 white">
        <div class="rad4 ptb10 plr25 tc ml20 cursor bgc" @click.stop="onVisables">取 消</div>
        <div class="rad4 ptb10 plr25 tc ml20 cursor bgi1" @click.stop="state.timer = false; handleClick('add', state.item)">确 定</div>
      </div>
    </el-dialog>
    <RegulateCost ref="regulateRef" />
    <Ctrl :state="state" ref="ctrlRef" />
    <Ctrls :state="state" ref="ctrlsRef" />
	</div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
  import scheduled from "@/utils/scheduled"
  const { createScheduled } = scheduled()
  let regulateRef = $ref()
  let ctrlRef = $ref()
  let ctrlsRef = $ref()
  const offlines = [
    {value: '1', name: '离线', color: 'i6'},
    {value: '0', name: '在线', color: 'i12'},
    {value: '-1', name: '故障', color: 'i8'},
  ]
  const content = [
    { width: 'w50',   show: true, align: 'center', key: '-', name: '选择' }, 
    { width: 'w50',   show: true, align: 'center', key: '*', name: '序号' },
    { width: 'w50x5', show: true, align: 'left', key: 'name', name: '名称' }, 
    { width: 'w50x3', show: true, align: 'center', key: 'Power', name: '实时功率(kW)' },
    { width: 'w50x3', show: true, align: 'center', key: 'DB_Power', name: '电表功率(kW)' },
    { width: 'w50x3', show: true, align: 'center', key: 'scale', name: '额定功率(kW)' },
    { width: 'w50x2', show: true, align: 'center', key: 'offline', name: '在线状态', type: 'select', list: offlines, label: 'name', value: 'value' },  
    { width: 'flex1', show: true, align: 'right', key: {control: '控制'},  name: '操作' },
  ]
	const state = reactive({
		...publicStore.$state,
    content: [
      { width: 'w50',   show: true, align: 'center', key: '-', name: '选择' }, 
      { width: 'w50',   show: true, align: 'center', key: '*', name: '序号' },
      { width: 'w50x5', show: true, align: 'left', key: 'name', name: '名称' }, 
      { width: 'w50x3', show: true, align: 'center', key: 'Power', name: '实时功率(kW)' },
      { width: 'w50x3', show: true, align: 'center', key: 'DB_Power', name: '电表功率(kW)' },
      { width: 'w50x3', show: true, align: 'center', key: 'scale', name: '额定功率(kW)' },
      { width: 'w50x2', show: true, align: 'center', key: 'offline', name: '在线状态', type: 'select', list: offlines, label: 'name', value: 'value' },  
      { width: 'flex1', show: true, align: 'right', key: {control: '控制'},  name: '操作' },
    ],
    item: {}
	})
	// 父子双向绑定
	const props = defineProps(['childs'])
	// 父子绑定方法
	const emit = defineEmits(['init'])

  onMounted(async() => {
    createScheduled("devices", 5 * 1000, () => { 
      if(state.timer) getData()
    })
  })

  // 点击方法
  const handleClick = (remark, val) => {
    if(proxy.isNull(publicStore.active)) return publicStore.active = {}
    if(proxy.isNull(publicStore.active.attr)) publicStore.active.attr = {}
    if(proxy.isNull(publicStore.active.attr.childs)) publicStore.active.attr.childs = []
    // console.log('val', val)
    if(remark == 'front') {
      publicStore.active.attr.front = '1' 
    }
    if(remark == 'add'){
      let child = publicStore.active.attr.childs.find(a =>a.type == val.type) 
      if(!child) {
        child = {type: val.type, terminal: val.terminal?val.terminal:'', code: '', items: [], price_type: '', price: ''}
        if(publicStore.active.type.indexOf('enti')==-1 && publicStore.active.type.indexOf('calc')==-1) publicStore.active.attr.childs = []
        if(!proxy.isNull(publicStore._public.childs)){
          let item = publicStore._public.childs.find(a=>a.type == val.type)
          if(item) {
            child.code = item.code
            child.price = item.price
          }
        }
        publicStore.active.attr.childs.push(child)
      }
      if(proxy.isNull(child.items)) child.items = []
      val.sensors.forEach(v => {
        if(v.click) {
          let exist = child.items.find(a=>a.sensor_id == v.id)
          if(!exist){
            let item = {sensor_id: v.id, code: val.code}
            child.items.push(item)
          }
        }
      })
      state.isFalse = false
    }
    if(remark == 'active'){
      let index = publicStore.active.attr.childs.findIndex(a =>a.type == val.type)
      if(index == -1) {
        // publicStore.active.attr.fields = [] 
        if(publicStore.active.type.indexOf('enti')==-1 && publicStore.active.type.indexOf('calc')==-1) publicStore.active.attr.childs = []
        let code = ''
        if(!proxy.isNull(val.meas)) {
          const exist = val.meas.find(a=>a.ismapping2star == '1')
          if(exist) code = exist.code
        }
        let item = {terminal: val.terminal?val.terminal:'', type: val.type, code: code, items: [], price_type: '', price: ''}
        publicStore.active.attr.childs.push(item)
      } else{
        publicStore._public.childs[0]['code'] = ''
        publicStore._public.childs[0]['price_type'] = ''
        publicStore._public.childs[0]['price'] = ''
        publicStore.active.attr.childs.splice(index, 1)
      }
    }
    if(remark == 'change') {
      let child = publicStore.active.attr.childs.find(a =>a.type == val.type)
      if(child) {
        child.code = val.code
        child.items.forEach(v => { v.code = val.code })
        child.price_type = val.price_type
        child.price = val.price
      }
    }
    if(remark == 'click'){
      if(publicStore.active.type.indexOf('unit')!=-1) {
        if(!proxy.isNull(publicStore.active.attr.childs)) publicStore.active.attr.childs = []
        state.item.sensors.forEach(v => { v.click = false })
        state.itemm.sensors.forEach(v => { v.click = false })
      }
      let sensor = state.itemm.sensors.find(a=>a.id == val.id)
      if(sensor) sensor.click = !sensor.click
      val.click = !val.click
    }
    if(remark == 'clicks'){
      state.click = !state.click
      let sensors = state.item.sensors
      if(state.bay1) sensors = sensors.filter(a => a.bayNum == state.bay1)
      if(state.offline1) sensors = sensors.filter(a => a.offline == state.offline1)
      if(state.search1) sensors = sensors.filter(a => a.name.indexOf(state.search1) != -1)
      sensors.forEach(v => { v.click = state.click })
      state.itemm.sensors = [...sensors]
    }
    if(remark == 'controls'){
      let vals= {stationNum: configStore.distributId}
      ctrlsRef.onVisable(vals)
    }
    if(remark == 'control'){
      ctrlRef.onVisable(val)
    }
  }

  const onVisables = () => {
    state.isFalse=!state.isFalse
    state.timer = false
  }

  const getInitList = async(item) => {
    if(!state.timer) return
    if(proxy.isNull(item.sensors)) item.sensors = []
    item = JSON.parse(JSON.stringify(item))
    let temps = JSON.parse(JSON.stringify(content))
    let temp = { width: 'w50x3', show: true, align: 'center', key: 'key', name: '控制属性' }
    let temp1 = { width: 'w50x3', show: true, align: 'center', key: 'status', name: '设备状态', type: 'select', list: [], value: 'value', label: 'name' }
    // 空调 2024
    if(item.type=='airconditioner') {
      temp.key = '2024'
      temp.name = '温度控制（℃）'
      temp1.key = 'hvac_on_off_status'
      let list = [
        {name:"全部", value:"All", color: ''},
        {name:"开机", value:"1", color: 'i11'},
        {name:"关机", value:"0", color: 'i6'},
        {name:"关机中", value:"2", color: 'i6'},
        {name:"开机中", value:"3", color: 'i11'},
      ]
      temp1.list = list
    } 
    // 中央空调
    if(item.type=='centralair') {
      temp.key = 'room_Temperature_set'
      temp.name = '温度控制（℃）'
      temp1.key = 'status1'
      let list = [
        {name:"停止", value:"0", color: 'i6'},
        {name:"运行", value:"1", color: 'i11'},
        {name:"异常", value:"2", color: 'i8'}
      ]
      temp1.list = list
    } 
    // 光伏
    if(item.type=='photovoltaic') {
      temp.key = 'AGC'
      temp.name = '限功百分比（%）'
      temp1.key = 'pv_inverter_status'
      let list = [
        {name:"待机", value:"0", color: 'i6'},
        {name:"并网", value:"1", color: 'i11'},
        {name:"故障", value:"2", color: 'i8'},
        {name:"离网", value:"3", color: 'i15'},
        {name:"自检", value:"4", color: 'i15'},
      ]
      temp1.list = list
    } 
    // 储能
    if(item.type=='energy') {
      temp.key = 'Input_Power_Control'
      temp.name = '功率控制（kW）'
      temp1.key = 'Open_Status'
      let list = [
        {name:"关机", value:"0", color: 'ca'},
        {name:"开机", value:"1", color: 'i11'},
      ]
      temp1.list = list
    } 
    // 充电桩
    if(item.type=='charge') {
      temp.key = 'Input_Power_Control'
      temp.name = '功率控制（kW）'
      temp1.key = 'status'
      let list = [
        {name:"空闲", value:"0", color: 'ca'},
        {name:"正准备开始充电", value:"1", color: 'i6'},
        {name:"充电进行中", value:"2", color: 'i11'},
        {name:"充电结束", value:"3", color: 'i6'},
        {name:"启动失败", value:"4", color: 'i8'},
        {name:"放电进行中", value:"5", color: 'i11'},
      ]
      temp1.list = list
    } 
    // 风机
    if(item.type=='FAN') {
      temp.key = 'Max_Pwr_Set'
      temp.name = '功率控制（kW）'
      temp1.key = 'Stop_Cmd'
      let list = [
        {name:"停止", value:"1", color: 'i6'},
        {name:"运行", value:"0", color: 'i11'},
      ]
      temp1.list = list
    } 
    temps.splice(temps.length - 2, 0, temp)
    temps.splice(temps.length - 2, 0, temp1)
    state.content = [...temps]
    // 过滤已选
    if(!proxy.isNull(publicStore.active.attr.childs)){
      const selectedSensorIds = []
      if(publicStore.active.attr.childs) {
        publicStore.active.attr.childs.forEach(child => {
          if(child.items && child.items.length > 0) {
            child.items.forEach(item => {
              if(item.sensor_id) {
                selectedSensorIds.push(item.sensor_id);
              }
            })
          }
        })
      }
      item.sensors = item.sensors.filter(sensor =>!selectedSensorIds.includes(sensor.id))
    }
    state.click = false
    state.bay1 = ''
    state.offline1 = ''
    state.search1 = ''
    state.sum1 = item.sensors.length
    // 获取区域
    let bays = []
    let othors = {value: 'othor', name: '其他', sensors: []}
    if(!proxy.isNull(publicStore._public.bays)) {
      item.sensors.forEach(v => {
        let item = bays.find(a=>a.value == v.bayNum)
        if(!item){
          if(v.bayNum){
            let bay = publicStore._public.bays.find(b=>b.id == v.bayNum)
            if(bay) {
              let temp = {value: v.bayNum, name: bay.station_name, sensors: [v]}
              bays.push(temp)
            }else{
              othors.sensors.push(v)
            }
          }else{
            othors.sensors.push(v)
          }
        }else{
          item.sensors.push(v)
        }
      })
      // if(!proxy.isNull(othors.sensors)) bays.push(othors)
      state.bays = [...bays]
    }
    let query = {model: "redis"}
    query.key = item.sensors.map((a) => { 
      // 控制
      a.control = []
      let templateControls = publicStore._public.templateControls.filter(b=>b.sensor_type == a.type)
      if(!proxy.isNull(templateControls)){
        templateControls.forEach(c => {
          if(!proxy.isNull(c.calcRuleExpres)){
            try {
              let temp = JSON.parse(c.calcRuleExpres)
              a.control.push(temp)
            } catch (error) {
              console.error("解析失败:", error.message)
            }
          }
        })
      }
      return "mo:Hash:sensor:" + a.id 
    })
    publicStore._public.homeDevices = [...item.sensors]
    state.params = {getApi: query}
    state.itemm = JSON.parse(JSON.stringify(item))
    getData()
  }

  const getData = async() => {
    if(!state.timer) return
    if(proxy.isNull(state.itemm)) return
    let res = await publicStore.http(state.params)
    if(!proxy.isNull(res)){
      state.itemm.sensors.forEach((v, i) => {
        let redis_exist = res.find(a=>a.sensor_id == v.id)
        let redis_data = redis_exist? redis_exist : {}
        const originalClick = v.click
        Object.assign(v, redis_data)
        v.click = originalClick
      })
    }
    // console.log('item.sensors', item.sensors)
    state.item = JSON.parse(JSON.stringify(state.itemm))
    state.online_sum1 = state.item.sensors.filter(a=>a.offline&&a.offline=='0').length
    state.isFalse = true
  }

</script>

<style lang="scss">
.bgg {background: rgba(0, 216, 255, 0.3)}
</style>