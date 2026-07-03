<template>
  <div class="layout-row plr15 pb15">
    <MyTree class="flex1 hh100 mr15"></MyTree>
    <div class="flex4 layout-col">
      <t1 class="mb25"></t1>
      <r1 class="flex5"></r1>
    </div>
  </div>
</template>
<script lang="ts" setup>
import MyTree from "../tree";
import t1 from "./t1";
import r1 from "./r1";
import scheduled from "@/utils/scheduled";
const { createScheduled } = scheduled();
const { proxy }: any = getCurrentInstance();
const configStore = proxy.configStore();
const publicStore = proxy.publicStore();
const state = reactive({
  ...publicStore.$state,
  type: 'airconditioner',
});

onMounted(async () => {
  await getInit();
  getDevices();
  createScheduled("air_control", 3 * 1000, () => {
    getDevicesData();
  });
});

watch(() => publicStore._public.init, async (val) => {
  getDevices();
},{ immediate: false, deep: true });

const getInit = async () => {
  let query1 = {model: "t_station", args: `parent_id='${configStore.distributId}'`};
  let query2 = { model: "t_sensor_control_property"}
  let query3 = { model: "t_sensor_template_control_point"}
  let res = await publicStore.http({ Api1: query1, Api2: query2, Api3: query3 })
  state.bays = proxy.isNull(res.Api1)? [] : res.Api1;
  publicStore._public.sensorControls = proxy.isNull(res.Api2)? [] : res.Api2;
  publicStore._public.templateControls = proxy.isNull(res.Api3)? [] : res.Api3.sort((a, b) => a.order - b.order);
};

const getDevices = async () => {
  let query = {
    model: "t_sensor",
    args: `stationNum='${configStore.distributId}' and class='0' and type='${state.type}'`,
  };
  let params = { Api: query };
  let res = await publicStore.http(params);
  publicStore._public.devices = proxy.isNull(res) ? [] : res;
  let bays = [];
  state.query = {model: "redis"}
  state.query.key = publicStore._public.devices.map((a) => {
    // 控制
    a.control = []
    let sensorControls = publicStore._public.sensorControls.filter(b=>b.sensor_id == a.id)
    if(!proxy.isNull(sensorControls)){
      sensorControls.forEach(c => {
        if(!proxy.isNull(c.value)){
          try {
            let temp = JSON.parse(c.value)
            a.control.push(temp)
          } catch (error) {
            console.error("解析失败:", error.message)
          }
        }
      })
    } else{
      let templateControls = publicStore._public.templateControls.filter(b=>b.sensor_type == a.type)
      if(!proxy.isNull(templateControls)){
        templateControls.forEach(c => {
          if(!proxy.isNull(c.calcRuleExpres)){
            try {
              let temp = JSON.parse(c.calcRuleExpres)
              a.control.push(temp)
            } catch (error) {
              console.error("解析失败:", error.message)
            }
          }
        })
      }
    }
    // 间隔
    let bay1 = state.bays.find(b=>b.id == a.bayNum);
    let bay2 = bays.find(b=>b.id == a.bayNum);
    if(bay1 && !bay2) bays.push(bay1);
    // 实时
    return "mo:Hash:sensor:" + a.id;
  });
  publicStore._public.bays = bays;
  getDevicesData();
};

const getDevicesData = async () => {
  if (proxy.isNull(publicStore._public.bays)) return;
  let params = { getApi: state.query };
  let res = await publicStore.http(params);
  let baysData = [];
  let homeinfo = {};
  let airinfo = {};
  publicStore._public.bays.forEach((v) => {
    let info = Object.assign({}, v);
    info.bayDevices = publicStore._public.devices.filter(
      (a) => a.bayNum == info.id
    );
    info.bayDevices.forEach((vv) => {
      // 重置实时
      let device =  Object.assign({}, vv)
      let redis_exist = res.find(a=>a.sensor_id == vv.id)
      let redis_data = redis_exist? redis_exist : {}
				Object.assign(device, redis_data)
      if(device.isAlarm) device.alarm = device.isAlarm>0? '1' : '0'
      setData(info, redis_data)
      if (vv.type == "airconditioner") setData(airinfo, redis_data);
      // 获取设备
      if (vv.type == "airconditioner") airinfo.devices? airinfo.devices.push(device) : (airinfo.devices = [device]);
    });
    baysData.push(info);
  });
  publicStore._public.baysData = baysData;
  publicStore._public.homeinfo = homeinfo;
  // console.log("publicStore._public.homeinfo---", publicStore._public.homeinfo)
  publicStore._public.airinfo = airinfo;
  console.log("publicStore._public.airinfo---", publicStore._public.airinfo)
};

const setData = (info, data) => {
  info["sum"] = !info["sum"] ? 1 : info["sum"] + 1;
  Object.keys(data).forEach((key) => {
    if (
      (key.indexOf("_tc") == -1 || key == "timestamp_tc") &&
      (typeof data[key] === "number" ||
        (typeof data[key] === "string" &&
          data[key].trim() !== "" &&
          !isNaN(Number(data[key].trim()))))
    ) {
      info[key] = !info[key]
        ? Number(data[key])
        : Number(info[key]) + Number(data[key]);
      if (key == "offline") {
        info["offline" + data[key]] = !info["offline" + data[key]]
          ? 1
          : Number(info["offline" + data[key]]) + 1;
      }
      if (key == "2022") {
        // data[key] = data[key] == '2'? '0' : data[key] == '3'? '1' : data[key]
        info["2022" + data[key]] = !info["2022" + data[key]]
          ? 1
          : Number(info["2022" + data[key]]) + 1;
      }
    }
  });
};

</script>