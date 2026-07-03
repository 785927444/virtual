<template>
  <div class="ww100 flex-col-ss">
		<!-- 标题 -->
		<aa-title :title="'【'+(publicStore.active?publicStore.active.name:'')+'】测试结果'">
      <template #right-content>
        <div class="flex-ec bgi1 ptb3 plr6 rad2 cursor mr10" @click.stop="commandRef.onVisable(publicStore.active, '')"  v-if="!isNull(publicStore.active.attr) && publicStore.active.attr.algorithm && publicStore.active.attr.algorithm == '1'">
          <span class="mr2">策略记录</span>
        </div>
        <div class="flex-ec bgi6 ptb3 plr6 rad2 cursor" @click.stop="reportRef.onVisable()" v-if="publicStore.active.status == '2'">
          <span class="mr2">生成报告</span>
        </div>
      </template>
    </aa-title>
    <!-- 内容 -->
    <div class="ww100 hh100 flex-ss warp i15 ba1 p8">
      <div class="ww25 hh100 p8" v-if="publicStore.active && publicStore.active.type &&  (publicStore.active.type.indexOf('enti')==-1 && publicStore.active.type.indexOf('calc')==-1)">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">调控时段<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.period != null ? publicStore.active.res.period:'--' }}</span>
                <!-- <span class="f14 white ww100 tc lh20">{{ publicStore.active?.res?.period != null ? publicStore.active.res.period.match(/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/)[0]:'--' }}</span> -->
                <!-- <span class="f14 white ww100 tc lh20">{{ publicStore.active?.res?.period != null ? publicStore.active.res.period.match(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/)[0]:'--' }}</span> -->
            </div>
          </div>
        </div>
      </div>
      <div class="flex1 hh100 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">持续时间<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.duration != null ? publicStore.active.res.duration + ' s':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex1 hh100 p8" v-if="publicStore.active && publicStore.active.type && publicStore.active.type.indexOf('enti')!=-1 && publicStore.active.attr.scene != 'alleviating_heavy_overload'">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">补贴收益<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.subsidy_price != null ? publicStore.active.res.subsidy_price + ' 元':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex1 hh100 p8" v-if="publicStore.active && publicStore.active.type && (publicStore.active.type.indexOf('enti')!=-1 || publicStore.active.type.indexOf('calc')!=-1)">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">总成本<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.total_cost != null ? publicStore.active.res.total_cost + ' 元':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex1 hh100 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">目标功率<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.target != null ? publicStore.active.res.target:'--' }} kW</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 缓解重过载 -->
      <div class="flex1 hh100 p8" v-if="publicStore.active?.attr?.scene === 'alleviating_heavy_overload'">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row cursor">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">过载时长<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.overload_time != null ? publicStore.active.res.overload_time + ' s':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex1 hh100 p8" v-if="publicStore.active?.attr?.scene === 'alleviating_heavy_overload'">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row cursor">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">重过载比例<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.overload_acs != null ? publicStore.active.res.overload_acs + ' %':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex1 hh100 p8" v-if="publicStore.active?.attr?.scene === 'alleviating_heavy_overload'">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row cursor">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">过载平均功率<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.overload_avgpower != null ? publicStore.active.res.overload_avgpower + ' kW':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 非缓解重过载 -->
      <div class="flex1 hh100 p8" v-if="publicStore.active?.attr?.scene != 'alleviating_heavy_overload'">
          <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
            <div class="layout-row cursor" @click.stop="processRef.onVisable(publicStore.active, 'average')">
              <img class="w18 absolute t2 r1" src="@/assets/imgs/point.png" />
              <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                  <span class="pt5 pb5">响应时间<span></span></span>
                  <span class="pb5 f16  white">{{ publicStore.active?.res?.average != null ? publicStore.active.res.average + ' s':'--' }}</span>
              </div>
            </div>
          </div>
      </div>
      <div class="flex1 hh100 p8" v-if="publicStore.active?.attr?.scene != 'alleviating_heavy_overload'">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row cursor" @click.stop="processRef.onVisable(publicStore.active, 'acs')">
            <img class="w18 absolute t2 r1" src="@/assets/imgs/point.png" />
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">响应速率<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.acs != null ? publicStore.active.res.acs + ' kW/s':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="flex1 hh100 p8" v-if="publicStore.active?.attr?.scene != 'alleviating_heavy_overload'">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row cursor" @click.stop="processRef.onVisable(publicStore.active, 'accuracy')">
            <img class="w18 absolute t2 r1" src="@/assets/imgs/point.png" />
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">功率调节误差<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.accuracy != null ? publicStore.active.res.accuracy + ' %':'--' }}</span>
            </div>
          </div>
        </div>
      </div> 
    </div>
    <!-- 底部 -->
		<aa-foot></aa-foot>
    <!-- 生成报告模板 -->
    <Report ref="reportRef" />
    <!-- 过程 -->
    <Process ref="processRef" />
    <!-- 策略记录 -->
    <Command ref="commandRef" />
  </div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  let reportRef = $ref()
  let processRef = $ref()
  let commandRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
    ress: [
      {name: '失败', value: '0', color: 'i8'},
      {name: '通过', value: '1', color: 'i12'},
    ],
  })

</script>
  
<style scoped lang="scss">
.s{color: #fbd59d;}
</style>
  