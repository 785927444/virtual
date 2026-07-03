<template>
  <div class="layout-col">
    <div class="ww100 flex-sc pr15 i15">  
      <span class="mr5 i15">名称：</span>
      <div class="w50x4">
        <el-input v-model="state.airName" placeholder="请输入"></el-input>
      </div>
      <!-- <el-button class="rad4 ptb5 plr8 flex-cc cursor bgi1 i15 ml10" @click.stop="handleClick('controls')">批量控制</el-button> -->
    </div>
    <!-- 内容 -->
    <div class="layout-row overlay warp p8 ba1">
      <div class="p8 ww cursor" v-for="(v, i) in !isNull(publicStore._public.sensorNodes)?
      state.active!='All'&&!state.airName?publicStore._public.sensorNodes.filter(a =>a['Operation_State']==state.active) : 
      state.active=='All'&&state.airName?publicStore._public.sensorNodes.filter(a => a.name.indexOf(state.airName)!=-1) :
      state.active!='All'&&state.airName?publicStore._public.sensorNodes.filter(a =>a['Operation_State']==state.active&&a.name.indexOf(state.airName)!=-1) :
      state.active=='All'&&!state.airName?publicStore._public.sensorNodes : [] : []" :key="i">
        <div class="ww100 flex-col rad6 i15 bs bgi28">
          <div class="flex-col ww100">
            <div class="flex1 flex-sc plr20 pt20">
              <div class="w36 h36"><img class="ww100" src="@/assets/imgs/zz-5.png" /></div>
              <div class="f15 ml10 fontStyle">{{v.name}}</div>
            </div>
            <div class="flex-ss hidden ww100">
              <div class="flex-ss hidden flex1 pr20 pb20 cursor" v-for="(vv, ii) in !isNull(v.children)?v.children.length>2?v.children.slice(0, 2):v.children.length==2?v.children:v.children.length==1?[...v.children,...[]]:[{},{}]:[{},{}]" :key="ii"
                @click.stop="toPath('/detail', {id: vv.id, stationNum: vv.stationNum, type: vv.type, code: 'Input_Power'})">
                <div v-if="ii!=0" class="h100x2 flex-cc hidden pr20">
                  <img class="hh100 w2" src="@/assets/imgs/line.png" />
                </div>
                <div v-else class="h100x2 w2 flex-cc hidden pr15"></div>
                <div class="flex-col ww100">
                  <div class="flex1 flex-cc mt20">
                    <img class="w20 h20" src="@/assets/imgs/zz-6.png" />
                    <div class="flex1 f15 ml10 fontStyle">{{vv.name}}</div>
                    <div class="flex-ec">
                        <span v-if="vv.offline&&vv.offline=='0'" class="i11">· 通信在线</span>
                        <span v-else-if="vv.offline&&vv.offline=='1'"  class="i6">· 通信离线</span>
                        <span class="ca" v-else>· 通信故障</span>
                    </div>
                  </div>
                  <div class="flex1 flex-sc mt12">
                    <div class="">连接状态</div>
                    <div class="flex1 tr" :class="find(state.actives, ['value', vv.Operation_State], 'color')?find(state.actives, ['value', vv.Operation_State], 'color'):''">
                      <span v-if="vv.offline&&vv.offline=='0'">{{find(state.actives, ['value', vv.Operation_State], 'name')}}</span>
                      <span v-else>--</span>
                    </div>
                  </div>
                  <div class="flex1 flex-sc mt12">
                    <div class="">设备状态</div>
                    <div class="flex1 tr" :class="find(state.active1s, ['value', vv.status], 'color')?find(state.active1s, ['value', vv.status], 'color'):''">
                      <span v-if="vv.offline&&vv.offline=='0'">{{find(state.active1s, ['value', vv.status], 'name')}}</span>
                      <span v-else>--</span>
                    </div>
                  </div>
                  <div class="flex1 flex-sc mt12">
                    <div class="">充电功率（kW）</div>
                    <div class="flex1 tr">
                      <span v-if="vv.offline&&vv.offline=='0'">{{vv.Input_Power?Math.floor((vv.Input_Power*100))/100 : 0}}</span>
                      <span v-else>--</span>
                    </div>
                  </div>
                  <!-- <div class="flex1 flex-sc mt12">
                    <div class="">电表功率（kW）</div>
                    <div class="flex1 tr">{{vv.DB_Power?Math.floor((vv.DB_Power*100))/100 : 0}}</div>
                  </div> -->
                  <div class="flex1 flex-sc mt12">
                    <div class="">额定功率（kW）</div>
                    <div class="flex1 tr">{{vv.scale?Math.floor((vv.scale*100))/100 : 0}}</div>
                  </div>
                  <!-- <div class="flex1 flex-sc mt12">
                    <div class="">相对误差（kW）</div>
                    <div class="flex1 tr">{{vv.Input_Power&&vv.DB_Power?Math.trunc((Number(vv.Input_Power) - Number(vv.DB_Power)) * 100) / 100 : '-'}}</div>
                  </div> -->
                  <div class="flex1 flex-sc mt12">
                    <div class="">充电电量（kWh）</div>
                    <div class="flex1 tr">
                      <span v-if="vv.offline&&vv.offline=='0'">{{vv.Total_Input?Math.floor((vv.Total_Input*100))/100 : 0}}</span>
                      <span v-else>--</span>
                    </div>
                  </div>
                  <div class="flex1 flex-sc mt12">
                    <div class="">更多操作</div>
                    <div class="flex1 flex-ec">
                      <div class="tr i21 cursor ml15" @click.stop="publicStore._public.init = !publicStore._public.init; ctrlRef.onVisable(vv)">控制</div>
                      <div class="tr i21 cursor ml15" @click.stop="logRef.onVisable(v)">记录</div>
                      <div class="tr i21 cursor ml15">详情</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
		<!-- 底部 -->
		<aa-foot></aa-foot>
    <Ctrl :state="state" ref="ctrlRef" />
    <Ctrls :state="state" ref="ctrlsRef" />
    <CtrlLog :state="state" ref="logRef" />
  </div>
</template>

<script lang="ts" setup>
  const { proxy }: any = getCurrentInstance();
  const publicStore = proxy.publicStore();
  const configStore = proxy.configStore();
  const state = reactive({
    ...publicStore.$state,
    active:"All",
    actives:[
      {name:"全部", value:"All", color: ''},
      {name:"连接", value:"1", color: 'i11'},
      {name:"未连接", value:"2", color: 'ca'},
    ],
    active1:"All",
    active1s:[
      {name:"全部", value:"All", color: ''},
      {name:"空闲", value:"0", color: 'ca'},
      {name:"正准备开始充电", value:"1", color: 'i6'},
      {name:"充电进行中", value:"2", color: 'i11'},
      {name:"充电结束", value:"3", color: 'i6'},
      {name:"启动失败", value:"4", color: 'i8'},
      {name:"放电进行中", value:"5", color: 'i11'},
    ]
  });
  let ctrlRef = $ref()
  let ctrlsRef = $ref()
  let logRef = $ref()

  const handleClick = async(remark) => {
    if(remark == 'controls'){
      let val = {stationNum: publicStore.active.parent_id==0?publicStore.active.id:publicStore.active.parent_id}
      ctrlsRef.onVisable(val)
    }
  }
</script>

<style scoped lang="scss">
.ww{width: 33.33%;}
.btn-bg1{background: linear-gradient(90deg,rgba(65, 165, 176, 1) 0%,rgba(49, 199, 209, 0) 100%);border-radius: 4px;}
.btn-bg2{background: linear-gradient(90deg,rgba(44, 115, 222, 1) 0%,rgba(162, 187, 255, 0) 100%);border-radius: 4px;}
</style>
