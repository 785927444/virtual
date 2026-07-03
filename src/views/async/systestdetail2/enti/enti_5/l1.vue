<template>
  <div class="layout-col">
		<!-- 标题 -->
		<aa-title title="配置信息"><template #right-content></template></aa-title>
    <!-- 内容 -->
    <div class="layout-col ba1 p20 i15 overlay">
      <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">当前状态</span>
        <span :class="publicStore.active?publicStore.active.status=='1'?'i12':publicStore.active.status=='2'?'i6':'':''">{{ publicStore.active?publicStore.active.status=='1'?'进行中':publicStore.active.status=='2'?'已完成':'':'' }}</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">开始时间</span>
        <span class="white">{{ publicStore.active&&publicStore.active.start_time?parseTime(publicStore.active.start_time):'' }}</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.end_time">
        <span class="w50x2 mr10">结束时间</span>
        <span class="white">{{ publicStore.active&&publicStore.active.end_time?parseTime(publicStore.active.end_time):'' }}</span>
      </div>
      <!-- <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">操作人员</span>
        <span class="white">{{ publicStore.active&&publicStore.active.user_name?decrypt(publicStore.active.user_name):'' }}</span>
      </div> -->
      <div class="flex-sc cursor mb15 z1 relative" @click="frontDetailRef.onVisable({id:1005601})">
        <span class="w50x2 mr10">前置记录</span>
        <span class="i1 cursor">查看</span>
      </div>
      <!-- <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">调控终端</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.terminal?find(terminals, ['id', publicStore.active.attr.terminal], 'name'):'' }}</span>
      </div> -->
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr.algorithm">
        <span class="w50x2 mr10">选择算法</span>
        <span class="white" v-if="!isNull(publicStore._public) && !isNull(publicStore._public.algorithms)">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.algorithm?find(publicStore._public.algorithms, ['value', publicStore.active.attr.algorithm], 'name'):'' }}</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">协议规约</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.agreement?find(dictStore.agreements, ['value', publicStore.active.attr.agreement], 'name'):'' }}</span>
      </div>
      <!-- <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">通讯时长</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.time?publicStore.active.attr.time:'' }} s</span>
      </div> -->
      <!-- <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">通讯次数</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.count?publicStore.active.attr.count:'' }} 次</span>
      </div> -->
      <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">采样周期</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.frequency?publicStore.active.attr.frequency:'' }} s</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr.scene">
        <span class="w50x2 mr10">场景类型</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.scene?find(state.sceneTemp, ['value', publicStore.active.attr.scene], 'name'):'' }}</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr.strategy">
        <span class="w50x2 mr10">控制策略</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.strategy?find(state.strategys, ['value', publicStore.active.attr.strategy], 'name'):'' }}</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr&&publicStore.active.attr.electricity_price">
        <span class="w50x2 mr10">补贴价格</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.electricity_price?publicStore.active.attr.electricity_price:'' }} 元/kWh</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr&&publicStore.active.attr.lower_limit">
        <span class="w50x2 mr10">响应下限</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.lower_limit?publicStore.active.attr.lower_limit:'' }} %</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr&&publicStore.active.attr.upper_limit">
        <span class="w50x2 mr10">响应上限</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.upper_limit?publicStore.active.attr.upper_limit:'' }} %</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr.scene && publicStore.active.attr.scene == 'alleviating_heavy_overload'">
        <span class="w50x2 mr10">设置阈值</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.fields?publicStore.active.attr.fields[0]['value']:''  }} kW</span>
      </div>
      <div class="flex-col cursor mb15 z1 relative">
        <span class="w50x2 mr10">响应时间</span>
        <span class="flex1 hh100 white mt10">
          <div class="table" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">
            <div class="ww100 flex-col cursor" v-for="(item, index) in publicStore.active.attr.fields?publicStore.active.attr.fields:[]" :key="index" :class="index%2 == 1?'bgi23':'bgi18'">
              <div class="row" style="padding: 6px 5px; background: rgba(0, 101, 255, 0.1) !important;">
                <div class="flex1 flex-col">
                  <span v-if="!isNull(item['datetime'])">{{ item['datetime'][0].split(' ')[1] }} ~ {{ item['datetime'][1].split(' ')[1] }}</span>
                </div>
                <div class="w60">
                  <span>{{item['type']? find(state.types, ['value', item['type']], 'name') : ''}}</span>
                </div>
                <div>
                  <span v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr.scene&&publicStore.active.attr.scene != 'alleviating_heavy_overload'">
                    <span v-if="item['value']&&publicStore.active.attr.scene == 'peak_shaving'">下调</span>
                    <span v-if="item['value']&&publicStore.active.attr.scene == 'valley_filling'">上调</span>
                    <span v-if="item['value']&&publicStore.active.attr.scene == 'alleviating_heavy_overload'">阈值</span>
                    <span v-if="item['value']&&publicStore.active.attr.scene == 'demand_response'">{{ item['value']>0?'上调':'下调' }}</span>
                    <span class="ml5">{{item['value']? Math.abs(item['value']) : ''}}</span>
                    <span class="f12 ml5">kW</span>
                  </span>
                </div>
                <div v-if="!isNull(item.meas)" class="f12 i6">{{ item.code? find(item.meas, ['code', item.code], 'name') : '' }}</div>
              </div>
            </div>
            <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
          </div>
        </span>
      </div> 
      <!-- <div class="flex-col cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr.scene && publicStore.active.attr.overload_threshold">
          <span class="w50x3">缓解百分比</span>
          <span class="mt10 white flex-bc" style="padding: 6px 10px; background: rgba(0, 101, 255, 0.1) !important;">
            <span>{{ publicStore.active.attr.overload_threshold? Math.floor(publicStore.active.attr.overload_threshold*100)/100 + ' %':'' }}</span>
            <span v-if="!isNull(publicStore.active.attr.fields) && publicStore.active.attr.fields[0]['value']">
              <span class="w50x2 mr5">目标值</span>
              <span class="white">{{ publicStore.active.attr.overload_threshold? Math.floor(publicStore.active.attr.overload_threshold*publicStore.active.attr.fields[0]['value'])/100 + ' kW':'' }}</span>
            </span>
          </span>
      </div> -->
      <div class="flex-col cursor mb15 z1 relative">
        <span class="w50x2 mr10">选择设备</span>
        <span class="flex1 hh100 white mt10">
          <div class="table" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">
            <div class="ww100 flex-col cursor" :class="index==0?'':'mt5'" v-for="(item, index) in publicStore.active.attr.childs?publicStore.active.attr.childs:[]" :key="index">
              <div class="mb1 white" style="padding: 6px 10px;background: rgba(0, 101, 255, 0.1) !important;" v-if="!isNull(publicStore._public.terminals)&&item.terminal">
                {{ find(publicStore._public.terminals, ['id', item.terminal], 'name') }}
              </div>
              <div class="row" style="padding: 6px 5px; background: rgba(0, 101, 255, 0.03) !important;">
                <div class="flex1 flex-sc">
                  <span v-if="!isNull(publicStore._public) && !isNull(publicStore._public.deviceTypes)">{{find(publicStore._public.deviceTypes, ['type', item['type']], 'name')}}</span>
                  <span v-else>{{ item['type'] }}</span>
                </div>
                <!-- <div class="w100 f12 tr line1" v-if="!isNull(item.meas)">{{ item.code? find(item.meas, ['code', item.code], 'name') : '' }}</div> -->
                <!-- <div class="w60 tl">{{ find(state.priceTypes, ['value', item['price_type']], 'name') }}</div> -->
                <!-- <span v-if="item['price'] && !isNull(item.meas) && item.code && find(item.meas, ['code', item.code], 'name')" class="mlr15 h20 w1 bgi15"></span> -->
                <div v-if="item['price']" class="tr flex-sc">
                  <span>成本：</span>
                  <span>{{ item['price'] }}</span>
                  <span class="fml5">元/kW</span>
                </div>
              </div>
              <div class="ww100 flex-sc warp ptb5" style="background: rgba(0, 101, 255, 0.03) !important;" v-if="!isNull(publicStore.active.attr.childs) && !isNull(find(publicStore.active.attr.childs, ['type', item.type], 'items'))">
                <div class="ww50 flex-sc p5 cursor"  v-for="(v, i) in find(publicStore.active.attr.childs, ['type', item.type], 'items')" :key="i">
                  <div class="ww100 flex-sc rad2 ptb5 plr10 f12" style="background: rgba(0, 216, 255, 0.3)" v-if="!isNull(item.sensors)">
                    <span class="flex1 line1">{{ find(item.sensors, ['id', v.sensor_id], 'name') }}</span>
                  </div>
                  <!-- <div class="w50x4 pr10" v-else>{{ v.sensor_id }}</div> -->
                </div>
              </div>
              <div class="ww100 flex-col" v-else></div>
            </div>
            <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
          </div>
        </span>
      </div> 
      <div class="flex-col cursor mb15 z1 relative">
        <span class="w50x2 mr10">干扰项</span>
        <span class="flex1 hh100 white mt10">
          <div class="ww100 hidden flex-col" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">
            <div class="ww100 flex-col cursor hidden" :class="index==0?'':'mt5'" v-for="(item, index) in publicStore.active.attr.interfere?publicStore.active.attr.interfere:[]" :key="index">
              <div class="ww100 hidden flex-sc" style="padding: 6px 10px; background: rgba(0, 101, 255, 0.1) !important;">
                <!-- <span>【第{{ index + 1 }}项】</span> -->
                <span>干扰下发时间：{{ item.interferetime }}</span>
              </div>
              <div class="ww100 hidden flex-col ptb3" v-if="!isNull(item.interferetimeinfo)">
                <div class="ww100 hidden flex-sc plr10 ptb3" style="background: rgba(0, 101, 255, 0.03) !important;" v-for="(v, i) in item.interferetimeinfo?item.interferetimeinfo:[]" :key="i">
                  <span class="flex1">{{ v.sensor_name }}</span>
                  <span><span>{{ v.code_name? v.code_name : '' }}</span><span>设置：{{ v.action }}</span></span>
                  <span class="ml2" v-if="v.type == 'airconditioner' && v.code=='2024'">℃</span>
                  <span class="ml2" v-if="v.type == 'centralair' && v.code=='room_Temperature_set'">℃</span>
                  <span class="ml2" v-if="v.type == 'photovoltaic' && v.code=='C_AGC'">%</span>
                  <span class="ml2" v-if="v.type == 'energy' && v.code=='Input_Power_Control'">kW</span>
                  <span class="ml2" v-if="v.type == 'charge' && v.code=='Input_Power_Control'">kW</span>
                  <span class="ml2" v-if="v.type == 'FAN' && v.code=='Max_Pwr_Set'">kW</span>
                </div>
              </div>
            </div>
          </div>
        </span>
      </div> 
    </div>
		<!-- 底部 -->
		<aa-foot></aa-foot>
    <FrontDetail :state="state" ref="frontDetailRef"/>
  </div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  const dictStore = proxy.dictStore()
  let frontDetailRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
    types: [
      {name: '下降', value: '0'},
      {name: '上调', value: '1'},
    ],
    scenes: [],
    sceneTemp: [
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
	// 父子双向绑定
	const props = defineProps(['terminals'])

</script>
  
<style scoped lang="scss">

</style>
  