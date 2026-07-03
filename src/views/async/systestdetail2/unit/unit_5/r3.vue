<template>
  <div class="layout-col">
  <!-- <div class="ww100 flex-col-ss h50x8 hidden"> -->
		<!-- 标题 -->
		<aa-title title="测试过程日志">
      <template #right-content>
        <div class="flex-ec bgi11 ptb3 plr6 rad2 cursor" @click.stop="handleClick('out')">
          <span class="mr2">导出</span>
        </div> 
      </template>
    </aa-title>
    <!-- 内容 -->
    <div class="layout-col i15 ba1 p20">
      <div class="row bgi22">
        <div :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i" v-show="v.show" :class="typeof(v.key) == 'object'?v.width +' '+ 'mlr5':v.width">{{v.name}}</div>
      </div>
      <div class="layout-col" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.res)">
        <div class="table">
          <div class="row cursor" :class="index%2 == 1?'bgi23':'bgi18'" v-for="(item, index) in !isNull(publicStore._public) && !isNull(publicStore._public.RecordData)?publicStore._public.RecordData:[]" :key="index" @click="handleClick('active', item)">
            <div v-show="v.show" :class="v.width" :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i">
              <span v-if="typeof(v.key) == 'object'" class="cursor mlr5" :class="kk=='add'||state.auth[kk] == false?'none':kk=='del'?'i8':'i21'" v-for="(vv, kk, ii) in v.key" :key="ii" @click.stop="handleClick(kk, item)">{{vv}}</span>
              <span v-else-if="v.key=='*'">{{(state.page-1)*state.limit + index+1}}</span>
              <span v-else-if="v.type == 'time'">{{item[v.key] == 0?'/':parseTime(item[v.key])}}</span>
              <span v-else-if="v.type == 'select'" :class="find(v.list, [v.value, item[v.key]], 'color')?find(v.list, [v.value, item[v.key]], 'color'):''">
                {{find(v.list, [v.value, item[v.key]], v.label)}}
              </span>
              <span v-else-if="v.type == 'switch'">
                <el-switch v-model="item[v.key]" :active-text="v.value[1].name" :inactive-text="v.value[0].name" :active-value="v.value[1].value" :inactive-value="v.value[0].value" inline-prompt @change="handleClick('switch', item)"></el-switch>
              </span>
              <span v-else-if="v.type == 'input'"><el-input v-model="item[v.value]" placeholder="请输入" style="width: 150px;" size="small" /></span>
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
              <span v-else-if="v.type == 'decrypt'">{{isNull(item[v.key]) && v.key!=''? '/' : decrypt(item[v.key])}}</span>
              <span v-else>{{isNull(item[v.key]) && v.key!=''? '/' : item[v.key]}}</span>
            </div>
          </div>
          <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
        </div>
        <!-- <Pagination class="plr20" v-show="state.total>0" :total="state.total" v-model:page.sync="state.page" v-model:limit.sync="state.limit" @pagination="init" /> -->
      </div>
    </div>
    <!-- 底部 -->
    <aa-foot></aa-foot>
  </div>
</template>

<script lang="ts" setup>
  import ec from "@/utils/chart"
  const { drawChart } = ec()
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  const state = reactive({
	  ...publicStore.$state,
    content: [
      { width: 'w60',   show: true, align: 'center', key: '*', name: '序号' },
      { width: 'w50x4', show: true, align: 'center',  key: 'timestamp', name: '采样时间', type: 'time' },
      { width: 'w50x3', show: true, align: 'center',  key: 'value', name: '功率（kW）' },
    ],
    export: [
      { key: 'timestamp', name: '采样时间' }, 
      { key: 'value', name: '功率（kW）' }, 
    ],
  })

  watch(() => publicStore.active, async(val, old) => {
    if(proxy.isNull(val)) return
    if(proxy.isNull(val.res)) return
    await nextTick();
    if(val.type == 'unit_7' || val.type == 'unit_8') {
      let content = state.content.find(a=>a.key == 'temperature')
      if(proxy.isNull(content)) state.content.push({ width: 'w50x3', show: true, align: 'center',  key: 'temperature', name: '温度（℃）' })
      let exports = state.export.find(a=>a.key == 'temperature')
      if(proxy.isNull(exports)) state.export.push({ key: 'temperature', name: '温度（℃）' })
    }
    if(val.type == 'unit_3' || val.type == 'unit_4') {
      let content = state.content.find(a=>a.key == 'C_AGC')
      if(proxy.isNull(content)) state.content.push({ width: 'w50x3', show: true, align: 'center',  key: 'C_AGC', name: '限功百分比' })
      let exports = state.export.find(a=>a.key == 'C_AGC')
      if(proxy.isNull(exports)) state.export.push({ key: 'C_AGC', name: '限功百分比' })
    }
    let Data = []
    let Chart = []
    if(!proxy.isNull(val.res.throughputpower)) {
      Data = JSON.parse(JSON.stringify(val.res.throughputpower))
      Data = Data.sort((a, b) => b.timestamp - a.timestamp)
      if(!proxy.isNull(val.res.throughput)){
        let code = ''
        if(publicStore.active.type == 'unit_3' || publicStore.active.type == 'unit_4') code = 'C_AGC'
        if(publicStore.active.type == 'unit_7' || publicStore.active.type == 'unit_8') code = 'temperature'
        Data.forEach(v => {
          let exist = val.res.throughput.find(a=>a.timestamp == v.timestamp)
          if(!proxy.isNull(exist)) {
            v[code] = exist.value
          }
        })
      }
    }
    publicStore._public.RecordData = Data
    publicStore._public.RecordChart = Chart
  }, { immediate: false, deep: true });

  const handleClick = async(remark, val) => {
    if(remark == 'out'){
      let list = publicStore._public.RecordData.map(v => {
        v.timestamp = proxy.parseTime(v.timestamp)
        return v
      })
      let name = publicStore.active.name + '-数据日志'
      proxy.handleExport(state.export, list, name)
    }
  }

</script>
  
<style scoped lang="scss">

</style>
  