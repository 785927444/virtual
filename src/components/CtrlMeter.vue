<template>
  <div class="ctrlclass">
    <el-dialog modal-class="ctrlclass" v-model="state.isFalse" :title="state.active.name" :before-close="onVisable" :draggable="true" width="30%">
      <div class="layout-col" element-loading-background="rgba(0, 0, 0, 0.3)" v-loading="state.loading? true : false"  element-loading-text="遥控中...">
        <div class="flex-col ww100 overlay">
          <el-form class="ww100 hh100" ref="formRef" :model="state.form" :rules="state.ruleList" label-width="100">
            <div class="ww100 hh100 flex-bc warp">
              <el-radio-group size="large" v-model="state.select">
                <el-radio-button v-for="(v, i) in selects" :key="i" :value="v.value">
                  {{ v.name }}
                </el-radio-button>
              </el-radio-group>
            </div>
          </el-form>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button size="large" type="info" class="i23 bg-white" @click="onVisable">取 消</el-button>
          <el-button size="large" type="info" class="white bgi22" @click.stop="handleSubmit(formRef)">确 认</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
  import axios from 'axios'
  import api from '../api'
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  let formRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
    ruleList: {},
    select: '',
  })
  const props = defineProps({
    state: {
      type: [Object, Array],
      default: ()=>{return {}}
    },
  })
  // const emit = defineEmits(['init'])

  const selects = [
    {name: '正常', value: '0'},
    {name: '禁止', value: '1'}
  ]

  const onVisable = async (val?: any) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    state.form = {}
    state.active = {...val}
    state.select = state.active.computeIntvalSec>9998? '1' : '0'
    console.log("state.active---", state.active)
  }

  // 参数格式: {sensor_id: value.sensor_id, code: value.code, action: value.action}
  const handleSubmit = (formEl) => {
    if(!state.select) return
    state.active.computeIntvalSec = state.select == '1'? 9999 : 3
    let headers = {ip: '172.16.30.55:8808'} 
    let form = {o: 'o_sensor', a: '修改', t: 'upd', id: state.active.id, computeIntvalSec: state.active.computeIntvalSec}
    api.updateApi([form], '/api/v1.0/p3000/middata/update', headers).then((res:any) => {
      if(res.code == 200){
        ElNotification({ title: '提示', message: '操作成功', type: 'success' })
        // emit('init', form[props.state.key])
      }else{
        ElNotification({ title: '提示', message: res.msg?res.msg:'操作失败', type: 'error' })
      }
    }).catch((err) => {
      ElNotification({ title: '提示', message: '操作失败', type: 'error' })
    })
  }

  // 暴露给父组件
  defineExpose({
    onVisable
  })
</script>

<style lang="scss">
.el-notification__content {
  white-space: pre-line;
}
.bgzdy{
  background: #60E7FF;
  box-shadow: 0px 0px 4px 0px #74C7FA;
}
.ctrlclass .el-input__wrapper {
  min-height: auto;
  color: inherit;
  padding: 0;
  background: none;
  box-shadow: 0 0 0 0px #276dd6 inset !important;
}
:deep(.select_input .el-input__inner) {
  color: inherit;
}
</style>
