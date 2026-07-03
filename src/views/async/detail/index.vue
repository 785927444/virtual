<template>
  <div class="layout-col hidden">
    <!-- 面包屑 -->
    <div class="ww100 flex-sc bs2 h40 mb15">
      <div class="cursor hh100 ptb10 plr20 i21"></div>
      <div class="cursor hh100 ptb10 plr20 i21"></div>
      <div class="flex1 hh100 flex-ec">
        <img src="@/assets/imgs/uu1.png" />
        <span class="ml15 cb cursor" @click.stop="router.go(-1)">返回</span>
        <span class="mlr10 cc">/</span>
        <span class="mr10 cursor fontStyle">设备详情</span>
        <img src="@/assets/imgs/uu2.png" />
      </div>
    </div>
    <!-- 设备详情 -->
    <div class="layout-row hidden plr15 pb15">
      <!-- 设备列表 -->
      <div class="ww100 hidden flex1">
        <datas class="ww100 hidden flex1" ref="initRef" />
      </div>
      <!-- 数据分析 -->
      <div class="ww100 hidden flex5 flex-col ml15">
        <!-- 标题 -->
        <aa-title title="数据分析">
          <template #right-content>
              <div class="ww100 flex-ec i15">
                <span class="pl10">时间：</span>
                <span class="w50x8">
                <el-date-picker style="width:100%;" v-model="publicStore.datetime" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss"
                type="datetimerange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" @change="publicStore.status=false;initRef.init()" />
                </span>
              </div>
          </template>
        </aa-title>
        <!-- 内容 -->
        <div class="layout-row hidden">
          <data1 class="flex2 hh100 hidden mr15" />
          <div class="flex7 layout-col pt15">
            <data2 class="hh100 hidden flex1" @init="publicStore.status=false;initRef.init()"/>
            <chart2 v-if="route.query&&route.query.code2" class="hh100 hidden flex1" />
            <!-- <alarm v-else class="hh100 hidden flex1" /> -->
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import datas from './datas'
  import data1 from './data1'
  import data2 from './data2'
  import alarm from './alarm'
  import chart2 from './other/chart2'
  const router = useRouter()
  const route = useRoute()
  const { proxy }: any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const state = reactive({
    ...publicStore.$state,
  });
  let initRef = $ref()
</script>

<style lang="scss">

</style>
