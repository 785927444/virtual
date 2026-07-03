<template>
	<div class="layout-col ba1">
		<div class="ww100 hh100 hidden" v-for="(v, i) in !isNull(publicStore._public.homeDevices)?
			state.active!='All'&&!state.airName?publicStore._public.homeDevices.filter(a =>a['Operation_State']==state.active) : 
			state.active=='All'&&state.airName?publicStore._public.homeDevices.filter(a => a.name.indexOf(state.airName)!=-1) :
			state.active!='All'&&state.airName?publicStore._public.homeDevices.filter(a =>a['Operation_State']==state.active&&a.name.indexOf(state.airName)!=-1) :
			state.active=='All'&&!state.airName?publicStore._public.homeDevices : [] : []" :key="i">
			<div class="ww100 hh100 flex-col i15">
				<!-- 标题 -->
				<aa-title :title="v.name">
					<template #right-content>
						<div class="flex-sc mr15">
							<span v-if="v.offline&&v.offline=='0'" class="i11">· 通信在线</span>
							<span v-else-if="v.offline&&v.offline=='1'" class="i6">· 通信离线</span>
							<span class="ca" v-else>· 通信故障</span>
						</div>
						<div class="flex-ec i21 cursor" @click.stop="toPath('/detail', {id: v.id, stationNum: v.stationNum, type: v.type, code: 'T_Power'})">
							<span>查看更多</span>
							<i-ep-arrowRight />
						</div>
					</template>
				</aa-title>
				<!-- 监测值 -->
				<div class="ww100 hh100 flex-col ba1 p15 ralative overlay">
					<div class="ww100 flex-sc warp plr30"  v-if="!isNull(v.cfgs)">
						<div class="flex1 flex-cc" v-for="(vv, ii) in !isNull(v.cfgs)?v.cfgs.filter(a=>a.code=='status2'):[]" :key="ii">
							<!-- <div class="w65 i7">
								<i-ep-helpFilled class="f18" />
							</div> -->
							<span class="ww i15 mr15">{{vv.name}}:</span>
							<span class="white  tc " v-if="!isNull(vv.attr)" :class="v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'color'):'i31'">
                <span v-if="v.offline&&v.offline=='0'">{{find(vv.attr, ['value', v[vv.code]], 'name')}}</span>
                <span v-else>--</span>
							</span>
							<span class="flex1 i31" v-else>
								{{v[vv.code]?((Math.round(v[vv.code]*100)/100) + ' ' + (vv.dw?vv.dw:'')) : '--'}}
							</span> 
						</div>
						<div class="h50 mlr15 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<div class="flex1 flex-cc">
								<span class="ww i15 mr15">额定功率:</span>
								<span class="white line1">{{v.scale?Math.round(v.scale*1000)/1000:'0'}} kW</span>
						</div>
					</div>
					<!-- 环境 -->
					<div class="ww100 flex-cc mt20">
						<div class="flex1 flex-sc">
							<div class="flex-col-cc w80 i7">
								<i-ep-homeFilled class="f18" />
								<span class="mt10">模拟房间</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>温度(℃)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.room_Temperature?Math.floor((v.room_Temperature*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>湿度(%)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.room_Humility?Math.floor((v.room_Humility*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<div class="h50 mlr15 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<div class="flex1 flex-ec">
							<div class="flex-col-cc w80 i7">
								<i-ep-grid class="f18" />
								<span class="mt10">集装箱</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>温度(℃)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.out_Temperature?Math.floor((v.out_Temperature*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>湿度(%)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.out_Humility?Math.floor((v.out_Humility*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
					</div>
					<!-- 冷冻泵\冷却泵 -->
					<div class="ww100 flex-cc mt20">
						<div class="flex1 flex-sc">
							<div class="flex-col-cc w80 i7">
								<i-ep-notebook class="f18" />
								<span class="mt10">冷冻泵</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>频率(Hz)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldb_frequency?Math.floor((v.ldb_frequency*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>状态</span>
								<div class="flex1 mt10 f12 white flex-cc"  v-if="!isNull(v.cfgs)">
									<div class="flex-cc tl" v-for="(vv, ii) in !isNull(v.cfgs)?v.cfgs.filter(a=>a.code=='ldd1_status'||a.code=='ldd2_status'):[]" :key="ii">
										<span class="ptb2 plr4" v-if="!isNull(vv.attr)" :class="v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'color'):'i31'">
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'name'):'--'}}</span>
											<span v-else>--</span>
										</span>
										<span class="flex1 white" v-else>
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?((Math.round(v[vv.code]*100)/100) + ' ' + (vv.dw?vv.dw:'')) : '--'}}</span>
											<span v-else>--</span>
										</span> 
									</div>
								</div>
							</div>
						</div>
						<div class="h50 mlr15 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<div class="flex1 flex-ec">
							<div class="flex-col-cc w80 i7">
								<i-ep-collection class="f18" />
								<span class="mt10">冷却泵</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>频率(Hz)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqb_frequency?Math.floor((v.lqb_frequency*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>状态</span>
								<div class="flex1 mt10 f12 white flex-cc"  v-if="!isNull(v.cfgs)">
									<div class="flex-cc tl" v-for="(vv, ii) in !isNull(v.cfgs)?v.cfgs.filter(a=>a.code=='lqd1_status'||a.code=='lqd2_status'):[]" :key="ii">
										<span class="ptb2 plr4 " v-if="!isNull(vv.attr)" :class="v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'color'):'i31'">
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'name'):'--'}}</span>
											<span v-else>--</span>
										</span>
										<span class="flex1 white" v-else>
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?((Math.round(v[vv.code]*100)/100) + ' ' + (vv.dw?vv.dw:'')) : '--'}}</span>
											<span v-else>--</span>
										</span> 
									</div>
								</div>
							</div>
						</div>
					</div>
					<!-- 冷却风机\房间风机 -->
					<div class="ww100 flex-cc mt20">
						<div class="flex1 flex-sc">
							<div class="flex-col-cc w80 i7">
								<i-ep-dataBoard class="f18" />
								<span class="mt10">冷却风机</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>频率(Hz)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqfh_frequency?Math.floor((v.lqfh_frequency*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>状态</span>
								<div class="flex1 mt10 f12 white flex-cc"  v-if="!isNull(v.cfgs)">
									<div class="flex-cc tl" v-for="(vv, ii) in !isNull(v.cfgs)?v.cfgs.filter(a=>a.code=='lnfj_status'):[]" :key="ii">
										<span class="ptb2 plr4 " v-if="!isNull(vv.attr)" :class="v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'color'):'i31'">
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'name'):'--'}}</span>
											<span v-else>--</span>
										</span>
										<span class="flex1 white" v-else>
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?((Math.round(v[vv.code]*100)/100) + ' ' + (vv.dw?vv.dw:'')) : '--'}}</span>
											<span v-else>--</span>
										</span> 
									</div>
								</div>							
							</div>
						</div>
						<div class="h50 mlr15 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<div class="flex1 flex-ec">
							<div class="flex-col-cc w80 i7">
								<i-ep-dataAnalysis class="f18" />
								<span class="mt10">房间风机</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>频率(Hz)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.fjfj_frequency?Math.floor((v.fjfj_frequency*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>状态</span>
								<div class="flex1 mt10 f12 white flex-cc"  v-if="!isNull(v.cfgs)">
									<div class="flex-cc tl" v-for="(vv, ii) in !isNull(v.cfgs)?v.cfgs.filter(a=>a.code=='room_fj_status'):[]" :key="ii">
										<span class="ptb2 plr4" v-if="!isNull(vv.attr)" :class="v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'color'):'i31'">
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'name'):'--'}}</span>
											<span v-else>--</span>
										</span>
										<span class="flex1 white" v-else>
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?((Math.round(v[vv.code]*100)/100) + ' ' + (vv.dw?vv.dw:'')) : '--'}}</span>
											<span v-else>--</span>
										</span> 
									</div>
								</div>							
							</div>
						</div>
					</div>
					<!-- 热水泵\压缩机 -->
					<div class="ww100 flex-cc mt20">
						<div class="flex1 flex-sc">
							<div class="flex-col-cc w80 i7">
								<i-ep-camera class="f18" />
								<span class="mt10">热水泵</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>频率(Hz)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.rsb_frequency?Math.floor((v.rsb_frequency*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>状态</span>
								<div class="flex1 mt10 f12 white flex-cc"  v-if="!isNull(v.cfgs)">
									<div class="flex-cc tl" v-for="(vv, ii) in !isNull(v.cfgs)?v.cfgs.filter(a=>a.code=='rsd_status'):[]" :key="ii">
										<span class="ptb2 plr4 " v-if="!isNull(vv.attr)" :class="v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'color'):'i31'">
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'name'):'--'}}</span>
											<span v-else>--</span>
										</span>
										<span class="flex1 white" v-else>
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?((Math.round(v[vv.code]*100)/100) + ' ' + (vv.dw?vv.dw:'')) : '--'}}</span>
											<span v-else>--</span>
										</span> 
									</div>
								</div>
							</div>
						</div>
						<div class="h50 mlr15 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<div class="flex1 flex-ec">
							<div class="flex-col-cc w80 i7">
								<i-ep-film class="f18" />
								<span class="mt10">压缩机</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>频率(Hz)</span>
								<span class="mt10 f20 white">--</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>状态</span>
								<div class="flex1 mt10 f12 white flex-cc"  v-if="!isNull(v.cfgs)">
									<div class="flex-cc tl" v-for="(vv, ii) in !isNull(v.cfgs)?v.cfgs.filter(a=>a.code=='ysj_status'):[]" :key="ii">
										<span class="ptb2 plr4 " v-if="!isNull(vv.attr)" :class="v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'color'):'i31'">
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?find(vv.attr, ['value', v[vv.code]], 'name'):'--'}}</span>
											<span v-else>--</span>
										</span>
										<span class="flex1 white" v-else>
											<span v-if="v.offline&&v.offline=='0'">{{v[vv.code]?((Math.round(v[vv.code]*100)/100) + ' ' + (vv.dw?vv.dw:'')) : '--'}}</span>
											<span v-else>--</span>
										</span>  
									</div>
								</div>
							</div>
						</div>
					</div>
					<!-- 蒸发器\冷凝器 -->
					<div class="ww100 flex-cc mt20">
						<div class="flex1 flex-sc">
							<div class="flex-col-cc w80 i7">
								<i-ep-box class="f18" />
								<span class="mt10">蒸发器</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>出口压力(KPa)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zfq_out_pressure?Math.floor((v.zfq_out_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>进口压力(KPa)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zfq_int_pressure?Math.floor((v.zfq_int_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<div class="h50 mlr15 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<div class="flex1 flex-ec">
							<div class="flex-col-cc w80 i7">
								<i-ep-present class="f18" />
								<span class="mt10">冷凝器</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>出口压力(KPa)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lnq_out_pressure?Math.floor((v.lnq_out_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="flex-col-cc flex1">
								<span>进口压力(KPa)</span>
								<span class="mt10 f20 white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zfq_int_pressure?Math.floor((v.zfq_int_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
					</div>
					<!-- <div class="flex-cc fontStyle f16">
						<div class="bs4 w100 h40 lh40 tc mlr10" @click.stop="ctrlRef.onVisable(v)" v-if="!isNull(configStore.user)">控制</div>
						<div class="bs4 w100 h40 lh40 tc mlr10" @click.stop="logRef.onVisable(v)">记录</div>
						<div class="bs4 w100 h40 lh40 tc mlr10" @click.stop="toPath('/detail', {id: v.id, stationNum: v.stationNum, type: v.type, code: ''})">详情</div>
					</div> -->
				</div>
			</div>
		</div>
	</div>
</template>

<script lang="ts" setup>
  const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
  const publicStore = proxy.publicStore()
  const state = reactive({
    ...publicStore.$state,
    active:"All",
    status2:[
      {name:"全部", value:"All", color: ''},
      {name:"停止", value:"0", color: 'i6'},
      {name:"运行", value:"1", color: 'i11'},
      {name:"异常", value:"2", color: 'i8'}
    ]
  })
</script>

<style scoped lang="scss">

</style>
