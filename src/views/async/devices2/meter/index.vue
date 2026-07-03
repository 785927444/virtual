<template>
  <div class="layout-col">
    <!-- 面包屑 -->
    <aa-nav />
    <!-- 内容 -->
    <div class="layout-row plr15 pb15">
      <l1 ref="treeRef" class="flex1 hh100 mr15" />
      <div class="flex4 layout-col">
        <div class="flex-sc flex1 ww100 hidden mb15">
          <r3 class="flex2 mr15" />
          <r1 class="flex3" />
        </div>
        <r2 class="flex2" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  import l1 from "./l1";
  import r1 from "./r1";
  import r2 from "./r2";
  import r3 from "./r3";
  import api from "@/api";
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
    publicStore.rechart()
    state.devices = new Devices({type: 'METER', treeRef: true})
    createScheduled("meter_control", 5 * 1000, () => {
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
    await state.devices.getDevicesLine('DevicesPower', [{name: '功率趋势', code: 'Total_active_power', data: []}]);
    getStatus()
  }

  const getStatus = async() => {
    if(proxy.isNull(publicStore._public.homeDevices)) return
    let query =  {model: 't_sensor', args: `type='METER'`}
    let params = { Api: query}
    let headers = {ip: '172.16.30.55:8808'} 
    publicStore.http(params, '/api/v1/terminal/middle/query', headers).then((res:any) => {
      if(proxy.isNull(res)) return
      publicStore._public.statusSecs = res
      let statusSec0 = 0
      let statusSec1 = 0
      publicStore._public.homeDevices.forEach(v => {
        let exist = res.find(item => item.id == v.id)
        if(exist) {
          v.statusSec = exist.computeIntvalSec&&exist.computeIntvalSec > 9998 ? '1' : '0'
          if(v.statusSec == '1') {
            statusSec1++
          }else{
            statusSec0++
          }
        }
      })
      publicStore._public.statusSec0 = statusSec0
      publicStore._public.statusSec1 = statusSec1
    })
  }
</script>