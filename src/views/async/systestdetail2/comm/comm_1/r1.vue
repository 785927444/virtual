<template>
  <div class="ww100 flex-col-ss">
		<!-- 标题 -->
		<aa-title :title="'【'+(publicStore.active?publicStore.active.name:'')+'】测试结果'">
      <template #right-content>
        <div class="flex-ec bgi1 ptb3 plr6 rad2 cursor mr10" @click.stop="packetRef.onVisable(publicStore.active, 'integrity')">
          <span class="mr2">报文查看</span>
        </div>
        <div class="flex-ec bgi6 ptb3 plr6 rad2 cursor" @click.stop="reportRef.onVisable()" v-if="publicStore.active.status == '2'">
          <span class="mr2">生成报告</span>
        </div>
      </template>
    </aa-title>
    <!-- 内容 -->
    <div class="ww100 hh100 flex-ss warp i15 ba1 p8 hidden">
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">测试日期<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.date != null ? publicStore.active.res.date:'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">测试时段<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.period != null ? publicStore.active.res.period:'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">测试时长<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.duration != null ? publicStore.active.res.duration + ' s':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">平均响应时间<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.average != null ? publicStore.active.res.average + ' ms':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">最大延迟<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.delay != null ? publicStore.active.res.delay + ' ms':'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">总数据包数<span></span></span>
                <span class="pb5 f16 white">{{ publicStore.active?.res?.packet != null ? publicStore.active.res.packet:'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row cursor" @click.stop="packetRef.onVisable(publicStore.active, 'integrity')">
            <img class="w18 absolute t2 r1" src="@/assets/imgs/point.png" />
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">数据完整度<span></span></span>
                <span class="pb5 f16 white">{{ publicStore.active?.res?.integrity != null ? publicStore.active.res.integrity + ' %':'--' }}</span>
              </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">成功传输数<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.success_trans != null ? publicStore.active.res.success_trans:'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">失败传输数<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.fail_trans != null ? publicStore.active.res.fail_trans:'--' }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="ww20 hh50 p8">
        <div class="ww100 hh100 p2 rad2 i15 bs bgi28">
          <div class="layout-row">
            <div class="flex-col-cc flex-sc plr5 ptb5 ww100">
                <span class="pt5 pb5">丢包率<span></span></span>
                <span class="pb5 f16  white">{{ publicStore.active?.res?.lossrate != null ? publicStore.active.res.lossrate + ' %':'--' }}</span>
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
    <Packet ref="packetRef" title="报文数据展示" />
  </div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  let reportRef = $ref()
  let packetRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
  })
	// 父子双向绑定
	const props = defineProps(['publicStore.active'])
</script>
  
<style scoped lang="scss">

</style>
  