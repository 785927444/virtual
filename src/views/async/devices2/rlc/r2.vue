<template>
    <div class="layout-col">
        <div class="ww100 flex-sc pr15 i15">  
            <span class="mr5 i15">名称：</span>
            <div class="w50x4">
                <el-input v-model="state.airName" placeholder="请输入"></el-input>
            </div>        
        </div>
        <!-- 内容 -->
        <div class="layout-row overlay warp p8 ba1">
            <div class="p8 ww50 cursor" v-for="(v, i) in !isNull(publicStore._public.homeDevices)?
            // state.active=='All'&&state.bay!='All'&&!state.airName?publicStore._public.homeDevices.filter(a =>a.bayNum==state.bay) :
            // state.active!='All'&&state.bay!='All'&&!state.airName?publicStore._public.homeDevices.filter(a =>a.bayNum==state.bay&&a['2022']==state.active) :
            // state.active=='All'&&state.bay!='All'&&state.airName?publicStore._public.homeDevices.filter(a =>a.bayNum==state.bay&&a.name.indexOf(state.airName)!=-1) :
            state.active!='All'&&state.bay=='All'&&!state.airName?publicStore._public.homeDevices.filter(a =>a['2022']==state.active) : 
            state.active=='All'&&state.bay=='All'&&state.airName?publicStore._public.homeDevices.filter(a => a.name.indexOf(state.airName)!=-1) :
            state.active!='All'&&state.bay=='All'&&state.airName?publicStore._public.homeDevices.filter(a =>a['2022']==state.active&&a.name.indexOf(state.airName)!=-1) :
            state.active=='All'&&state.bay=='All'&&!state.airName?publicStore._public.homeDevices : [] : []" :key="i" @click.stop="toPath('/detail', {id: v.id, stationNum: v.stationNum, type: v.type, code: 'offline'})">
                <div class="ww100 flex-col rad6 i15 bs bgi28">
                    <div class="flex-col ww100 p15">
                        <div class="flex1 flex-sc hm40">
                            <div class="w32 h32 mr10"><img class="ww100" src="@/assets/imgs/zz-3.png" /></div>
                            <span class="flex1 fontStyle hm40 flex-sc f15">{{v.name}}</span>
                            <div class="flex-ec">
                                <span v-if="v.offline&&v.offline=='0'" class="i11">· 通信在线</span>
                                <span v-else-if="v.offline&&v.offline=='1'" class="i6">· 通信离线</span>
                                <span class="ca" v-else>· 通信故障</span>
                            </div>
                        </div>
                        <div class="flex-bc flex1">
                            <span class="w100">负载状态</span>
                            <span class="pl10">
                                <span :class="find(state.actives, ['value', v['loadStatus']], 'color')?find(state.actives, ['value', v['loadStatus']], 'color'):'ca'">
                                <span v-if="v.offline&&v.offline=='0'">· {{find(state.actives, ['value', v['loadStatus']], 'name')?find(state.actives, ['value', v['loadStatus']], 'name'):'暂无'}}</span>
                                <span v-else>--</span>
                            </span>
                            </span>
                        </div>
                        <div class="flex-bc flex1 mt12">
                            <span class=" w100">风机状态</span>
                            <span class="pl10">
                                <span :class="find(state.fans, ['value', v['fanStatus']], 'color')?find(state.fans, ['value', v['fanStatus']], 'color'):'ca'">
                                <span v-if="v.offline&&v.offline=='0'">· {{find(state.fans, ['value', v['fanStatus']], 'name')?find(state.actives, ['value', v['fanStatus']], 'name'):'暂无'}}</span>
                                <span v-else>--</span>
                            </span>
                            </span>
                        </div>
                        <div class="flex-bc ww100 mt12">
                          <span class="flex1 flex-sc">R型功率</span>
                          <span class="flex1 flex-sc">A相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.R_A_PHASE_P?(Math.floor((Number(v.R_A_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-sc">B相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.R_B_PHASE_P?(Math.floor((Number(v.R_B_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-sc">C相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.R_C_PHASE_P?(Math.floor((Number(v.R_C_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-if="v.R_A_PHASE_P && v.R_B_PHASE_P && v.R_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{Math.floor((Number(v.R_A_PHASE_P) + Number(v.R_B_PHASE_P) + Number(v.R_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="v.R_A_PHASE_P && v.R_B_PHASE_P && !v.R_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{Math.floor((Number(v.R_A_PHASE_P) + Number(v.R_B_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="v.R_A_PHASE_P && !v.R_B_PHASE_P && v.R_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{Math.floor((Number(v.R_A_PHASE_P) + Number(v.R_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="!v.R_A_PHASE_P && v.R_B_PHASE_P && v.R_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{Math.floor((Number(v.R_B_PHASE_P) + Number(v.R_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else>--</span>
                        </div>
                        <div class="flex-bc ww100 mt12">
                          <span class="flex1 flex-sc">L型功率</span>
                          <span class="flex1 flex-sc">A相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.L_A_PHASE_P?(Math.floor((Number(v.L_A_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-sc">B相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.L_B_PHASE_P?(Math.floor((Number(v.L_B_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-sc">C相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.L_C_PHASE_P?(Math.floor((Number(v.L_C_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-if="v.L_A_PHASE_P && v.L_B_PHASE_P && v.L_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor((Number(v.L_A_PHASE_P) + Number(v.L_B_PHASE_P) + Number(v.L_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="v.L_A_PHASE_P && v.L_B_PHASE_P && !v.L_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor((Number(v.L_A_PHASE_P) + Number(v.L_B_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="v.L_A_PHASE_P && !v.L_B_PHASE_P && v.L_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor((Number(v.L_A_PHASE_P) + Number(v.L_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="!v.L_A_PHASE_P && v.L_B_PHASE_P && v.L_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor((Number(v.L_B_PHASE_P) + Number(v.L_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else>--</span>
                        </div>
                        <div class="flex-bc ww100 mt12">
                          <span class="flex1 flex-sc">C型功率</span>
                          <span class="flex1 flex-sc">A相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.C_A_PHASE_P?(Math.floor((Number(v.C_A_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-sc">B相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.C_B_PHASE_P?(Math.floor((Number(v.C_B_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-sc">C相：
                            <span v-if="v.offline&&v.offline=='0'">{{v.C_C_PHASE_P?(Math.floor((Number(v.C_C_PHASE_P))*100) / 100)+' W' : '--'}}</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-if="v.C_A_PHASE_P && v.C_B_PHASE_P && v.C_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor((Number(v.C_A_PHASE_P) + Number(v.C_B_PHASE_P) + Number(v.C_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="v.C_A_PHASE_P && v.C_B_PHASE_P && !v.C_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor((Number(v.C_A_PHASE_P) + Number(v.C_B_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="v.C_A_PHASE_P && !v.C_B_PHASE_P && v.C_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor((Number(v.C_A_PHASE_P) + Number(v.C_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else-if="!v.C_A_PHASE_P && v.C_B_PHASE_P && v.C_C_PHASE_P">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor((Number(v.C_B_PHASE_P) + Number(v.C_C_PHASE_P))*100) / 100 }} W</span>
                            <span v-else>--</span>
                          </span>
                          <span class="flex1 flex-ec" v-else>--</span>
                        </div>
                        <div class="flex-bc flex1 mt12">
                          <span class=" w100">总有功功率</span>
                          <span class="pl10" v-if="v.Total_active_power">
                            <span v-if="v.offline&&v.offline=='0'">{{ Math.floor(v.Total_active_power * 100) / 100 }} kW</span>
                            <span v-else>--</span>
                          </span>
                          <span v-else>--</span>
                        </div>
                        <div class="flex1 flex-sc mt12">
                            <div class="">额定功率</div>
                            <div class="flex1 tr">{{v.scale?Math.floor((v.scale*100))/100 : 0}} kW</div>
                        </div>
                        <div class="flex1 flex-sc mt12">
                        <div class="">更多操作</div>
                            <div class="flex1 flex-ec">
                                <div class="tr i21 cursor ml15" @click.stop="publicStore._public.init = !publicStore._public.init; ctrlRef.onVisable(v)">控制</div>
                                <div class="tr i21 cursor ml15">详情</div>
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
<script setup lang="ts">
    const { proxy }: any = getCurrentInstance();
    const publicStore = proxy.publicStore();
    const state = reactive({
        ...publicStore.$state,
        active:"All",
        bay:"All",
        actives:[
        {name:"全部", value:"All", color: ''},
        {name:"关闭", value:"0", color: 'i6'},
        {name:"开启", value:"1", color: 'i11'},
        ],
        fans:[
        {name:"全部", value:"All", color: ''},
        {name:"关闭", value:"0", color: 'i6'},
        {name:"开启", value:"1", color: 'i11'},
        ],
        types: [
        {name:"插座式", value:"1010"},
        {name:"单相导轨式", value:"1011"},
        {name:"接线盒式", value:"1012"}, 
        {name:"三相导轨式", value:"1013"}, 
        ],
        airName:"",
    })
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

<style lang="scss">
.ww{width: 33.33%;}
.air-itembox{background: linear-gradient(180deg,rgba(20, 100, 197, 0) 0%,rgba(20, 100, 197, 0.5)100%);border:1px solid rgba(96, 231, 255, 0.6);box-sizing:border-box;}
.btn-bg1{background: linear-gradient(90deg,rgba(65, 165, 176, 1) 0%,rgba(49, 199, 209, 0) 100%);border-radius: 4px;}
.btn-bg2{background: linear-gradient(90deg,rgba(44, 115, 222, 1) 0%,rgba(162, 187, 255, 0) 100%);border-radius: 4px;}
.hm40{min-height: 40px;}
</style>