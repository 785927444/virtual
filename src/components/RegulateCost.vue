<template>
  <el-dialog v-model="state.isFalse" title="成本设置" :before-close="onVisable" :draggable="true" width="70%">
    <div class="layout-col">
      <!-- 标题 -->
      <aa-title title="设备类型成本">
        <template #right-content>
          <div class="flex-ec flex1">
            <div class="rad4 ptb5 plr8 flex-cc cursor bgi22 i21 ml10 bo-i21-1" 
              v-if="state.content.find(v=>{return typeof(v.key) == 'object'}) && state.content.find(v=>{return typeof(v.key) == 'object'})['key'].hasOwnProperty('add')" 
              @click.stop="handleClick('add', state.addItem)">
              <i-ep-plus class="f12 fw" /><span class="f14 ml4">{{state.content.find(v=>{return typeof(v.key) == 'object'})['key'].add}}</span>
            </div>
          </div>
        </template>
      </aa-title> 
      <!-- 内容 -->
      <div class="flex-col ww100 h100x5 ba1 white">
        <div class="row bgi22">
          <div :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i" v-show="v.show" :class="typeof(v.key) == 'object'?v.width +' '+ 'mlr5':v.width">{{v.name}}</div>
        </div>
        <div class="table">
          <div class="row cursor" :class="index%2 == 1?'bgi23':'bgi18'" v-for="(item, index) in state.list" :key="index" @click="handleClick('active', item)">
            <div v-show="v.show" :class="v.width" :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i">
              <span v-if="typeof(v.key) == 'object'" class="cursor mlr5" :class="kk=='sensorcontrol'||kk=='sensoralarm'||kk=='sensorset'||kk=='add'||state.auth[kk] == false?'none':kk=='del'?'i8':'i21'" v-for="(vv, kk, ii) in v.key" :key="ii" @click.stop="handleClick(kk, item)">{{vv}}</span>
              <span v-else-if="v.key=='*'">{{(state.page-1)*state.limit + index+1}}</span>
              <span v-else-if="v.type == 'time'">{{item[v.key] == 0?'/':parseTime(item[v.key])}}</span>
              <span v-else-if="v.type == 'select'" :class="find(v.list, [v.value, item[v.key]], 'color')?find(v.list, [v.value, item[v.key]], 'color'):''">
                {{find(v.list, [v.value, item[v.key]], v.label)}}
              </span>
              <span v-else-if="v.type == 'switch'">
                <el-switch v-model="item[v.key]" :active-text="v.value[1].name" :inactive-text="v.value[0].name" :active-value="v.value[1].value" :inactive-value="v.value[0].value" inline-prompt @change="handleClick('switch', item)"></el-switch>
              </span>
              <span v-else-if="v.type == 'input'"><el-input v-model="item[v.key]" placeholder="请输入" style="width: 100%;"  /></span>
              <span v-else-if="v.type == 'preload'&&v.filed">{{item[v.key]?item[v.key][v.filed]:''}}</span>
              <span v-else-if="v.type == 'image'" class="flex-sc warp">
                <div class="flex-sc" v-if="typeof(item[v.key]) == 'string'">
                  <el-image class="w25 h25 m2 rad3 cursor" v-if="item[v.key].length!=0" :src="I(item[v.key])" :preview-src-list="state.srcList" @click.stop="state.srcList= [];state.srcList.push(I(item[v.key]))" />
                  <span class="w50 h25 ca flex-sc" v-else>暂无</span>
                </div>
                <div class="flex-sc" v-else v-for="(img, ii) in item[v.key]" :key="ii">
                  <el-image :class="ii==0?'':'ml5'" class="w25 h25 rad3 cursor" :src="I(img)" :preview-src-list="state.srcList" @click.stop="state.srcList= [];state.srcList.push(I(img))" />
                </div>
              </span>
              <span v-else>{{isNull(item[v.key]) && v.key!=''? '/' : item[v.key]}}</span>
            </div>
          </div>
          <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
        </div>
      </div>
      <!-- 底部 -->
      <aa-foot></aa-foot>
      <Add @init="init" :state="state" ref="addRef" />
    </div>
  </el-dialog>
</template>

<script lang="ts" setup>
  import api from '../api'
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  let addRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
    model: 'regulation_cost',
    content: [
      // { width: 'w60',   show: true, align: 'center', key: '*', name: '序号' },
      { width: 'w60', show: true, align: 'center', key: 'id', name: 'ID' },  
      // { width: 'w50x3', show: true, align: 'left', key: 'device_type', name: '设备类型' },
      { width: 'w50x3', show: true, align: 'left', key: 'type', name: '映射类型', type: 'select', list: [], value: 'type', label: 'name' },  
      { width: 'w100x7', show: true, align: 'left', key: 'cost_desc', name: '价格描述'  }, 
      { width: 'w50x2', show: true, align: 'left', key: 'regulate_cost', name: '成本价格', type: 'input' }, 
      { width: 'w50x2', show: true, align: 'left', key: 'cost_unit', name: '价格单位' },
      { width: 'flex1', show: true, align: 'right', key: {},  name: '操作' },
    ],
    editFrom: [
      { required: true, editshow: 'disabled',  name: 'ID', key: 'id', type: 'input', class: 'number' },
      { required: false, editshow: true, name: '设备类型', key: 'device_type', type: 'input' },
      { required: false, editshow: true, name: '成本价格', key: 'regulate_cost', type: 'input' },
      { required: false, editshow: true, name: '价格单位', key: 'cost_unit', type: 'input' },
      { required: false, editshow: true, name: '价格描述', key: 'cost_desc', type: 'input' },
      { required: false, editshow: true, name: '映射类型', key: 'type', type: 'select', list: [], value: 'type', label: 'name' },
      { required: false, editshow: true, name: '更新时间', key: 'upload_time', type: 'input' },
    ]
  })

  const onVisable = async (val?: any) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    state.content.forEach((v:any) => {
      if(v.key == 'type') v.list = !proxy.isNull(publicStore._public.deviceTypes)? publicStore._public.deviceTypes : []
      if(v.name == '操作') v.key = !proxy.isNull(configStore.user) && configStore.user.role_id == '1' ? {save: '保存', add: '添加', upd: '编辑', del: '删除'} : {save: '保存' }
    })
    state.editFrom.forEach((v:any) => {
      if(v.key == 'type') v.list = !proxy.isNull(publicStore._public.deviceTypes)? publicStore._public.deviceTypes : []
      // if(v.name == '操作') v.key = !proxy.isNull(configStore.user) && configStore.user.role_id == '1' ? {save: '保存', add: '添加', upd: '编辑', del: '删除'} : {save: '保存', upd: '编辑', }
    })
    init()
  }

  const init = async() => {
    let query = {model: state.model}
    let res = await publicStore.http({Api: query})
    state.list = proxy.isNull(res)? [] : res
    publicStore._public.RegulateCost = [...state.list]
    setCost()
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

  const setCost = async (val) => {
    if(proxy.isNull(publicStore._public.RegulateCost)) return
    let RegulateCost = JSON.parse(JSON.stringify(publicStore._public.RegulateCost))
    let query = {}
    let cost_details = RegulateCost.map((v) => {
      delete v.type
      v.regulate_cost = Number(v.regulate_cost)
      return v
    })
    query.cost_details = cost_details
    let params = {query: query, ip: proxy.getHttp('ip'), port: "8808", url: "/api/cost/regulation_cost"}
    let res = await publicStore.http({httpApi: params})
    console.log('同步成本设置---', res)
  }
 
  // 暴露给父组件
  defineExpose({
    onVisable
  })
</script>

<style scoped lang="scss">

</style>
