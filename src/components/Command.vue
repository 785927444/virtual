<template>
  <div class="topclass">
    <el-dialog v-model="state.isFalse" :title="title?title:state.title?state.title:'控制策略记录'" :before-close="onVisable" :draggable="true" width="50%">
      <div class="layout-col maxHeight i15 f16 white" v-if="!proxy.isNull(state.form) && !proxy.isNull(state.form.res)">
        <div class="layout-col overlay p20">
          <!-- <div class="row bgi22">
            <div :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i" v-show="v.show" :class="typeof(v.key) == 'object'?v.width +' '+ 'mlr5':v.width">{{v.name}}</div>
          </div> -->
          <div class="table">
            <div class="ww100 flex-col" v-for="(items, indexs) in state.list" :key="indexs">
              <div class="flex-sc ww100 fw row bgi22">
                <span>第{{ state.list.length - indexs }}阶段-</span>
                <span>调控时间：</span>
                <span>{{ parseTime(items.timestamp) }}</span>
              </div>
              <div class="row cursor" :class="index%2 == 1?'bgi23':'bgi18'" v-for="(item, index) in items.v_value" :key="index" @click="handleClick('active', item)">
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
                  <span v-else-if="v.key == '%'">{{isNull(item)? '/' : item}}</span>
                  <span v-else>{{isNull(item[v.key]) && v.key!=''? '/' : item[v.key]}}</span>
                </div>
              </div>
            </div>
            <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer mt20">
          <el-button size="large" type="info" class="i23 bg-white" @click="onVisable">取 消</el-button>
          <el-button size="large" type="info" class="white bgi22" @click.stop="handleClick('out')">导 出</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
  import api from '@/api'
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  // const route = useRoute()
  const state = reactive({
	  ...publicStore.$state,
    content: [
      { width: 'w60',   show: true, align: 'center', key: '*', name: '序号' },
      // { width: 'w50x4', show: true, align: 'left',  key: 'timestamp', name: '控制时间', type: 'time' },
      { width: 'flex1', show: true, align: 'left',  key: '%', name: '控制记录' },
    ],
    export: [
      { key: 'timestamp', name: '控制时间' }, 
      { key: 'value', name: '控制记录' }, 
    ],
  })
  const props = defineProps({
    title: {
      type: String,
      default: ()=>{return ''}
    },
  })

  // 打开关闭弹窗
  const onVisable = async(val?:any, remark?:string) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    state.form = Object.assign({}, val)
    state.form = val
    state.remark = remark
    if(state.form.middata && !proxy.isNull(state.form.middata.command)){
      state.list = state.form.middata.command.sort((a, b) => b.timestamp - a.timestamp)
      // state.list = [...list]
    }
  }

  const handleClick = async(remark, val) => {
    if(remark == 'out'){
      let list = []
      state.list.forEach(v => {
        if(v.timestamp){
          let timestamp = proxy.parseTime(v.timestamp)
          if(v.v_value){
            v.v_value.forEach(vv => {
              let item = {timestamp: timestamp, value: vv}
              list.push(item)
            })
          }
        }
      })
      let name = publicStore.active.name + '-策略控制日志'
      proxy.handleExport(state.export, list, name)
    }
  }

  // 暴露给父组件
  defineExpose({
    onVisable
  })
</script>

<style lang="scss" scoped>
  :deep(input:-webkit-autofill) {
    -webkit-text-fill-color: #f5f5f5 !important;
  }
  :deep(.el-dialog__body){
    padding: 0 !important;
  }
  .maxHeight{
    max-height: 500px;
    min-height: 200px;
  }
  .formula {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }
  .fraction {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    vertical-align: middle;
  }
  .numerator {
    border-bottom: 1px solid currentColor;
    padding: 0 4px;
    text-align: center;
  }
  .denominator {
    padding: 0 4px;
    text-align: center;
  }
  .var {
    font-style: italic;
    font-family: 'Times New Roman', serif;
  }
  .sub {
    font-size: 0.75em;
  }
</style>