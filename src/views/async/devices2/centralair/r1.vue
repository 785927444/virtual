<template>
	<div class="layout-col">
		<div class="layout-row ba1 p20 i15" v-for="(v, i) in !isNull(publicStore._public.homeDevices)?publicStore._public.homeDevices : []" :key="i">
			<div class="flex1 hh100 flex-col hidden">
				<div class="ww100 hh100 hidden">
					<div class="ww100 flex-bc mb15">
						<span class="fontStyle f15">控制面板</span>
					</div>
					<div class="ww100 flex-bc mb15">
						<div class="flex-sc i21 cursor" @click.stop="ctrlRef.onVisable(v)">
							<span>控制参数</span>
							<i-ep-arrowRight />
						</div>
						<div class="flex-ec i21 cursor" @click.stop="logRef.onVisable(v)">
							<span>控制记录</span>
							<i-ep-arrowRight />
						</div>
					</div>
					<!-- <div class="ww100 flex-bc mb10">
						<span class="fw">模式</span>
						<div class="flex-sc ml20">
							<span class="plr12 ptb6 cursor" style="border-radius: 5px 0 0 5px;" :class="v.szd_status=='0'?'bgi22':'bgi18'" @click.stop="onControl(v, 'szd_status')">手动</span>
							<span class="plr12 ptb6 cursor ba1" style="border-radius: '--' 5px 5px 0;" :class="v.szd_status=='1'?'bgi22':'bgi18'" @click.stop="onControl(v, 'szd_status')">自动</span>
						</div>
					</div> -->
					<div class="ww100 hh100 flex-col overlay pb10">
						<div class="ww100 flex-sc mb10" v-for="(vv, ii) in v.control" :key="ii">
							<div class="flex1 hh100 p1 rad2">
								<div class="flex-col pr10" @click.stop="state.lss_key = state.lss_key==vv.key?'':vv.key">
									<div class="ww100 flex-cc">
										<span>{{ vv.name }}</span>
										<!-- <span v-if="!isNull(vv.action)">{{ vv }}</span> -->
										<span class="flex1 white tr" v-if="v[vv.code]">
                      <span v-if="!isNull(vv.action) && (vv.action[0]['action_type']=='kg'||vv.action[0]['action_type']=='mode') && vv.action.find(a=>a.action_code==v[vv.code])">
												<span>
													<span v-if="v.offline&&v.offline=='0'">
														<span>{{ find(vv.action, ['action_code', v[vv.code]], 'action_name') }}</span>
													</span>
													<span v-else>--</span>
												</span>
											</span>
											<span v-else>
												<span v-if="v.offline&&v.offline=='0'">
													<span>
														<span>{{ v[vv.code] }}</span>
														<span v-if="vv.code == 'room_Temperature_set'">℃</span>
														<span v-else>Hz</span>
													</span>
												</span>
												<span v-else>--</span>
											</span>
										</span>
										<span class="flex1 white tr" v-else>--</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<div class="flex6 hh100 flex-col hidden relative plr20">
				<img class="hh100 ww100" src="@/assets/imgs/zz-s.png" />
				<!-- 定位一 -->
				<div class="flex-col-cc absolute-cc ww15" style="top: 58%; left: 18%">
					<div class="ww100 h50 p1 rad2 bgi16 mb15">
						<div class="octagon ptb5 flex-col-cc">
							<span class="f12">冷却泵运行频率</span>
							<span class="mt2 white">
								<span v-if="v.offline&&v.offline=='0'">{{ v.lqb_frequency?Math.floor((v.lqb_frequency*100))/100 : '--' }} Hz</span>
								<span v-else>--</span>
							</span>
						</div>
					</div>
					<div class="ww100 h50 p1 rad2 bgi16 mb15">
						<div class="octagon ptb5 flex-col-cc">
							<span class="f12">冷却水进水温度</span>
							<span class="mt2 white">
								<span v-if="v.offline&&v.offline=='0'">{{ v.lqs_out_Temperature?Math.floor((v.lqs_out_Temperature*100))/100 : '--' }} ℃</span>
								<span v-else>--</span>
							</span>
						</div>
					</div>
					<div class="ww100 h50 p1 rad2 bgi16 mb15">
						<div class="octagon ptb5 flex-col-cc">
							<span class="f12">冷却水出水温度</span>
							<span class="mt2 white">
								<span v-if="v.offline&&v.offline=='0'">{{ v.lqs_int_Temperature?Math.floor((v.lqs_int_Temperature*100))/100 : '--' }} ℃</span>
								<span v-else>--</span>
							</span>
						</div>
					</div>
				</div>
				<!-- 定位二 -->
				<div class="flex-col-cc absolute-cc ww15" style="top: 17%; left: 61.2%">
					<div class="ww100 h45 p1 rad2 bgi16 mb10">
						<div class="octagon ptb5 flex-col-cc">
							<span class="f12">制冷温度</span>
							<span class="mt2 white">
								<span v-if="v.offline&&v.offline=='0'">{{ v.out_Temperature?Math.floor((v.out_Temperature*100))/100 : '--' }} ℃</span>
								<span v-else>--</span>
							</span>
						</div>
					</div>
					<div class="ww100 h45 p1 rad2 bgi16 mb10">
						<div class="octagon p5 flex-col-cc">
							<span class="f12">风管回温度</span>
							<span class="mt2 white">
								<span v-if="v.offline&&v.offline=='0'">{{ v.room_Temperature?Math.floor((v.room_Temperature*100))/100 : '--' }} ℃</span>
								<span v-else>--</span>
							</span>
						</div>
					</div>
				</div>
				<!-- 定位三 -->
				<div class="flex-col-cc absolute-cc ww15" style="top: 28%; left: 29.5%">
					<div class="ww100 h50 p1 rad2 bgi16 mb5">
						<div class="octagon ptb5 flex-col-cc w50x2">
							<span class="f12">冷冻泵运行频率</span>
							<span class="mt2 white">
								<span v-if="v.offline&&v.offline=='0'">{{ v.ldb_frequency?Math.floor((v.ldb_frequency*100))/100 : '--' }} Hz</span>
								<span v-else>--</span>
							</span>
						</div>
					</div>
				</div>
				<!-- 定位4 -->
				<div class="flex-col-cc absolute-cc ww12" style="top: 80%; left: 57.5%">
					<div class="ww100 h50 p1 rad2 bgi16 mb5">
						<div class="octagon ptb5 flex-col-cc">
							<span class="f12">蒸发器出口压力</span>
							<span class="mt2 white">
								<span v-if="v.offline&&v.offline=='0'">{{ v.zfq_out_pressure?Math.floor((v.zfq_out_pressure*100))/100 : '--' }} KPa</span>
								<span v-else>--</span>
							</span>
						</div>
					</div>
				</div>
				<!-- 定位5 -->
				<div class="flex-col-cc absolute-cc ww12" style="top: 80%; left: 86.5%">
					<div class="ww100 h50 p1 rad2 bgi16 mb5">
						<div class="octagon ptb5 flex-col-cc">
							<span class="f12">蒸发器进口压力</span>
							<span class="mt2 white">
								<span v-if="v.offline&&v.offline=='0'">{{ v.zfq_int_pressure?Math.floor((v.zfq_int_pressure*100))/100 : '--' }} KPa</span>
								<span v-else>--</span>
							</span>
						</div>
					</div>
				</div>
				<!-- 弹窗定位 -->
				<div class="lss absolute-cc z1" :style="{top: vv.top, left: vv.left}" v-for="(vv, ii) in state.lss.filter(a=>a.key == state.lss_key)">
					<div class="elementTag">
						<div class="elementContent">
							<div class="elementTitle">{{ vv.name }}</div>
							<!-- 冷冻泵 -->
							<div class="elementDiv" v-if="vv.key == 'ldd'">
								<div class="elementSpan">频率：
									<span v-if="v.offline&&v.offline=='0'">{{ v.ldb_frequency_set?Math.floor((v.ldb_frequency_set*100))/100 : '--' }} Hz</span>
									<span v-else>--</span>
								</div>
								<div class="elementSpan">温差：
									<span v-if="v.offline&&v.offline=='0'">{{ v.lds_Temperaturedif_set?Math.floor((v.lds_Temperaturedif_set*100))/100 : '--' }} ℃</span>
									<span v-else>--</span>
								</div>
							</div>
							<!-- 冷却泵 -->
							<div class="elementDiv" v-if="vv.key == 'lqd'">
								<div class="elementSpan">频率：
									<span v-if="v.offline&&v.offline=='0'">{{ v.lqb_frequency_set?Math.floor((v.lqb_frequency_set*100))/100 : '--' }} Hz</span>
									<span v-else>--</span>
								</div>
								<div class="elementSpan">温差：
									<span v-if="v.offline&&v.offline=='0'">{{ v.lqs_Temperaturedif_set?Math.floor((v.lqs_Temperaturedif_set*100))/100 : '--' }} ℃</span>
									<span v-else>--</span>
								</div>
							</div>
							<!-- 冷却风机 -->
							<div class="elementDiv" v-if="vv.key == 'lqfj'">
								<div class="elementSpan">频率：
									<span v-if="v.offline&&v.offline=='0'">{{ v.lqfj_frequency_set?Math.floor((v.lqfj_frequency_set*100))/100 : '--' }} Hz</span>
									<span v-else>--</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
		<Ctrl :state="state" ref="ctrlRef" />
		<CtrlLog :state="state" ref="logRef" />
	</div>
</template>

<script lang="ts" setup>
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
	const configStore = proxy.configStore()
  const dictStore = proxy.dictStore()
	let ctrlRef = $ref()
	let logRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
		lss: [
			{name: '冷冻泵', key: 'ldd', top: '65%', left: '58%'},
			{name: '冷却泵', key: 'lqd', top: '87%', left: '29%'},
			{name: '冷却风机', key: 'lqfj', top: '32%', left: '20%'},
		]
  })

</script>
 
<style scoped lang="scss">

</style>
