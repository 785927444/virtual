<template>
	<div class="ww100 flex-col bo-i16-1 " style="border-bottom: none;">
		<!-- 标题 -->
		<div class="ww100 flex-sc h40 plr10" style="background: rgba(7, 55, 100, 0.7)">
      <div class="fontStyle">步骤{{publicStore.active&&publicStore.active.type=='comm_1'?'一':'二'}}：基础配置</div>
		</div>
    <aa-foot></aa-foot>
    <div class="ww100 flex-col warp p15">
      <!-- 时长 -->
      <div class="flex-sc">
        <div>通讯时长：</div>
        <el-input type="number" v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.durations" placeholder="请输入数字" >
          <template #suffix><span class="unit-text">秒</span></template>
        </el-input>
      </div>  
      <!-- 次数 -->
      <!-- <div class="flex-sc">
        <div>通讯次数：</div>
        <el-input type="number" v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.count" placeholder="请输入数字" >
          <template #suffix><span class="unit-text">次</span></template>
        </el-input>
      </div> -->
      <!-- 频率 -->
      <!-- <div class="flex-sc mt15">
        <div>通讯频率：</div>
        <el-input type="number" v-if="publicStore.active&&publicStore.active.attr" class="w50x4" v-model.trim="publicStore.active.attr.frequency" placeholder="请输入数字" >
          <template #suffix><span class="unit-text">秒</span></template>
        </el-input>
      </div> -->
    </div>
    <!-- 内容 -->
    <!-- <div class="layout-col mt15 ba1">
     <div class="row bgi22">
        <div class="w50 tc">选择</div>
        <div class="w50x4">设备类型</div>
        <div class="w50x2">添加</div>
        <div class="w50x4">测试设备</div>
        <div class="w50x4">测量属性</div>
        <div class="w50x4">标准数值</div>
        <div class="w50x4">允许误差 %</div>
        <div class="w50x2"></div>
      </div>
      <div class="table" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">
        <div class="row cursor" v-for="(item, index) in props.childs?props.childs:[]" :key="index" :class="index%2 == 1?'bgi23':'bgi18'">
          <div class="w50 tc" @click.stop="handleClick('active', item)">
            <span  class="w14 h14 rad2 m-auto cursor flex-cc p2" :class="!isNull(publicStore.active.attr.childs)&&publicStore.active.attr.childs.find(a=>a.type == item['type'])?'bgi16 white':'bg-white'">
            <i-ep-select v-if="!isNull(publicStore.active.attr.childs)&&publicStore.active.attr.childs.find(a=>a.type == item['type'])" class="f10" />
            </span>
          </div>
          <div class="w50x4">
            <span v-if="!isNull(publicStore._public) && !isNull(publicStore._public.deviceTypes)">{{find(publicStore._public.deviceTypes, ['type', item['type']], 'name')}}</span>
            <span v-else>{{ item['type'] }}</span>
          </div>
          <div class="w50x2">
            <span class="cursor bgi7 i22 rad100 p2 w16 h16 flex-cc" @click.stop="handleClick('add', item)"><i-ep-plus /></span>
          </div>
          <div class="w100x9 flex-col" v-if="!isNull(publicStore.active.attr.childs) && !isNull(find(publicStore.active.attr.childs, ['type', item.type], 'items'))">
            <div class="ww100 flex-sc" style="padding-top: 5px; padding-bottom: 5px;" v-for="(v, i) in find(publicStore.active.attr.childs, ['type', item.type], 'items')" :key="i">
              <div class="w50x4 pr10" v-if="!isNull(item.sensors)">
                <el-select class="ww100" v-model="v.sensor_id" placeholder="测试设备" clearable filterable >
                  <el-option v-for="sel in item.sensors" :key="sel['id']" :value="sel['id']" :label="sel['name']" />
                </el-select>
              </div>
              <div class="w50x4 pr10" v-else><el-input style="width: 100%;" v-model="v.sensor_id" placeholder="测试设备" /></div>
              <div class="w50x4 pr10" v-if="!isNull(item.meas)">
                <el-select class="ww100" v-model="v.code" placeholder="测量属性" clearable filterable >
                  <el-option v-for="sel in item.meas" :key="sel['code']" :value="sel['code']" :label="sel['name']" />
                </el-select>
              </div>
              <div class="w50x4 pr10" v-else><el-input style="width: 100%;" v-model="v.code" placeholder="测量属性" /></div>
              <div class="w50x4 pr10"><el-input style="width: 100%;" v-model="v.value" placeholder="标准数值" /></div>
              <div class="w50x4 pr10"><el-input type="number" :max="100" :min="0" style="width: 100%;" v-model="v.error" placeholder="允许误差 %"  @input="handleErrorInput(v)" @keydown="handleForbidKeydown" @paste="handleForbidPaste" /></div>
              <div class="w50x2 pr10">
                <i-ep-delete class="cursor i7" @click.stop="find(publicStore.active.attr.childs, ['type', item.type], 'items').splice(i, 1)" />
              </div>
            </div>
          </div>
          <div class="w100x9 flex-col" v-else></div>
        </div>
        <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
      </div>
    </div> -->
	</div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
  let frontRefs = $ref()
	const state = reactive({
		...publicStore.$state,
	})
  // 点击方法
  const handleClick = (remark, val) => {
    if(proxy.isNull(publicStore.active)) return
    if(proxy.isNull(publicStore.active.attr)) publicStore.active.attr = {}
  }
</script>

<style lang="scss">
 
</style>
