<template>
  <div class="layout-col overlay warp ba1">
	  <div class="ww100 hh100 hidden" v-for="(v, i) in !isNull(publicStore._public.homeDevices)?
		  state.active!='All'&&!state.airName?publicStore._public.homeDevices.filter(a =>a['Operation_State']==state.active) : 
		  state.active=='All'&&state.airName?publicStore._public.homeDevices.filter(a => a.name.indexOf(state.airName)!=-1) :
		  state.active!='All'&&state.airName?publicStore._public.homeDevices.filter(a =>a['Operation_State']==state.active&&a.name.indexOf(state.airName)!=-1) :
		  state.active=='All'&&!state.airName?publicStore._public.homeDevices : [] : []" :key="i">
			<div class="ww100 hh100 flex-col i15">
				<!-- 标题 -->
				<aa-title title="基础数据">
					<template #right-content>
            <span class="flex-ec">
              <span class="plr10 ptb5 ml15 cursor" :class="state.device == vv.value?'bgi2 white':'bs4'" @click.stop="state.device = vv.value" v-for="(vv, ii) in state.devices" :key="ii">{{ vv.name }}</span>
            </span>
					</template>
				</aa-title>
				<!-- 监测值 -->
				<div class="ww100 flex1 ba1 p15 ralative flex-col">
					<!-- 总进线电表 -->
					<div class="ww100 hh100 flex-ss warp ralative" v-if="state.device == '1'">
						<!-- 电压 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_A_Voltage?Math.floor((v.T_A_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_B_Voltage?Math.floor((v.T_B_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_C_Voltage?Math.floor((v.T_C_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 电流 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_A_Electricity?Math.floor((v.T_A_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_B_Electricity?Math.floor((v.T_B_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_C_Electricity?Math.floor((v.T_C_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 频率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_A_Pressure?Math.floor((v.T_A_Pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_B_Pressure?Math.floor((v.T_B_Pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_C_Pressure?Math.floor((v.T_C_Pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 功率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_A_Power?Math.floor((v.T_A_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_B_Power?Math.floor((v.T_B_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_C_Power?Math.floor((v.T_C_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 总 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>总功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.T_Power?Math.floor((v.T_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>总电能（kWh）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.B_Electricity?Math.floor((v.B_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<!-- <div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">{{v.C_Electricity?Math.floor((v.C_Electricity*10))/10 : '--'}}</span>
							</div> -->
						</div>
          </div>
					<!-- 制冷机组电表 -->
					<div class="ww100 hh100 flex-ss warp ralative" v-if="state.device == '2'">
						<!-- 电压 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_A_Voltage?Math.floor((v.zljz_A_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_B_Voltage?Math.floor((v.zljz_B_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_C_Voltage?Math.floor((v.zljz_C_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 电流 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_A_Electricity?Math.floor((v.zljz_A_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_B_Electricity?Math.floor((v.zljz_B_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_C_Electricity?Math.floor((v.zljz_C_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 频率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_A_pressure?Math.floor((v.zljz_A_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_B_pressure?Math.floor((v.zljz_B_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_C_pressure?Math.floor((v.zljz_C_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 功率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_A_Power?Math.floor((v.zljz_A_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_B_Power?Math.floor((v.zljz_B_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_C_Power?Math.floor((v.zljz_C_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 总 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>总功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_Power?Math.floor((v.zljz_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>总电能（kWh）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.zljz_electric?Math.floor((v.zljz_electric*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<!-- <div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">{{v.C_Electricity?Math.floor((v.C_Electricity*10))/10 : '--'}}</span>
							</div> -->
						</div>
          </div>
					<!-- 制暖机组电表 -->
					<div class="ww100 hh100 flex-ss warp ralative" v-if="state.device == '3'">
						<!-- 电压 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_A_Voltage?Math.floor((v.gnxt_A_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_B_Voltage?Math.floor((v.gnxt_B_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_C_Voltage?Math.floor((v.gnxt_C_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 电流 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_A_Electricity?Math.floor((v.gnxt_A_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_B_Electricity?Math.floor((v.gnxt_B_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_C_Electricity?Math.floor((v.gnxt_C_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 频率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_A_pressure?Math.floor((v.gnxt_A_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_B_pressure?Math.floor((v.gnxt_B_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_C_pressure?Math.floor((v.gnxt_C_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 功率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_A_Power?Math.floor((v.gnxt_A_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_B_Power?Math.floor((v.gnxt_B_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_C_Power?Math.floor((v.gnxt_C_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 总 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>总功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_Power?Math.floor((v.gnxt_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>总电能（kWh）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.gnxt_electric?Math.floor((v.gnxt_electric*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<!-- <div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">{{v.C_Electricity?Math.floor((v.C_Electricity*10))/10 : '--'}}</span>
							</div> -->
						</div>
          </div>
					<!-- 冷冻泵电表 -->
					<div class="ww100 hh100 flex-ss warp ralative" v-if="state.device == '4'">
						<!-- 电压 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_A_Voltage?Math.floor((v.ldsxt_A_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_B_Voltage?Math.floor((v.ldsxt_B_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_C_Voltage?Math.floor((v.ldsxt_C_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 电流 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_A_Electricity?Math.floor((v.ldsxt_A_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_B_Electricity?Math.floor((v.ldsxt_B_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_C_Electricity?Math.floor((v.ldsxt_C_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 频率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_A_pressure?Math.floor((v.ldsxt_A_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_B_pressure?Math.floor((v.ldsxt_B_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_C_pressure?Math.floor((v.ldsxt_C_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 功率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_A_Power?Math.floor((v.ldsxt_A_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_B_Power?Math.floor((v.ldsxt_B_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_C_Power?Math.floor((v.ldsxt_C_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 总 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>总功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_Power?Math.floor((v.ldsxt_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>总电能（kWh）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.ldsxt_electric?Math.floor((v.ldsxt_electric*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<!-- <div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">{{v.C_Electricity?Math.floor((v.C_Electricity*10))/10 : '--'}}</span>
							</div> -->
						</div>
          </div>
					<!-- 冷却泵电表 -->
					<div class="ww100 hh100 flex-ss warp ralative" v-if="state.device == '5'">
						<!-- 电压 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_A_Voltage?Math.floor((v.lqsxt_A_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_B_Voltage?Math.floor((v.lqsxt_B_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电压（V）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_C_Voltage?Math.floor((v.lqsxt_C_Voltage*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
								</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 电流 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_A_Electricity?Math.floor((v.lqsxt_A_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_B_Electricity?Math.floor((v.lqsxt_B_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相电流（A）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_C_Electricity?Math.floor((v.lqsxt_C_Electricity*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 频率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_A_pressure?Math.floor((v.lqsxt_A_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_B_pressure?Math.floor((v.lqsxt_B_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相频率（Hz）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_C_pressure?Math.floor((v.lqsxt_C_pressure*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 功率 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>A相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_A_Power?Math.floor((v.lqsxt_A_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>B相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_B_Power?Math.floor((v.lqsxt_B_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_C_Power?Math.floor((v.lqsxt_C_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
						</div>
						<!-- 线 -->
						<div class="h80 ww5 flex-cc hidden">
							<img class="hh100 w2" src="@/assets/imgs/line.png" />
						</div>
						<!-- 总 -->
						<div class="hh100 ww15 flex-col-sc">
							<div class="ww100 flex-bc mb10">
								<span>总功率（kW）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_Power?Math.floor((v.lqsxt_Power*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<div class="ww100 flex-bc mb10">
								<span>总电能（kWh）</span>
								<span class="white">
									<span v-if="v.offline&&v.offline=='0'">{{v.lqsxt_electric?Math.floor((v.lqsxt_electric*100))/100 : '--'}}</span>
									<span v-else>--</span>
								</span>
							</div>
							<!-- <div class="ww100 flex-bc">
								<span>C相功率（kW）</span>
								<span class="white">{{v.C_Electricity?Math.floor((v.C_Electricity*10))/10 : '--'}}</span>
							</div> -->
						</div>
          </div>
				</div>
			</div>
		</div>
  </div>
</template>

<script lang="ts" setup>
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
	const dictStore = proxy.dictStore()
  const state = reactive({
    ...publicStore.$state,
    active:"All",
    device: '1',
    devices: [
      {value: '1', name: '总进线电表', colors: dictStore.colorLists[0], dw: 'kW', data: ''},
      {value: '2', name: '制冷机组电表', colors: dictStore.colorLists[1], dw: 'kW', data: ''},
      {value: '3', name: '制暖机组电表', colors: dictStore.colorLists[2], dw: 'kW', data: ''},
			{value: '4', name: '冷冻泵电表', colors: dictStore.colorLists[3], dw: 'kW', data: ''},
      {value: '5', name: '冷却泵电表', colors: dictStore.colorLists[4], dw: 'kW', data: ''},
    ],
  })

</script>

<style scoped lang="scss">

</style>
