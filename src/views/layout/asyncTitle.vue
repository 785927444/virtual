<template>
  <div class="ww100 absolute z10 t0">
    <div class="relative ww100">
      <img class="ww100" src="@/assets/imgs/top-cebg.png"/>
      <!-- 左边 -->
      <div class="absolute-cc tc layout-row plr16">
        <div class="flex3 hh100 flex-ec">
          <!-- 时间 -->
          <div class="flex2 flex-sc fontStyle">
            <!-- <div class="flex1"></div> -->
            <div class="flex1 flex-sc fw mb15">
              <span class="mr5">{{clock(state.time).ymd}}</span>
              <span class="">{{clock(state.time).sfm}}</span>
            </div>
          </div>
          <!-- 平台 -->
          <!-- <div class="flex3 hh100 flex-ec ptb20 pr50" v-if="isNull(configStore.distributId) || configStore.distributId=='0'">
            <div class="cursor hh100" @click="toPath('/home')">
              <img class="hh100" v-if="route.path == '/home'" src="@/assets/imgs/but-ll.png">
              <img class="hh100" v-else src="@/assets/imgs/but-l.png">
            </div>
            <div class="cursor hh100" @click="toPath('/devices')">
              <img class="hh100" v-if="route.path == '/devices'" src="@/assets/imgs/but-ll.png">
              <img class="hh100" v-else src="@/assets/imgs/but-l.png">
            </div>
          </div> -->
          <!-- 单站 -->
          <!-- <div class="flex3 hh100 flex-ec ptb20 pr50" v-else>
            <div class="cursor hh100" @click="toPath('/home')">
              <img class="hh100" v-if="route.path == '/home'" src="@/assets/imgs/but-11.png">
              <img class="hh100" v-else src="@/assets/imgs/but-1.png">
            </div>
            <div class="cursor hh100" @click="toPath('/devices2/photovoltaic')">
              <img class="hh100" v-if="route.path.indexOf('/devices2')!=-1"  src="@/assets/imgs/but-22.png">
              <img class="hh100" v-else src="@/assets/imgs/but-2.png">
            </div>
          </div> -->
        </div>
        <!-- 中间 标题 -->
        <div class="flex2 fw plr30 cursor relative" @click="toPath('/home')">
          <div class="ww100 absolute-cc tt35 ls2 f24 pt30" v-if="isNull(configStore.distributId) || configStore.distributId=='0'">虚拟电厂平台</div>
          <div class="ww100 absolute-cc tt35 ls2 f24 pt30" v-else>
            {{`${configStore.config.title?configStore.config.title : '虚拟电厂实境场景验证模块'}`}}
            <!-- <span class="f20 ls10 tc ml5 mb2" v-if="!configStore.config.title">配电网实境试验平台</span>
            <span class="f14" v-if="!configStore.config.title">虚拟电厂实境试验与仿真分析验证平台</span>
            <span>{{ configStore.config.title?configStore.config.title:'' }}</span> -->
          </div>
        </div>
        <!-- 右边 -->
        <div class="flex3 hh100 flex-sc">
          <!-- 平台 -->
          <!-- <div class="flex2 hh100 flex-sc ptb20 pl50" v-if="isNull(configStore.distributId) || configStore.distributId=='0'">
            <div class="cursor hh100" @click="toPath('/microgrid')">
              <img class="hh100" v-if="route.path == '/microgrid'" src="@/assets/imgs/but-rr.png">
              <img class="hh100" v-else src="@/assets/imgs/but-r.png">
            </div>
            <div class="cursor hh100" @click="toPath('/systest')">
              <img class="hh100" v-if="route.path == '/systest'"  src="@/assets/imgs/but-rr.png">
              <img class="hh100" v-else src="@/assets/imgs/but-r.png">
            </div>
          </div> -->
          <!-- 单站 -->
          <!-- <div class="flex2 hh100 flex-sc ptb20 pl50" v-else>
            <div class="cursor hh100" @click="toPath('/systest2')">
              <img class="hh100" v-if="route.path == '/systest2'"  src="@/assets/imgs/but-33.png">
              <img class="hh100" v-else src="@/assets/imgs/but-3.png">
            </div>
            <div class="cursor hh100" @click="toPath('/systestlog2')">
              <img class="hh100" v-if="route.path == '/systestlog2'" systest2 src="@/assets/imgs/but-44.png">
              <img class="hh100" v-else src="@/assets/imgs/but-4.png">
            </div>
          </div> -->
          <!-- 登录 -->
          <div class="flex2 flex-ec fontStyle">
            <!-- <div class="flex-sc cursor mb20 mr15" @click="state.isSelect=!state.isSelect; state.loading = false">
              <span class="fontStyle">协议：</span>
              <span class="relative flex-sc cursor">
                <el-popover placement="bottom" width="8%" trigger="click" :visible="state.isSelect">
                <template #reference>
                  <span class="fontStyle flex-sc">
                    {{isNull(configStore.agreement)?'请选择':find(dictStore.agreements, ['value', configStore.agreement], 'name')}} 
                  </span>
                </template>
                <div class="ww100 flex-col white p5" element-loading-background="rgba(0, 0, 0, 0.3)" v-loading="state.loading? true : false"  element-loading-text="切换中...">
                  <span v-for="(v, i) in dictStore.agreements" :key="v.value" class="cursor f14 ww100 flex-bc ptb5" @click="state.agreement = v.value">
                    <div :class="v.value == state.agreement?'i1':'white'">{{v.name}}</div>
                    <div class="w14 h14 rad100" :class="v.value == state.agreement?'bo-i1-1 bgi1':'bo-white-1 bg-white'"></div>
                  </span>
                  <div class="pt10 flex-ec i1 tr">
                    <span class="cursor ca ml15" @click="state.isSelect=!state.isSelect">关闭</span>
                    <span class="cursor i1 ml15" @click="changeAgreement()">切换</span>
                  </div>
                </div>
                </el-popover>
              </span>
              <i-ep-caretBottom class="fontStyle ml4" />
            </div> -->
            <div class="flex-sc cursor ml15" v-if="!isNull(configStore.tourist)&&configStore.tourist.link" @click="toPath(configStore.tourist.link, '', 1); configStore.$patch({ token: '', user: '', tourist: ''})">
              <img class="w20 mr5" src="@/assets/imgs/a-back.png" />
              <span class="f15">返回</span>
            </div>
            <div class="flex-sc cursor ml15" v-if="configStore.config.level.length != 4 && !isNull(configStore.distributId)&&configStore.distributId!='0'" @click="configStore.$patch({ distributId: '0'})">
              <img class="w20 mr5" src="@/assets/imgs/a-back.png" />
              <span class="f15">平台</span>
            </div>
            <div class="flex-sc cursor ml15 mb20" v-if="!isNull(configStore.token) && !isNull(configStore.tourist)" @click="toPath('/admin')">
              <img class="w20 mr5" src="@/assets/imgs/a-back.png" />
              <span class="f15">后台</span>
            </div>
            <el-popover v-else placement="bottom" width="12%" trigger="click" :visible="state.isFalse">
              <template #reference>
                <div class="flex-ec cursor mb15" v-if="isNull(configStore.token)" @click="authRef.onVisable()">
                  <div class="cursor w22 mlr5">
                    <img class="ww100" src="@/assets/imgs/use-img.png">
                  </div>
                  <span class="cursor flex-cc">
                    <span class="mr5 f15 title">登录</span>
                  </span>
                </div>
                <div class="flex-ec cursor mb15" v-else @click="state.isFalse=!state.isFalse">
                  <div class="cursor w22 mlr5">
                    <img class="ww100" src="@/assets/imgs/use-img.png">
                  </div>
                  <span class="cursor flex-cc">
                    <!-- <span class="mr5 f15 title">{{configStore.user.name}}</span> -->
                    <i-ep-caretBottom class="fontStyle" />
                  </span>
                </div>
              </template>
              <div class="ww100 lh26 i15">
                <div class="mb5">名称：{{configStore.user.name?decrypt(configStore.user.name):'暂无'}}</div>
                <!-- <div>角色：{{find(configStore.roleList, ['id', configStore.user.function_role], 'role_name')}}</div> -->
                <div class="mb5">电话：{{configStore.user.phone?encryptPhone(decrypt(configStore.user.phone)) : '暂无'}}</div>
                <div class="mb5 i1 tr">
                  <el-button type="info" plain size="small" @click="state.isFalse=!state.isFalse">关闭</el-button>
                  <el-button type="primary" plain size="small" @click="toPath('/admin')">后台</el-button>
                  <el-button type="danger" plain size="small" @click="loginOut()">退出</el-button>
                </div>
              </div>
            </el-popover>
          </div>
        </div>
      </div>
      <Auth title="登录" ref="authRef" />
    </div>
  </div>
</template>


<script lang="ts" setup>
  import api from '@/api'
  import scheduled from "@/utils/scheduled";
  const { createScheduled } = scheduled();
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  const dictStore = proxy.dictStore()
  const state = reactive({
	  ...publicStore.$state,
		time: proxy.parseTime(new Date()),
    timeNum: 0,
    isSelect: false,
    agreement: '',
  })
  const route = useRoute()
	const setTime = () => state.time = state.time + 1
  let authRef = $ref()
	
  onMounted(async() => {
    if(configStore.config.level && configStore.config.level.length == 4) configStore.distributId = configStore.config.level[3]
		getAllServerStatus()
    updatePort()
    createScheduled('clock', 1000, () => { 
      // state.timeNum++
      setTime()
    })
	})

  const loginOut = () => {
    let userid = !proxy.isNull(configStore.user)?configStore.user.id:''
    let username = !proxy.isNull(configStore.user)?configStore.user.name:''
    proxy.log([{level: 'info', type: '2', name: '退出', msg: `退出成功`, res: '1', userid: userid, username: username, stationnum: configStore.distributId}])    
    let distributId =  configStore.config&&configStore.config.level&&configStore.config.level.length == 4 && !proxy.isNull(configStore.distributId)&&configStore.distributId!='0'? configStore.distributId : ''
    configStore.$patch({token: '', user: '', distributId: distributId, routes: []})
    proxy.toPath(configStore.loginRoute? configStore.loginRoute : '/home')
    state.isFalse = false
  }

  watch(() => configStore.user, async(val) => {
    await nextTick()
    console.log("configStore.user---改变", val)
    if(proxy.isNull(configStore.user)) state.isFalse = false
  }, {immediate: false, deep: true})

  watch(() => configStore.distributId, async(val) => {
    await nextTick()
    console.log("distributId---改变", val)
    if(route.path == '/home' && proxy.isNull(configStore.distributId)) {
      window.location.reload()
    }else{
      proxy.toPath('/home')
    }
  }, {immediate: false, deep: true})

  watch(() => configStore.agreement, async(val, old) => {
    await nextTick()
    if(proxy.isNull(val)) return
    if(proxy.isNull(old)) return
    if(val == old) return
    state.agreement = val
    // console.log("configStore.agreement---改变", val)
    changeAgreement(true)
  }, {immediate: false, deep: true})

  // 获取所有服务状态
  const getAllServerStatus = async() => {
    let agreement = ''
    let query = {}
    let params = {query: query, ip: proxy.getHttp('ip'), port: "8808", url: "/api/1.0/watchdog/getAllServerStatus"}
    let res = await publicStore.http({httpApi: params})
    if(!proxy.isNull(res) && !proxy.isNull(res.statusList)){
      // 涉及服务列表
      let list1 = res.statusList.filter(a=>a.cfg.exeName == 'cyg-om-mqttclient' || a.cfg.exeName == 'scada_104')
      state.srvNames = [...list1]
      // 启动服务列表
      let list2 = list1.filter(a=>a.status == 2)
      console.log("list2", list2)
      if(list2){
        if(list2.length==1) {
          let exeName = list2[0]['cfg']['exeName']
          agreement = exeName=='scada_104'?'104':exeName=='cyg-om-mqttclient'?'mqtt':''
        }
        if(list2.length==2 && configStore.agreement) agreement = configStore.agreement
      }
    }
    console.log("agreement---", agreement)
    if(agreement) {
      state.agreement = agreement
      configStore.agreement = agreement
    } else {
      state.agreement = '104'
      changeAgreement()
    }
  }

  // 切换服务状态
  const changeAgreement = async(status) => {
    if(!status &&configStore.agreement == state.agreement) return console.log("无需切换")
    state.loading = true
    let name_104 = "104前置服务"
    let name_mqtt = "mqtt监听转发服务"
    if(!state.srvNames){
      let item_104 = state.srvNames.find(a=>a.cfg.exeName == 'scada_104')
      if(item_104) name_104 = item_104.srvName
      let item_mqtt = state.srvNames.find(a=>a.cfg.exeName == 'cyg-om-mqttclient')
      if(item_mqtt) name_mqtt = item_mqtt.srvName
    }
    let stopName = state.agreement == '104'?name_mqtt:state.agreement == 'mqtt'?name_104:''
    let startName = state.agreement == '104'?name_104:state.agreement == 'mqtt'?name_mqtt:''
    // 停止服务
    console.log("stopName---", stopName)
    console.log("startName---", startName)
    if(stopName){
      console.log("state.srvNames---", state.srvNames)
      let query = {"srvName": stopName}
      let params = {query: query, ip: proxy.getHttp('ip'), port: "8808", url: "/api/1.0/watchdog/shutdownServer"}
      let res = await publicStore.http({httpApi: params})
      console.log("停止服务res---", res)
    }
    // 启动服务
    if(startName){
      let query = {"srvName": startName}
      let params = {query: query, ip: proxy.getHttp('ip'), port: "8808", url: "/api/1.0/watchdog/startupServer"}
      let res = await publicStore.http({httpApi: params})
      console.log("启动服务res---", res)
    }
    // 切换端口
    updatePort()
    // 切换配置
    updateConfig()
    // ElNotification({ title: '提示', message: '切换成功', type: 'success' })
    configStore.agreement = state.agreement
    state.loading = false
    state.isSelect = false
  }

  // 更新遥控端口
  const updatePort = async() => {
    if(!configStore.agreement) return
    if(!configStore.token) return
    if(proxy.isNull(configStore.user)) return
    let query = {model: 't_sensor', args: `type='ZYTJZD_qz' and class=2 and id > 0`}
    let list = await publicStore.http({Api: query})
    if(proxy.isNull(list)) return console.log("无前置类型设备")
    let port= configStore.agreement == '104'? '9527': configStore.agreement == 'mqtt'? '19091': ''
    let forms = []
    list.forEach(v=>{
      if(v.localSvcPort != port){
        let item = { id: v.id, localSvcPort: port }
        forms.push(item)
      }
    })
    if(proxy.isNull(forms)) return console.log("无需更新遥控端口")
    let params = {model: "t_sensor", list: forms}
    api['updApi'](params).then((res:any) => {
      if(res.code == 200){
        console.log("更新遥控端口成功", res)
      }else{
        console.log("更新遥控端口失败1", res)
      }
    }).catch((err) => {
      console.log("更新遥控端口失败2", err)
    })
  }

  // 更新配置信息
  const updateConfig = async() => {
    if(!configStore.agreement) return
    if(!configStore.token) return
    if(proxy.isNull(configStore.user)) return
    let form = {id: '019b971b-9ae6-7ed8-b216-3a5577ba1b01', value: configStore.agreement}
    let params = {model: "t_config", list: [form]}
    api['updApi'](params).then((res:any) => {
      if(res.code == 200){
        console.log("更新协议配置成功", res)
      }else{
        console.log("更新协议配置失败1", res)
      }
    }).catch((err) => {
      console.log("更新协议配置失败2", err)
    })
  }

  // 自动轮播
  // watch(() => state.timeNum, async(val) => {
  //   let time = proxy.isNull(configStore.distributId)||configStore.distributId=='0'? 10*60*1 : 60*50*10
  //   if(state.timeNum < time) return
  //   state.timeNum = 0
  //   configStore.distributId = proxy.isNull(configStore.distributId)||configStore.distributId=='0'? '1' : '0'
  // }, {immediate: false, deep: true})

  // window.addEventListener('mousemove', function(event) {
  //   state.timeNum = 0
  // })
</script>

<style scoped lang="scss">

</style>
