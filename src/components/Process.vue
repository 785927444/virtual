<template>
  <div class="topclass">
    <el-dialog v-model="state.isFalse" :title="title?title:state.title?state.title:'过程数据展示'" :before-close="onVisable" :draggable="true" width="50%">
      <div class="layout-col maxHeight i15 f16 white" v-if="!proxy.isNull(state.form) && !proxy.isNull(state.form.res)">
        <!-- 响应速度 -->
        <div class="layout-col overlay p20" v-if="state.remark == 'average'">
          <div class="layout-col bo-i15-1">
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">标准公式</span>
              <div class="i15 flex1 p10 bol-i15-1 flex-col">
                <div class="formula">
                  <span class="var"><span class="var">t</span><sub class="sub">up</sub></span> = <span class="fraction">
                    <span><span class="var">t</span><sub class="sub">2</sub> − <span class="var">t</span><sub class="sub">1</sub></span>
                  </span>
                </div>
                <div class="f14 mt10">
                  <div><span class="var">t</span><sub class="sub">up</sub> —— 被测试虚拟电厂按照从<span class="denominator"><span class="var">P</span><sub class="sub">1,targ</sub></span>到<span class="denominator"><span class="var">P</span><sub class="sub">2,targ</sub></span>,方向完成一次向上的调节</div>
                  <div><span class="var">t</span><sub class="sub">1</sub> —— 记录被测试虚拟电厂功率首次高于并在调节过程中始终高于<span class="denominator"><span class="var">P</span><sub class="sub">1,targ</sub></span>的10%的时刻</div>
                  <div><span class="var">t</span><sub class="sub">2</sub> —— 记录被测试虚拟电厂的功率首次达到并维持在目标功率的90%的时刻</div>
                </div>
              </div>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">计算方式</span>
              <span class="flex1 p10 bol-i15-1">响应达标时间 - 控制开始时间</span>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">控制开始时间</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.start?parseTime(state.form.res.start):'-' }}</span>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">响应达标时间</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.end?parseTime(state.form.res.end):'-' }}</span>
            </div>
            <div class="ww100 flex-sc f18">
              <span class="w50x3 p10">计算结果</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.average?state.form.res.average:'-' }}<span class="ml3">s</span></span>
            </div>
          </div>
        </div>
        <!-- 响应速率 -->
        <div class="layout-col overlay p20" v-if="state.remark == 'acs'">
          <div class="layout-col bo-i15-1">
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">标准公式</span>
              <div class="i15 flex1 p10 bol-i15-1 flex-col">
                <div class="formula">
                  <span class="var"><span class="var">V</span><sub class="sub">up</sub></span> = <span class="fraction">
                    <span>（<span class="var">P</span><sub class="sub">2,targ</sub> − <span class="var">P</span><sub class="sub">1,targ</sub>）/ <span class="var">t</span><sub class="sub">up</sub></span>
                  </span>
                </div>
                <div class="f14 mt10">
                  <div><span class="var">V</span><sub class="sub">up</sub> —— 向上的调节速率</div>
                  <div><span class="var">t</span><sub class="sub">up</sub> —— 被测试虚拟电厂按照从<span class="denominator"><span class="var">P</span><sub class="sub">1,targ</sub></span>到<span class="denominator"><span class="var">P</span><sub class="sub">2,targ</sub></span>,方向完成一次向上的调节</div>
                  <div><span class="var">P</span><sub class="sub">1,targ</sub> —— 向上调节速率测试时间段内的稳态目标功率值，较小功率</div>
                  <div><span class="var">P</span><sub class="sub">2,targ</sub> —— 向上调节速率测试时间段内的稳态目标功率值，较大功率</div>
                </div>
              </div>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">计算方式</span>
              <span class="flex1 p10 bol-i15-1">（起始功率 - 首个达标功率）/ 响应时间</span>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">响应时间</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.average?state.form.res.average:'-' }}</span>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">起始功率</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.initial?state.form.res.initial:'-' }}kW</span>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">首个达标功率</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.arrival?state.form.res.arrival:'-' }}kW</span>
            </div>
            <div class="ww100 flex-sc f18">
              <span class="w50x3 p10">计算结果</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.acs?state.form.res.acs:'-' }}<span class="ml3">kW/s</span></span>
            </div>
          </div>
        </div>
        <!-- 功率调节误差 -->
        <div class="layout-col overlay p20" v-if="state.remark == 'accuracy'">
          <div class="layout-col bo-i15-1">
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">标准公式</span>
              <div class="i15 flex1 p10 bol-i15-1 flex-col">
                <div class="formula">
                  <span class="var">ε₁</span> = |<span class="fraction">
                    <span class="numerator"><span class="var">P</span><sub class="sub">as,cap,targ</sub> − <span class="var">P</span><sub class="sub">as,cap,av</sub></span>
                    <span class="denominator"><span class="var">P</span><sub class="sub">as,cap,targ</sub></span>
                  </span>| × 100%
                </div>
                <div class="f14 mt10">
                  <div><span class="var">P</span><sub class="sub">as,cap,av</sub> —— 按给定目标调节容量运行时段内采样的各实际调节容量值的平均值</div>
                  <div><span class="var">P</span><sub class="sub">as,cap</sub>(k) —— k时刻的实际调节容量</div>
                  <div>N —— 满足目标调节容量要求时间段内测试仪器记录的功率值的总个数</div>
                  <div>ε₁ —— 给定目标调节容量的调节精度</div>
                </div>
              </div>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">计算方式</span>
              <span class="flex1 p10 bol-i15-1">（（起始功率- 平均调节功率）-（起始功率 -目标功率））/（起始功率 -目标功率）* 100</span>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">起始功率</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.initial?state.form.res.initial:'-' }}kW</span>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">目标功率</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.target?state.form.res.target:'-' }}kW</span>
            </div>
            <div class="ww100 flex-sc f18 bob-i15-1">
              <span class="w50x3 p10">平均调节功率</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.avgpower?state.form.res.avgpower:'-' }}kW</span>
            </div>
            <div class="ww100 flex-sc f18">
              <span class="w50x3 p10">计算结果</span>
              <span class="flex1 p10 bol-i15-1">{{ state.form.res.accuracy?state.form.res.accuracy:'-' }}<span class="ml3">%</span></span>
            </div>
          </div>
        </div>
      </div>
      <template #footer v-if="!isNull(state.form.res) && !isNull(state.form.res.result)">
        <div class="dialog-footer mt20">
          <el-button size="large" type="info" class="i23 bg-white" @click="onVisable">取 消</el-button>
          <el-button size="large" type="info" class="white bgi22" @click.stop="processDetailRef.onVisable(state.form, state.remark)">过程数据</el-button>
        </div>
      </template>
    </el-dialog>
    <!-- 过程详情 -->
    <ProcessDetail ref="processDetailRef" />
  </div>
</template>

<script lang="ts" setup>
  import api from '@/api'
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  let processDetailRef = $ref()
  // const route = useRoute()
  const state = reactive({
	  ...publicStore.$state,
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
    state.remark = remark
    if(state.remark == 'average'){
      state.title = '响应速度计算'
    } else if(state.remark == 'acs'){
      state.title = '响应速率计算'
    } else if(state.remark == 'accuracy'){
      state.title = '功率调节误差计算'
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