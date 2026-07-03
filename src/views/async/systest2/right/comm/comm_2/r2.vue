<template>
  <!-- 内容 -->
  <div class="layout-col ba1">
    <div class="row bgi22">
      <div class="w50x5">待测设备</div>
      <div class="w50x4">控制属性</div>
      <div class="w50x4">测量属性</div>
      <div class="w50x2-5">控制值</div>
      <div class="w50x2-5">目标值</div>
      <div class="w50x2">误差 %</div>
      <div class="flex1 flex-cc tc">操作</div>
    </div>
    <div class="table" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">
      <div class="row cursor" v-for="(item, index) in props.childs?props.childs:[]" :key="index" :class="index%2 == 1?'bgi23':'bgi18'">
        <div class="ww100 flex-col">
        <!-- 上部分 -->
        <div class="ww100 flex-sc">
          <div class="w26" @click.stop="handleClick('active', item)">
            <span  class="w14 h14 rad2 cursor flex-cc p2" :class="!isNull(publicStore.active.attr.childs)&&publicStore.active.attr.childs.find(a=>a.type == item['type'])?'bgi16 white':'bg-white'">
            <i-ep-select v-if="!isNull(publicStore.active.attr.childs)&&publicStore.active.attr.childs.find(a=>a.type == item['type'])" class="f10" />
            </span>
          </div>
          <div class="w50x4">
            <span v-if="!isNull(publicStore._public) && !isNull(publicStore._public.deviceTypes)">{{find(publicStore._public.deviceTypes, ['type', item['type']], 'name')}}</span>
            <span v-else>{{ item['type'] }}</span>
          </div>
          <div class="flex1 flex-ec tr">
            <span class="cursor bgi7 white rad4 w52  h26 flex-cc" @click.stop="handleClick('add', item)">新增</span>
          </div>
        </div>
        <!-- 下部分 -->
        <div class="ww100 flex-col mt5" v-if="publicStore._public && !isNull(publicStore.active.attr.childs) && !isNull(find(publicStore.active.attr.childs, ['type', item.type], 'items'))">
          <div class="ww100 flex-sc" style="padding-top: 5px; padding-bottom: 5px;" v-for="(v, i) in find(publicStore.active.attr.childs, ['type', item.type], 'items')" :key="i">
            <!-- 待测设备 -->
            <div class="w50x5 pr10" v-if="!isNull(item.sensors)">
              <el-select class="ww100" v-model="v.sensor_id" placeholder="待测设备" clearable filterable @change="handleChange1(item, v)">
                <el-option v-for="sel in item.sensors" :key="sel['id']" :value="sel['id']" :label="sel['name']" />
              </el-select>
            </div>
            <div class="w50x5 pr10" v-else><el-input style="width: 100%;" v-model="v.sensor_id" placeholder="测试设备" /></div>
            <!-- 控制属性 -->
            <div class="w50x4 pr10" v-if="!isNull(item.meas)">
              <el-select class="ww100" v-model="v.code" placeholder="控制属性" clearable filterable @change="handleChange2(item, v)" >
                <el-option v-for="sel in publicStore._public.templateControls?publicStore._public.templateControls.filter(c=>c.sensor_type == item.type):[]" :key="sel['code']" :value="sel['code']" :label="sel['name']" />
              </el-select>
            </div>
            <div class="w50x4 pr10" v-else><el-input style="width: 100%;" v-model="v.code2" placeholder="测量属性" /></div>
            <!-- 测量属性 -->
            <div class="w50x4 pr10" v-if="!isNull(item.meas)">
              <el-select class="ww100" v-model="v.code2" placeholder="测量属性" clearable filterable disabled>
                <el-option v-for="sel in item.meas" :key="sel['code']" :value="sel['code']" :label="sel['name']" />
              </el-select>
            </div>
            <div class="w50x4 pr10" v-else><el-input style="width: 100%;" v-model="v.code" placeholder="测量属性" /></div>
            <!-- 控制值 -->
            <div class="w50x2-5 pr10" >
              <!-- 选择 -->
              <span v-if="publicStore._public.templateControls && find(publicStore._public.templateControls, ['code', v.code], 'action_type') == 'count'">
                <el-input style="width: 100%;" v-model="v.action" placeholder="请输入" @input="handleChange3(item, v)">
                <template #append v-if="v.sensor_id && publicStore._public && publicStore._public.devices">
                  <span v-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'airconditioner' && v.code == '2024'">℃</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'centralair' && v.code == 'room_Temperature_set'">℃</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'photovoltaic' && v.code == 'C_AGC'">%</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'energy' && v.code == 'Input_Power_Control'">kW</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'charge' && v.code == 'Input_Power_Control'">kW</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'FAN' && v.code == 'Max_Pwr_Set'">kW</span>
                </template>
                </el-input> 
              </span>
              <!-- 输入 -->
              <span v-else>
                <span v-if="publicStore._public.templateControls && find(publicStore._public.templateControls, ['code', v.code], 'action_type') == 'kg'">
                  <el-select class="ww100" v-model="v.action" placeholder="请选择" clearable filterable @change="handleChange3(item, v)">
                    <el-option v-for="sel in find(publicStore._public.templateControls, ['code', v.code], 'action').slice(0, 2)" :key="sel['action_code']" :value="sel['action_code']" :label="sel['action_name']" />
                  </el-select>
                </span>
                 <span v-else>
                  <el-select class="ww100" v-model="v.action" placeholder="请选择" clearable filterable @change="handleChange3(item, v)">
                    <el-option v-for="sel in find(publicStore._public.templateControls, ['code', v.code], 'action')" :key="sel['action_code']" :value="sel['action_code']" :label="sel['action_name']" />
                  </el-select>
                </span>
              </span>
            </div>
            <!-- 目标值 -->
            <div class="w50x2-5 pr10">
              <!-- 选择 -->
              <span v-if="publicStore._public.templateControls && find(publicStore._public.templateControls, ['code', v.code], 'action_type') == 'count'">
                <el-input style="width: 100%;" v-model="v.value" placeholder="请输入">
                <template #append v-if="v.sensor_id && publicStore._public && publicStore._public.devices">
                  <span v-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'airconditioner' && v.code == '2024'">℃</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'centralair' && v.code == 'room_Temperature_set'">℃</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'photovoltaic' && v.code == 'C_AGC'">kW</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'energy' && v.code == 'Input_Power_Control'">kW</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'charge' && v.code == 'Input_Power_Control'">kW</span>
                  <span v-else-if=" find(publicStore._public.devices, ['id', v.sensor_id], 'type') == 'FAN' && v.code == 'Max_Pwr_Set'">kW</span>
                </template>
                </el-input> 
              </span>
              <!-- 输入 -->
              <span v-else>
                <el-select class="ww100" v-model="v.value" placeholder="请选择" clearable filterable>
                  <el-option v-for="sel in find(publicStore._public.templateControls, ['code', v.code], 'action')" :key="sel['action_code']" :value="sel['action_code']" :label="sel['action_name']" />
                </el-select>
              </span>
            </div>
            <div class="w50x2 pr10"><el-input type="number" :max="100" :min="0" style="width: 100%;" v-model="v.error" placeholder="请输入"  @input="handleErrorInput(v)" @keydown="handleForbidKeydown" @paste="handleForbidPaste" /></div>
            <!-- <div class="w50x2 pr10">
              <i-ep-delete class="cursor i7" @click.stop="find(publicStore.active.attr.childs, ['type', item.type], 'items').splice(i, 1)" />
            </div> -->
            <div class="flex1 flex-ec tr">
              <span class="cursor bgi8 white rad4 w52  h26 flex-cc" @click.stop="find(publicStore.active.attr.childs, ['type', item.type], 'items').splice(i, 1)">删除</span>
            </div>
          </div>
        </div>
        <div class="ww100 flex-col mt5" v-else></div>
        </div>
      </div>
      <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
    </div>
  </div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
  let frontRefs = $ref()
	const state = reactive({
		...publicStore.$state,
    content: [
      { width: 'w70',   show: true, align: 'center', key: '-', name: '选择' },
      { width: 'w50x4', show: true, align: 'left', key: 'type', name: '设备类型' },
      { width: 'w50x4', show: true, align: 'left', key: 'code', name: '测量属性' },
      { width: 'w50x3', show: true, align: 'left', key: 'value', name: '标准数值' },
      { width: 'w50x3', show: true, align: 'left', key: 'error', name: '允许误差' },
      { width: 'flex1', show: true, align: 'right', key: {adds: '添加'}, name: '操作' },
    ],
	})
	// 父子双向绑定
	const props = defineProps(['childs'])
	// 父子绑定方法
	const emit = defineEmits(['init'])

  const handleChange1 = (item, v) => {
    v.code = ''
    v.action = ''
    v.code2 = ''
    v.value = ''
    v.error = '10'
    console.log(item)
    console.log(v)
    let control = publicStore._public.templateControls.filter(a=>a.sensor_type == item.type)
    console.log("control", control)
    if(control) {
      v.code = control[0].code
      v.code2 = control[0].description
    }
  }
  const handleChange2 = (item, v) => {
    if(v.code) {
      v.action = ''
      v.code2 = ''
      v.value = ''
      v.error = '10'
    }
    let control = publicStore._public.templateControls.find(a=>a.sensor_type == item.type && a.code == v.code)
    if(control && control.description) {
      v.code2 = control.description
    }
  }

  const handleChange3 = (item, v) => {
    if(item.type == 'photovoltaic' && v.code == 'C_AGC') {
      if(!proxy.isNull(item.sensors)) {
        let sensor = item.sensors.find(s => s.id == v.sensor_id)
        if(sensor && sensor.scale) {
          v.value = sensor.scale*v.action/100
        }
      }
    }else{
      v.value = v.action
    }
  }

  // 允许误差输入校验：限制不超过100，不低于0
  const handleErrorInput = (v) => {
    // 第一步：过滤非法字符（仅保留数字和单个小数点，移除e/E/+/-等）
    let val = v.error?.replace(/[^0-9.]/g, '') || '';
    
    // 处理多个小数点的情况（比如100..5 → 100.5）
    if (val.includes('.')) {
      const [integer, decimal] = val.split('.');
      val = `${integer}.${decimal?.replace(/\./g, '') || ''}`;
    }

    // 第二步：校验数值范围
    const numVal = Number(val);
    if (isNaN(numVal)) {
      v.error = ''; // 非数字清空
      return;
    }
    if (numVal > 100) {
      v.error = '100';
      proxy.$message?.warning('允许误差不能超过100%');
    } else if (numVal < 0) {
      v.error = '0';
      proxy.$message?.warning('允许误差不能为负数');
    } else {
      v.error = val; // 合法值则更新（避免残留非法字符）
    }
  };
  const handleForbidKeydown = (e) => {
    const forbiddenKeys = ['e', 'E', '+', '-'];
    if (forbiddenKeys.includes(e.key)) {
      e.preventDefault(); // 阻止按键输入
    }
  };

  const handleForbidPaste = (e) => {
    const pasteContent = e.clipboardData.getData('text');
    if (/[eE\+\-]/.test(pasteContent)) {
      e.preventDefault(); // 阻止粘贴
      proxy.$message?.warning('禁止粘贴包含非法字符的内容');
    }
  };
  // 点击方法
  const handleClick = (remark, val) => {
    if(proxy.isNull(publicStore.active)) return
    if(proxy.isNull(publicStore.active.attr)) publicStore.active.attr = {}
    if(proxy.isNull(publicStore.active.attr.childs)) publicStore.active.attr.childs = []
    if(remark == 'front'){
      publicStore.active.attr.front = '1' 
    }
    if(remark == 'add'){
      let child = publicStore.active.attr.childs.find(a =>a.type == val.type)
      if(!child) {
        child = {type: val.type, items: []}
        publicStore.active.attr.childs.push(child)
      }
      if(proxy.isNull(child.items)) child.items = []
      let item = {sensor_id: '', code: '', value: '', error: '10'}
      child.items.push(item)
    }
    if(remark == 'active'){
      let index = publicStore.active.attr.childs.findIndex(a =>a.type == val.type)
      if(index == -1) {
        let item = {type: val.type, items: []}
        publicStore.active.attr.childs.push(item)
      } else{
        publicStore.active.attr.childs.splice(index, 1)
      }
    }
  }
</script>

<style lang="scss" scoped>
.w50x2-5{
  width: 120px;
}
:deep(.el-input-group__append, .el-input-group__prepend) {
  color: #0676A2;
  background: rgba(9, 62, 115, 0.6);
  box-shadow: 0 0 0 1px #0676A2 inset;
  padding: 0;
  width: 50px;
}
:deep(.el-select__wrapper.is-disabled) {
  background: rgba(107, 107, 107, 0.5) !important;
  box-shadow: 0 0 0 1px #696969 inset !important;
}
</style>
