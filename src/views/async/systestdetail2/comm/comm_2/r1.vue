<template>
  <div class="ww100 flex-col-ss">
		<!-- 标题 -->
		<aa-title :title="'【'+(publicStore.active?publicStore.active.name:'')+'】测试结果'">
      <template #right-content>
        <div class="flex-ec bgi1 ptb3 plr6 rad2 cursor mr10" @click.stop="packetRef.onVisable(publicStore.active, 'integrity')">
          <span class="mr2">报文查看</span>
        </div>
        <div class="flex-ec bgi6 ptb3 plr6 rad2 cursor" @click.stop="reportRef.onVisable()" v-if="publicStore.active.status == '2'">
          <span class="mr2">生成报告</span>
        </div>
      </template>
    </aa-title>
    <!-- 内容 -->
    <div class="layout-col ba1">
     <div class="row bgi22">
        <div class="w50x3">设备类型</div>
        <div class="w50x5">待测设备</div>
        <!-- <span class="ww100 flex-sc"> -->
          <div class="w50x4">控制属性</div>
          <div class="w50x4">测量属性</div>
          <div class="w50x2">控制值</div>
          <div class="w50x2">目标值</div>
          <div class="w50x3">允许误差 %</div>
          <!-- <div class="w50x3 i21">实际值</div> -->
          <div class="w50x3 i21">失败次数</div>
          <div class="w50x3 i21">结果</div>
          <!-- <div class="w50x3">原因</div> -->
      </div>
      <div class="table" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr) && !isNull(publicStore._public)">
        <div class="row cursor"  v-for="(item, index) in !isNull(publicStore.active.attr.childs)?publicStore.active.attr.childs:[]" :key="index" :class="index%2 == 1?'bgi23':'bgi18'">
          <div class="ww100 flex-col">
          <!-- 上部分 -->
          <!-- <div class="flex-sc ww100">
            <div class="w50x4 i15 fw">
              <span v-if="!isNull(publicStore._public) && !isNull(publicStore._public.deviceTypes)">{{find(publicStore._public.deviceTypes, ['type', item['type']], 'name')}}</span>
              <span v-else>{{ item['type'] }}</span>
            </div>
          </div> -->
          <!-- 下部分 -->
          <span class="ww100 flex-col mt5" v-if="!isNull(publicStore.active.res.childs) && !isNull(find(publicStore.active.res.childs, ['type', item.type], 'items'))">
            <div class="ww100 flex-sc" style="padding-top: 5px; padding-bottom: 5px;" v-for="(v, i) in find(publicStore.active.res.childs, ['type', item.type], 'items')" :key="i">
              <!-- 设备类型 -->
              <div class="w50x3 i15 fw">
                <span v-if="!isNull(publicStore._public) && !isNull(publicStore._public.deviceTypes)">{{find(publicStore._public.deviceTypes, ['type', item['type']], 'name')}}</span>
                <span v-else>{{ item['type'] }}</span>
              </div>
              <!-- 待测设备 -->
              <div class="w50x5 pr10" v-if="!isNull(item.sensors)">{{ v.sensor_id? find(item.sensors, ['id', v.sensor_id], 'name') : '' }}</div>
              <!-- <div class="w50x5 pr10" v-else>{{ v.sensor_id? v.sensor_id : '' }}</div> -->
              <!-- 控制属性 -->
              <div class="w50x4 pr10" v-if="!isNull(publicStore._public.templateControls)">{{ v.code? find(publicStore._public.templateControls.filter(a=>a.sensor_type == item.type), ['code', v.code], 'name') : '' }}</div>
              <!-- <div class="w50x4 pr10" v-else>{{ v.code? v.code : '' }}</div> -->
              <!-- 测量属性 -->
              <div class="w50x4 pr10" v-if="!isNull(item.meas)">{{ v.code2? find(item.meas, ['code', v.code2], 'name') : '' }}</div>
              <!-- <div class="w50x4 pr10" v-else>{{ v.code2? v.code2 : '' }}</div> -->
              <div class="w50x2 pr10">
                <!-- 选择 -->
                <span v-if="publicStore._public.templateControls && find(publicStore._public.templateControls, ['code', v.code], 'action_type') == 'count'">
                  <!-- <el-input style="width: 100%;" v-model="v.action" placeholder="请输入" @input="handleChange3(item, v)"> -->
                  <span>{{ v.action? v.action : '' }}</span>
                  <span v-if="v.sensor_id && publicStore._public && publicStore._public.devices">
                    <span v-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'airconditioner' && v.code == '2024'">℃</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'centralair' && v.code == 'room_Temperature_set'">℃</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'photovoltaic' && v.code == 'C_AGC'">%</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'energy' && v.code == 'Input_Power_Control'">kW</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'charge' && v.code == 'Input_Power_Control'">kW</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'FAN' && v.code == 'Max_Pwr_Set'">kW</span>
                  </span>
                </span>
                <!-- 输入 -->
                <span v-else>
                  {{ v.code&&v.action? find(find(publicStore._public.templateControls, ['code', v.code], 'action'), ['action_code', v.action], 'action_name') : '' }}
                </span>
              </div>
              <div class="w50x2 pr10">
                <!-- 选择 -->
                <span v-if="publicStore._public.templateControls && find(publicStore._public.templateControls, ['code', v.code], 'action_type') == 'count'">
                  <!-- <el-input style="width: 100%;" v-model="v.action" placeholder="请输入" @input="handleChange3(item, v)"> -->
                  <span>{{ v.value? v.value : '' }}</span>
                  <span v-if="v.sensor_id && publicStore._public && publicStore._public.devices">
                    <span v-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'airconditioner' && v.code == '2024'">℃</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'centralair' && v.code == 'room_Temperature_set'">℃</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'photovoltaic' && v.code == 'C_AGC'">kW</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'energy' && v.code == 'Input_Power_Control'">kW</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'charge' && v.code == 'Input_Power_Control'">kW</span>
                    <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'FAN' && v.code == 'Max_Pwr_Set'">kW</span>
                  </span>
                </span>
                <!-- 输入 -->
                <span v-else>
                  {{ v.code&&v.value? find(find(publicStore._public.templateControls, ['code', v.code], 'action'), ['action_code', v.value], 'action_name') : '' }}
                </span>
              </div>
              <div class="w50x3 pr10">{{ v.error? v.error : '' }}</div>
              <!-- <div class="w50x3 pr10 i21">{{ v.act_value? v.act_value : '' }}</div> -->
              <div class="w50x3 pr10 i21">{{ v.act_error? v.act_error : '0' }}</div>
              <div class="w50x3 pr10" :class="v.act_res? find(state.ress, ['value', v.act_res], 'color') : 'i8'">{{ v.act_res? find(state.ress, ['value', v.act_res], 'name') : '失败' }}</div>
              <!-- <div class="w50x3 pr10">{{ v.act_reason?v.act_reason : '' }}</div> -->
            </div>
          </span>
          <span class="ww100 flex-col mt5" v-else>
            <div class="ww100 flex-sc" v-if="!isNull(publicStore.active.attr.childs)" style="padding-top: 5px; padding-bottom: 5px;" v-for="(v, i) in find(publicStore.active.attr.childs, ['type', item.type], 'items')" :key="i">
              <div class="w50x4 pr10" v-if="!isNull(item.sensors)">{{ v.sensor_id? find(item.sensors, ['id', v.sensor_id], 'name') : '' }}</div>
              <div class="w50x4 pr10" v-else>{{ v.sensor_id? v.sensor_id : '' }}</div>
              <div class="w50x4 pr10" v-if="!isNull(item.meas)">{{ v.code? find(item.meas, ['code', v.code], 'name') : '' }}</div>
              <div class="w50x4 pr10" v-else>{{ v.code? v.code : '' }}</div>
              <div class="w50x3 pr10">{{ v.value? v.value : '' }}</div>
              <div class="w50x3 pr10">{{ v.act_value? v.act_value : '' }}</div>
              <div class="w50x3 pr10">{{ v.error? v.error : '' }}</div>
              <div class="w50x3 pr10">{{ v.act_error? v.act_error : '0' }}</div>
              <div class="w50x2 pr10" :class="v.act_res? find(state.ress, ['value', v.act_res], 'color') : ''">{{ v.act_res? find(state.ress, ['value', v.act_res], 'name') : '' }}</div>
              <div class="w50x4 pr10">{{ v.act_reason?v.act_reason : '' }}</div>
            </div>
          </span>
          </div>
        </div>
        <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
      </div>
    </div>
    <!-- 底部 -->
		<aa-foot></aa-foot>
    <!-- 生成报告模板 -->
    <Report ref="reportRef" />
    <!-- 过程 -->
    <Packet ref="packetRef" title="报文数据展示" />
  </div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  let reportRef = $ref()
  let packetRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
    ress: [
      {name: '失败', value: '0', color: 'i8'},
      {name: '通过', value: '1', color: 'i12'},
    ],
  })
</script>
  
<style scoped lang="scss">

</style>
  