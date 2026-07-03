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
      <div class="flex-sc cursor mb15 z1 relative">
        <span class="w50x2 mr10">操作人员</span>
        <span class="white">{{ publicStore.active&&publicStore.active.user_name?decrypt(publicStore.active.user_name):'' }}</span>
      </div>
      <div class="flex-sc cursor mb15 z1 relative" v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr.scene">
        <span class="w50x2 mr10">场景类型</span>
        <span class="white">{{ publicStore.active&&publicStore.active.attr&&publicStore.active.attr.scene?find(state.sceneTemp, ['value', publicStore.active.attr.scene], 'name'):'' }}</span>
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
                  <span v-if="publicStore.active&&publicStore.active.attr&&publicStore.active.attr.scene&&publicStore.active.attr.scene != 'alleviating_heavy_overload'"">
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
  