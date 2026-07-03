<template>
  <div class="layout-col">
    <!-- 面包屑 -->
    <aa-nav />
    <!-- 内容 -->
    <div class="layout-row plr15 pb15">
      <!-- 左边 -->
      <div class="flex-col flex2 ww100 hidden">
        <l1 class="flex2 mb15" />
        <div class="flex-col flex1 ww100 hidden">
          <l2 class="flex1" />
        </div>
      </div>
      <!-- 右边 -->
      <div class="flex-col flex5 ww100 hidden ml15">
        <div class="flex-sc flex1 ww100 hidden mb15">
          <r1 class="flex1 mr15" />
          <r3 class="flex1" />
        </div>
        <r2 class="flex2" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
	import l1 from './l1'
	import l2 from './l2'
  import l3 from './l3'
	import r1 from './r1'
	import r2 from './r2'
  import r3 from './r3'
  import Devices from '@/utils/devices';
  import scheduled from "@/utils/scheduled";
  const { createScheduled } = scheduled();
  const { proxy }: any = getCurrentInstance();
  const configStore = proxy.configStore();
  const publicStore = proxy.publicStore();
  const state = reactive({
    ...publicStore.$state,
  });

  onMounted(async () => {
    state.devices = new Devices({type: 'RLC'})
    createScheduled("rlc_control", 2 * 1000, () => {
      init(true)
    });
  });

  watch(() => publicStore.active, async (val) => {
    if(proxy.isNull(val)) return
    init()
  },{ immediate: false, deep: true });

  const init = async(key) => {
    if(!key) state.devices.getDevices();
    state.devices.getDevicesData();
  }

  watch(() => publicStore._public.homeInfo, async (val) => {
    if(proxy.isNull(val)) return
    getDevicesPower()
  },{ immediate: false, deep: true });

  // 功率比例
  const getDevicesPower = async() => {
    if(!publicStore._public.homeInfo) return
    // R型
    const R_A_PHASE_P = publicStore._public.homeInfo.R_A_PHASE_P? publicStore._public.homeInfo.R_A_PHASE_P : 0
    const R_B_PHASE_P = publicStore._public.homeInfo.R_B_PHASE_P? publicStore._public.homeInfo.R_B_PHASE_P : 0
    const R_C_PHASE_P = publicStore._public.homeInfo.R_C_PHASE_P? publicStore._public.homeInfo.R_C_PHASE_P : 0
    // L型
    const L_A_PHASE_P = publicStore._public.homeInfo.L_A_PHASE_P? publicStore._public.homeInfo.L_A_PHASE_P : 0
    const L_B_PHASE_P = publicStore._public.homeInfo.L_B_PHASE_P? publicStore._public.homeInfo.L_B_PHASE_P : 0
    const L_C_PHASE_P = publicStore._public.homeInfo.L_C_PHASE_P? publicStore._public.homeInfo.L_C_PHASE_P : 0
    // C型
    const C_A_PHASE_P = publicStore._public.homeInfo.C_A_PHASE_P? publicStore._public.homeInfo.C_A_PHASE_P : 0
    const C_B_PHASE_P = publicStore._public.homeInfo.C_B_PHASE_P? publicStore._public.homeInfo.C_B_PHASE_P : 0
    const C_C_PHASE_P = publicStore._public.homeInfo.C_C_PHASE_P? publicStore._public.homeInfo.C_C_PHASE_P : 0
    // 计算
    const R_PHASE_P =  R_A_PHASE_P + R_B_PHASE_P + R_C_PHASE_P
    const L_PHASE_P =  L_A_PHASE_P + L_B_PHASE_P + L_C_PHASE_P
    const C_PHASE_P =  C_A_PHASE_P + C_B_PHASE_P + C_C_PHASE_P
    const sum = R_PHASE_P + L_PHASE_P + C_PHASE_P
    let name = 'DevicesPower'
    let chart = [
      {name: 'R型功率', value: R_PHASE_P, rate: Math.floor((R_PHASE_P/sum*1000))/10},
      {name: 'L型功率', value: L_PHASE_P, rate: Math.floor((L_PHASE_P/sum*1000))/10},
      {name: 'C型功率', value: C_PHASE_P, rate: Math.floor((C_PHASE_P/sum*1000))/10},
    ]
    publicStore._public[name] = chart
  }

</script>

<style lang="scss">
 
</style>
