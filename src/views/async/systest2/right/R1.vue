<template>
	<div class="ww100 flex-col bo-i16-1 " style="border-bottom: none;">
		<!-- 标题 -->
		<div class="ww100 flex-sc h40 plr10" style="background: rgba(7, 55, 100, 0.7)">
      <div class="fontStyle">步骤{{publicStore.active&&publicStore.active.type=='comm_1'?'一':'二'}}：基础配置</div>
		</div>
    <aa-foot></aa-foot>
    <div class="ww100 flex-sc warp p15">
      <!-- 算法 -->
      <div class="ww100 flex-sc ce mb15" v-if="publicStore.active.type.indexOf('calc')!=-1 || publicStore.active.type.indexOf('enti')!=-1">
        <div>选择算法：</div>
        <div class="flex-sc mr20 cursor" v-for="(v, i) in isNull(publicStore._public.algorithms)?[]:publicStore._public.algorithms" :key="v.value" @click.stop="configStore.algorithm = v.value; publicStore.active.attr.algorithm = v.value;">
          <div class="w14 h14 rad100 m-auto cursor flex-cc p2 mr10" :class="!isNull(publicStore.active)&&!isNull(publicStore.active.attr)&&!isNull(publicStore.active.attr.algorithm) && publicStore.active.attr.algorithm == v.value?'bgi16 white':'bg-white'">
            <i-ep-select v-if="!isNull(publicStore.active)&&!isNull(publicStore.active.attr)&&!isNull(publicStore.active.attr.algorithm) && publicStore.active.attr.algorithm == v.value" class="f10" />
          </div>
          <div>{{v.name}}</div>
        </div>
        <!-- <div class="flex1 flex-sc">
          <div class="plr15 h40 rad2 mr15 cursor relative flex-cc" :class="publicStore.active.attr?.algorithm && publicStore.active.attr.algorithm == v.value?'bo-i16-1 i16 triangle':'bo-i15-1 i15'" v-for="(v, i) in isNull(publicStore._public.algorithms)?[]:publicStore._public.algorithms" :key="v.value" @click.stop="publicStore.active.attr.algorithm = v.value;">
              <i-ep-check class="absolute t0 r0 white z1 f12 p2" v-if="publicStore.active.attr?.algorithm && publicStore.active.attr.algorithm == v.value" />
              <i-ep-warn-triangle-filled class="mr4" />
              <span>{{ v.name }}</span>
          </div>
        </div> -->
      </div>
      <!-- 策略 -->
      <div class="ww100 flex-sc mb15 ce" v-if="['enti_1', 'enti_2', 'enti_3', 'enti_4', 'enti_5', 'calc_1', 'calc_2'].includes(publicStore.active.type)">
        <div>控制策略：</div>
        <div class="flex1 flex-sc">
          <div class="plr15 h40 rad2 mr15 cursor relative flex-cc" :class="publicStore.active.attr?.strategy && publicStore.active.attr.strategy == v.value?'bo-i16-1 i16 triangle':'bo-i15-1 i15'" v-for="(v, i) in state.strategys" :key="i" @click.stop="publicStore.active.attr.strategy = v.value">
              <i-ep-check class="absolute t0 r0 white z1 f12 p2" v-if="publicStore.active.attr?.strategy && publicStore.active.attr.strategy == v.value" />
              <i-ep-trendCharts class="mr4" />
              <span>{{ v.name }}</span>
          </div>
        </div>
      </div>
      <!-- 场景 -->
      <div class="ww100 flex-sc ce" v-if="['comm_3', 'comm_4', 'comm_5', 'enti_1', 'enti_2', 'enti_3', 'enti_4', 'enti_5', 'calc_1', 'calc_2'].includes(publicStore.active.type)">
        <div>场景类型：</div>
        <div class="flex1 flex-sc">
          <div class="plr15 h40 rad2 mr15 cursor relative flex-cc" :class="publicStore.active.attr?.scene && publicStore.active.attr.scene == v.value?'bo-i16-1 i16 triangle':'bo-i15-1 i15'" v-for="(v, i) in state.scenes" :key="i" @click.stop="publicStore.active.attr.scene = v.value">
              <i-ep-check class="absolute t0 r0 white z1 f12 p2" v-if="publicStore.active.attr?.scene && publicStore.active.attr.scene == v.value" />
              <i-ep-warn-triangle-filled class="mr4" />
              <span>{{ v.name }}</span>
          </div>
        </div>
      </div>
      <!-- 频率 -->
      <div class="ww100 flex-sc mt15 ce" v-if="publicStore.active&&publicStore.active.type&&publicStore.active.type == 'comm_1'">
        <div>通讯频率：</div>
        <el-input type="number" v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.frequency" placeholder="请输入数字" />
        <div class="ml8">秒</div>
      </div>
      <!-- 阈值 -->
      <div class="ww100 flex-sc mt15 ce" v-if="publicStore.active&&publicStore.active.type&&publicStore.active.attr && publicStore.active.attr.scene == 'alleviating_heavy_overload'">
        <div>设置阈值：</div>
        <el-input type="number" v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.threshold" placeholder="请输入数字">
          <template #suffix><span class="unit-text">kW</span></template>
        </el-input>
      </div>
      <!-- 补贴价格 -->
      <div class="ww100 flex-sc mt15 ce" v-if="publicStore.active.type.indexOf('enti')!=-1">
        <div>补贴价格：</div>
        <el-input v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.electricity_price" placeholder="请输入数字">
          <template #suffix>
            <span class="unit-text">元/kWh</span>
          </template>
        </el-input>
        <div class="w30"></div>
        <div>响应下限：</div>
        <el-input v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.lower_limit" placeholder="请输入数字">
          <template #suffix>
            <span class="unit-text">%</span>
          </template>
        </el-input>
        <div class="w30"></div>
        <div>响应上限：</div>
        <el-input v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.upper_limit" placeholder="请输入数字">
          <template #suffix>
            <span class="unit-text">%</span>
          </template>
        </el-input>
      </div>
      <!-- 内容 -->
      <!-- <div class="layout-col mt15">
        <l2 class="ww100 flex2 flex-col" />
      </div> -->
    </div>
	</div>
</template>

<script lang="ts" setup>
  import ec from "@/utils/chart";
  import { isNull } from "@/utils/common";
  const { drawChart } = ec();
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
  let frontRefs = $ref()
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
    strategys: [],
    strategyTemp: [
      {name: '经济优先', value: 'economically_optimal'},
      {name: '响应优先', value: 'response_priority'},
    ],
	})

	onMounted(async() => {
    if(!proxy.isNull(publicStore.active)){
      // 场景设置
      let scenes = JSON.parse(JSON.stringify(state.sceneTemp))
      if(publicStore.active.type == 'comm_3'){
        if(publicStore.active.name.indexOf('削峰')!=-1){
          scenes = scenes.filter(a => ['peak_shaving'].includes(a.value))
        } else if (publicStore.active.name.indexOf('填谷')!=-1){
          scenes = scenes.filter(a => ['valley_filling'].includes(a.value))
        } else{
          scenes = scenes.filter(a => ['peak_shaving', 'valley_filling'].includes(a.value))
        }
      }
      if(publicStore.active.type == 'comm_4'){
        scenes = scenes.filter(a => a.value == 'alleviating_heavy_overload')
      }
      if(publicStore.active.type == 'comm_5'){
        scenes = scenes.filter(a => a.value == 'demand_response')
      }
      if(publicStore.active.type == 'enti_1'){
        scenes =scenes.filter(a => ['peak_shaving', 'valley_filling'].includes(a.value))
      }
      if(publicStore.active.type == 'enti_2'){
        scenes[3].name = 'APC调节'
        scenes = scenes.filter(a => a.value == 'demand_response')
      }
      if(publicStore.active.type == 'enti_3'){
        scenes = scenes.filter(a => a.value == 'alleviating_heavy_overload')
      }
      if(publicStore.active.type == 'enti_4'){
        scenes = scenes.filter(a => a.value == 'demand_response')
      }
      state.scenes = [...scenes]
      // 控制策略
      let strategys = JSON.parse(JSON.stringify(state.strategyTemp))
      if(publicStore.active.type.indexOf('enti')==-1 && publicStore.active.type.indexOf('calc')==-1){
        strategys = strategys.filter(a => a.value != 'economically_optimal')
      }
      state.strategys = [...strategys]
    }
	})

  watch(() => publicStore.active.name, async(val, old) => {
    if(proxy.isNull(val)) return
    if(!proxy.isNull(old) && old == val) return
    if(publicStore.active.type != 'comm_3') return
    let scenes = JSON.parse(JSON.stringify(state.sceneTemp))
    if(publicStore.active.name.indexOf('削峰')!=-1){
      scenes = scenes.filter(a => ['peak_shaving'].includes(a.value))
    } else if (publicStore.active.name.indexOf('填谷')!=-1){
      scenes = scenes.filter(a => ['valley_filling'].includes(a.value))
    } else{
      scenes = scenes.filter(a => ['peak_shaving', 'valley_filling'].includes(a.value))
    }
    state.scenes = [...scenes]
  }, { immediate: false, deep: true });

  // 点击方法
  // const handleClick = (remark, val) => {
  //   if(remark == 'active'){
  //     if(!proxy.isNull(publicStore.active)){
  //       if(proxy.isNull(publicStore.active.attr)) publicStore.active.attr = {}
  //       publicStore.active.attr.front = '1' 
  //     }
  //   }
  // }
</script>

<style lang="scss">
.triangle::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 20px; /* 10px * √2 ≈ 14.14px，取稍大值确保覆盖 */
  height: 20px;
  background-color: #0A87C1;
  transform: rotate(0deg);
  transform-origin: 100% 0;
  clip-path: polygon(100% 0, 100% 100%, 0 0);
  box-sizing: border-box;
}
</style>
