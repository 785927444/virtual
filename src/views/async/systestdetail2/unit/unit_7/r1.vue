<template>
  <div class="ww100 flex-col-ss">
		<!-- 标题 -->
		<aa-title :title="'【'+(publicStore.active?publicStore.active.name:'')+'】测试结果'">
      <template #right-content>
        <div class="flex-ec bgi6 ptb3 plr6 rad2 cursor" @click.stop="reportRef.onVisable()" v-if="publicStore.active.status == '2'">
          <span class="mr2">生成报告</span>
        </div>
      </template>
    </aa-title>
    <!-- 内容 -->
    <div class="ww100 hh100 flex-ss warp i15 ba1 p8">
      <!-- <div class="ww15 hh100 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">调控日期<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.date != null ? publicStore.active.res.date:'--' }}</span>
            </div>
          </div>
        </div>
      </div> -->
      <div class="ww25 hh100 p8">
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
      <div class="ww15 hh100 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">持续时间<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.duration != null ? publicStore.active.res.duration + ' s':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww15 hh100 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">目标功率<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.target != null ? publicStore.active.res.target:'--' }} kW</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww15 hh100 p8">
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
      <div class="ww15 hh100 p8">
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
      <div class="ww15 hh100 p8">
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
  </div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  let reportRef = $ref()
  let processRef = $ref()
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
  