<template>
  <el-dialog v-model="state.isFalse" :title="state.interfere?'【干扰时间】'+state.interfere.interferetime:'【--】'" :before-close="onVisable" :draggable="true" width="40%">
    <div class="ww100 flex-col h100x4 overlay">
      <div class="ww100 hidden flex-col ptb3" v-if="!isNull(state.interfere.interferetimeinfo)">
        <div class="ww100 fw f16 i15 mb10">干扰设备数：{{state.interfere.interferetimeinfo.length}}</div> 
        <div class="ww100 hidden flex-sc ptb5 i15" v-for="(v, i) in state.interfere.interferetimeinfo?state.interfere.interferetimeinfo:[]" :key="i">
          <span class="w50x6">{{ v.sensor_name }}</span>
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
  </el-dialog>
</template>

<script lang="ts" setup>
  import api from '../api'
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  const state = reactive({
	  ...publicStore.$state,
    interfere: {},
  })

  watch(() => publicStore.isTrue, (val, old) => {
    if(proxy.isNull(val)) return
    if(proxy.isNull(old)) return
    if(val == old) return
    onVisable(publicStore.chartDot)
  }, { immediate: false, deep: true });


  const onVisable = async (val?: any) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    if(!publicStore.active) return
    if(!publicStore.active.attr) return
    if(!publicStore.active.attr.interfere) return
     console.log("val---", val)
    if(val.length < 3) return
    let interfere = await publicStore.active.attr.interfere.find(a=>a.interferetime.indexOf(val[3]) != -1)
    if(interfere) {
      state.interfere = {...interfere}
    }
    console.log("interfere---", interfere)
  }

  const handleClick = (remark, val) => {
    if(remark == 'add' || remark == 'upd'){
      val.upload_time = proxy.parseTime(new Date())
      addRef.onVisable(val)
    }
    if(remark == 'del'){
      addRef.del(val)
    }
    if(remark == 'save'){
      if(proxy.isNull(val.regulate_cost)) return ElNotification({ title: '提示', message: '请设置成本价格', type: 'error' })
      let form = {"model": state.model, list:[val]}
      api.updApi(form).then((res:any) => {
        if(res.code == 200){
          ElNotification({ title: '提示', message: '保存成功', type: 'success' })
          init()
        }
      }).catch((err) => {
        ElNotification({ title: '提示', message: '保存失败', type: 'error' })
      })
    }
  }

  // 暴露给父组件
  defineExpose({
    onVisable
  })
</script>

<style scoped lang="scss">
  .middata-pre {
    margin: 0;
    // padding: 16px;
    // background-color: #F5F5F5;
    // color: #2d2d2d;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
    font-size: 16px;
    line-height: 1.8;
    overflow-x: auto;
    white-space: pre-wrap;
    tab-size: 4;
    :deep(.log-send) {
      color: #00f020;
      font-weight: 500;
    }
    :deep(.log-receive) {
      color: #e18c04;
      font-weight: 500;
    }
  }
</style>
