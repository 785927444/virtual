<template>
  <el-dialog v-model="state.isFalse" :title="state.form.name?state.form.name+'【帮助】':'【帮助】'" :before-close="onVisable" :draggable="true" width="70%">
    <div class="ww100 flex-col h100x6 overlay">
      <div class="layout-col white" v-if="!isNull(state.active) && !isNull(state.active.attr)">
        <div class="ww100" v-if="!isNull(state.active.attr.set_desc)">
          <div class="f20 i15 fw mb10">测试内容：</div>
          <pre class="middata-pre" v-html="state.active.attr.set_desc"></pre>
        </div>
        <div class="ww100 mt30" v-if="!isNull(state.active.attr.set_step)">
          <div class="f20 i15 fw mb10">操作步骤：</div>
          <pre class="middata-pre" v-html="state.active.attr.set_step"></pre>
        </div>
      </div>
      <div class="ww100 hh100 flex-cc i15 f22" v-if="isNull(state.active)">暂无帮助信息</div>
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
  })

  const onVisable = async (val?: any) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    state.form = Object.assign({}, val)
    init()
  }

  const init = async() => {
    let query = {model: 't_dict', args: `type='help' and value='${state.form.type}'`}
    let res = await publicStore.http({Api: query})
    let active = proxy.isNull(res)? {} : res[0]
    if(!proxy.isNull(active) && !proxy.isNull(active.attr)){
      active.attr = JSON.parse(active.attr)
    }
    state.active = {...active}
    console.log('帮助---', state.active)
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
