<template>
  <!-- 生成弹窗 -->
  <div class="topclass">
    <el-dialog v-model="state.isFalse" :title="state.title" :width="state.width" :draggable="true" :destroy-on-close="true" :before-close="onClose">
      <!-- 无需配置参数------------------------------------- -->
      <div class="ww100  hidden relative white flex-col" v-if="['comm_1', 'comm_2', 'dircl_1'].includes(publicStore.active.type)">
        <div class="plr25 pt25 pb10 f20 i15">是否确认生成任务？</div>
        <div class="ww100 flex-ec p15">
          <el-button size="large" type="info" class="i23 bg-white" @click="onVisable">取 消</el-button>
          <el-button size="large" type="info" class="white bgi22" @click.stop="handleExecute()">确定新建</el-button>
        </div>
      </div>
      <!-- 需要配置参数------------------------------------- -->
      <div class="ww100 h100x6 hidden relative white flex-sc" v-else element-loading-background="rgba(0, 0, 0, 0.4)" v-loading="state.loadings? true : false"  element-loading-text="任务生成中...">
        <div class="flex3 hh100 flex-col ba1">
          <div class="ww100 flex-sc p10" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">
            <!-- 快速生成 -->
            <el-button size="large" type="info" class="white bgi22" :icon="Plus" @click.stop="state.fields = []; state.fieldsForm = {start_time: parseTime(new Date())}; handleChangeStart(); state.fieldsFalse = !state.fieldsFalse" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">调控时段</el-button>
            <!-- 控制时段 -->
            <!-- <div v-if="!isNull(publicStore.active.attr.childs)">
              <div v-if="publicStore.active.type.indexOf('unit')!=-1 || (publicStore.active.type.indexOf('unit')==-1  && publicStore.active.attr.fields.length<1)" class="flex-sc cursor bgi16 ptb8 plr12 rad2 mr15" @click.stop="publicStore.active.attr.fields = !isNull(publicStore.active.attr.fields)?  [...publicStore.active.attr.fields, ...[{datetime: [], type: '', code: '', value: ''}]]: [{datetime: [], type: '', code: '', value: ''}]">
                <i-ep-plus class="f12 fw mr5" />
                <span>控制时段</span>
              </div>
              <div v-else class="flex-sc cursor bg-white i16 ptb8 plr12 rad2 mr15">
                <i-ep-plus class="f12 fw mr5" />
                <span>控制时段</span>
              </div>
            </div> 
            <div v-else class="flex-sc cursor bg-white i16 ptb8 plr12 rad2 mr15">
              <i-ep-plus class="f12 fw mr5" />
              <span>控制时段</span>
            </div> -->
            <!-- 设置过载条件 -->
            <!-- <el-button size="large" type="info" class="white bgi22" :icon="Setting" @click.stop="state.isFalse3 = true" v-if="publicStore.active.attr.scene && publicStore.active.attr.scene == 'alleviating_heavy_overload'">缓解配置</el-button> -->
            <!-- 计算总功率 -->
            <div class="flex1 flex-ec">
              <span class="mr20" v-if="['unit_3', 'unit_4'].includes(publicStore.active.type)">
                <span>限功百分比：</span>
                <span class="fw i21 f18">{{ state.Active_value ? Math.floor(state.Active_value * 100) / 100 : 0 }}</span>
                <span class="ml5">%</span>
              </span>
              <span class="mr20" v-if="['unit_7', 'unit_8'].includes(publicStore.active.type)">
                <span>温度控制：</span>
                <span class="fw i21 f18">{{ state.Active_value ? Math.floor(state.Active_value * 100) / 100 : 0 }}</span>
                <span class="ml5">℃</span>
              </span>
              <span v-if="state.Total_Power != null">
                <span>实时总功率：</span>
                <span class="fw i21 f18">{{ state.Total_Power ? Math.floor(state.Total_Power * 100) / 100 : 0 }}</span>
                <span class="ml5">kW</span>
              </span>
              <!-- <span v-if="state.DB_Power&&state.DB_Power!='0'" class="ml20">
                <span>电表总功率：</span>
                <span class="fw i21 f18">{{ Math.floor(state.DB_Power*100)/100 }}</span>
              </span>  -->
            </div>
          </div>
          <!-- 底部 -->
		      <aa-foot></aa-foot>
          <div class="row bgi22">
            <!-- <div class="flex1">设备类型</div> -->
            <div class="flex1">选择时间</div>
            <!-- <div class="w50x3">控制点</div> -->
            <div class="w50x3" v-if="['unit_7', 'unit_8'].includes(publicStore.active.type)">调节温度(℃)</div>
            <div class="w50x3" v-else-if="['unit_3', 'unit_4'].includes(publicStore.active.type)">调节百分比(%)</div>
            <div class="w50x3" v-else-if="['unit_1', 'unit_2', 'unit_5', 'unit_6'].includes(publicStore.active.type)">调节功率(kW)</div>
            <div class="w50x3 flex-sc" v-else style="display: flex;">
              <span class="ww100 flex-sc" v-if="publicStore.active.attr.scene && publicStore.active.attr.scene != 'alleviating_heavy_overload'">
                <span>{{ publicStore.active.attr.scene?publicStore.active.attr.scene=='peak_shaving'?'下调':publicStore.active.attr.scene=='valley_filling'?'上调':publicStore.active.attr.scene=='alleviating_heavy_overload'?'阈值':'调节':'调节' }}</span>
                <span>功率(kW)</span>
              </span>
              <!-- <span v-if="publicStore.active.attr.scene=='demand_response'" class="w16 h16 lh16 flex-cc rad100 bg-white c9 f12 ml2">?</span> -->
            </div>
            <span class="w50 tc">操作</span>
          </div>
          <div class="table ba1" style="max-height: 100%; height: auto;" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr) && !isNull(publicStore.active.attr.childs) && !isNull(publicStore._public) && !isNull(publicStore._public.childs)">
            <div class="row cursor" v-for="(item, index) in !isNull(publicStore._public.childs) && !isNull(publicStore.active.attr.fields)?publicStore.active.attr.fields:[]" :key="index" :class="index%2 == 1?'bgi23':'bgi18'">
              <div class="flex1">
                <el-date-picker style="width: 100%" v-model="item['datetime']" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss"type="datetimerange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" />
              </div>
              <!-- <div class="w50x3">
                <el-select style="width: 100%" v-model="item['code']" placeholder="请选择" clearable filterable @change="item.value=''">
                  <el-option v-for="(v, i) in find(publicStore._public.childs, ['type', item['type']], 'controls')" :key="v.code" :label="v.name" :value="v.code" />
                </el-select>
              </div> -->
              <div class="w50x3" v-if="!publicStore.active.attr.scene || (publicStore.active.attr.scene && publicStore.active.attr.scene != 'alleviating_heavy_overload')">
                <div class="ww100" v-if="item['code']" v-for="(v, i) in find(publicStore._public.childs, ['type', item['type']], 'controls')" :key="i">
                  <div class="ww100" v-if="item['code'] == v.code">
                    <div v-if="!isNull(v.action) && v.value_type">
                      <!-- 计数 -->
                      <el-input v-if="v.value_type=='count'" type="number" style="width: 100%" v-model="item['value']" placeholder="请输入" />
                      <el-select v-else-if="v.value_type=='mode'" style="width: 100%" v-model="item['value']" placeholder="请选择" clearable filterable>
                        <el-option v-for="(v, i) in v.action" :key="v.action_code" :label="v.action_name" :value="v.action_code" />
                      </el-select>
                      <el-input v-else type="number" style="width: 100%" v-model="item['value']" placeholder="请输入" />
                    </div>
                    <el-input v-else type="number" style="width: 100%" v-model="item['value']" placeholder="请输入" />
                  </div>
                </div>
                <el-input v-else type="number" style="width: 100%" v-model="item['value']" 
                :placeholder="publicStore.active.attr.scene=='demand_response'?'正上调，负下调':'设置请输入'" 
                />
              </div>
              <span class="w50 tc">
                <i-ep-delete class="cursor i7" @click.stop = "publicStore.active.attr.fields.splice(index, 1); state.errtxt = ''; state.total_cost = 0;" />
              </span>
            </div>
            <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
          </div>
        </div>
        <div class="flex4 hh100 flex-col">
          <div class="ww100 flex-sc p10" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr) && publicStore.active.type.indexOf('unit')==-1">
            <el-button size="large" type="info" class="white bgi22" v-if="!isNull(publicStore.active.attr.childs) && !isNull(publicStore.active.attr.fields)" @click.stop="getMeaChart()">查看基线</el-button>
            <el-button size="large" type="info" class="i23 bg-white" v-else>查看基线</el-button>
            <el-button size="large" type="info" :class="isNull(state.strategy_details)?'i23 bg-white':'white bgi22'" @click.stop="handleScheme()" v-if="publicStore.active.type.indexOf('calc')!=-1 || publicStore.active.type.indexOf('enti')!=-1">查看策略</el-button>
            <!-- <span class="ml15" v-if="state.total_cost && (publicStore.active.type.indexOf('enti')!=-1 || publicStore.active.type.indexOf('calc')!=-1)">预估成本：<span class="f18">{{ state.total_cost?Math.floor(state.total_cost*100)/100:0 }}</span> 元</span> -->
            <span class="ml15">（刷新时间1分钟，如未改变请等待）</span>
            <div class="flex1 tr fontStyle" v-if="state.errtxt">基线结果：{{ state.errtxt }}</div>
          </div>
          <div class="ww100 flex1 p5 hidden flex-col" element-loading-background="rgba(0, 0, 0, 0.3)" v-loading="state.loading? true : false"  element-loading-text="基线计算中...">
             <div class="ww100 p8" :class="state.charttype.indexOf('all')==-1?'':'flex1'">
              <div class="ww100 hh100" id="Line_meas"></div>
            </div>
            <div class="ww100 p8" :class="state.charttype.indexOf('fd')==-1?'':'flex1'">
              <div class="ww100 hh100" id="Line_meas1"></div>
            </div>
            <div class="ww100 p8" :class="state.charttype.indexOf('fh')==-1?'':'flex1'">
              <div class="ww100 hh100" id="Line_meas2"></div>
            </div>
            <div class="ww100 p8" :class="publicStore.active.type.indexOf('unit')==-1?'':'flex1'">
              <div class="ww100 hh100" id="Line_meas3"></div>
            </div>
          </div>
          <div class="ww100 flex-ec p15">
            <el-button size="large" type="info" class="i23 bg-white" @click="onVisable">取 消</el-button>
            <el-button size="large" type="info" class="white bgi22" @click.stop="handleExecute()">确定新建</el-button>
          </div>
        </div>
      </div>
    </el-dialog>

    <!-- 调控策略-->
    <el-dialog v-model="state.isFalse2" title="调控策略" :draggable="true" width="50%">
      <div class="ww100 flex-col white overlay h100x5">
        <div class="table">
          <div class="ww100 flex-col" v-for="(items, indexs) in state.list" :key="indexs">
            <div class="flex-sc ww100 fw row bgi22">
              <span>第{{ indexs + 1 }}阶段-</span>
              <span>调控时间：</span>
              <span>{{ parseTime(items.timestamp) }}</span>
            </div>
            <div class="row cursor" :class="index%2 == 1?'bgi23':'bgi18'" v-for="(item, index) in items.v_value" :key="index" @click="handleClick('active', item)">
              <div v-show="v.show" :class="v.width" :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i">
                <span v-if="typeof(v.key) == 'object'" class="cursor mlr5" :class="kk=='add'||state.auth[kk] == false?'none':kk=='del'?'i8':'i21'" v-for="(vv, kk, ii) in v.key" :key="ii" @click.stop="handleClick(kk, item)">{{vv}}</span>
                <span v-else-if="v.key=='*'">{{(state.page-1)*state.limit + index+1}}</span>
                <span v-else-if="v.type == 'time'">{{item[v.key] == 0?'/':parseTime(item[v.key])}}</span>
                <span v-else-if="v.type == 'select'" :class="find(v.list, [v.value, item[v.key]], 'color')?find(v.list, [v.value, item[v.key]], 'color'):''">
                  {{find(v.list, [v.value, item[v.key]], v.label)}}
                </span>
                <span v-else-if="v.type == 'switch'">
                  <el-switch v-model="item[v.key]" :active-text="v.value[1].name" :inactive-text="v.value[0].name" :active-value="v.value[1].value" :inactive-value="v.value[0].value" inline-prompt @change="handleClick('switch', item)"></el-switch>
                </span>
                <span v-else-if="v.type == 'input'"><el-input v-model="item[v.value]" placeholder="请输入" style="width: 150px;" size="small" /></span>
                <span v-else-if="v.type == 'preload'&&v.filed">{{item[v.key]?item[v.key][v.filed]:''}}</span>
                <span v-else-if="v.type == 'image'" class="flex-sc warp">
                  <div class="flex-sc" v-if="typeof(item[v.key]) == 'string'">
                    <el-image class="w25 h25 m2 rad3 cursor" v-if="item[v.key].length!=0" :src="I(item[v.key])" :preview-src-list="state.srcList" @click.stop="state.srcList= [];state.srcList.push(I(item[v.key]))" />
                    <span class="w50 h25 ca flex-sc" v-else>暂无</span>
                  </div>
                  <div class="flex-sc" v-else v-for="(img, ii) in item[v.key]" :key="ii">
                    <el-image :class="ii==0?'':'ml5'" class="w25 h25 rad3 cursor" :src="I(img)" :preview-src-list="state.srcList" @click.stop="state.srcList= [];state.srcList.push(I(img))" />
                  </div>
                </span>
                <span v-else-if="v.type == 'decrypt'">{{isNull(item[v.key]) && v.key!=''? '/' : decrypt(item[v.key])}}</span>
                <span v-else-if="v.key == '%'">{{isNull(item)? '/' : item}}</span>
                <span v-else>{{isNull(item[v.key]) && v.key!=''? '0' : item[v.key]}}</span>
              </div>
            </div>
          </div>
          <div v-if="state.empty" class="flex-cc ww100 tc ptb13 bgi18">没有数据</div>
        </div>
      </div>
			<template #footer>
				<div class="dialog-footer mt20">
					<el-button size="large" type="info" class="i23 bg-white" @click="state.isFalse2 = !state.isFalse2">取 消</el-button>
					<el-button size="large" type="info" class="white bgi22" @click.stop="handleExecute()">确定新建</el-button>
				</div>
			</template>
    </el-dialog>

    <!-- 缓解重过载-->
    <el-dialog v-model="state.isFalse3" title="设置缓解功率" :draggable="true" width="30%">
      <div class="ww100 flex-col p20">
        <div class="ww100 flex-sc white mt20">
          <span>阈值功率百分比：</span>
          <el-input class="flex1" v-model="state.overload_threshold" placeholder="请设置数字且小于90（默认90）" type="number" size="large">
            <template #suffix><span class="unit-text">%</span></template>
          </el-input>
        </div>
      </div>
			<template #footer>
				<div class="dialog-footer mt20">
					<el-button size="large" type="info" class="i23 bg-white" @click="state.overload_threshold = '';state.isFalse3 = !state.isFalse3">取 消</el-button>
					<el-button size="large" type="info" class="white bgi22" @click="state.isFalse3 = !state.isFalse3">确定</el-button>
				</div>
			</template>
    </el-dialog>

    <!-- 套娃-->
    <el-dialog v-model="state.fieldsFalse" title="快速生成时段" :draggable="true" width="30%">
      <div class="ww100 flex-col white p20">
        <div class="ww100 flex-sc white">
          <span class="mr15">开始时间</span>
          <el-date-picker style="flex: 1" v-model="state.fieldsForm.start_time" type="datetime" placeholder="请设置开始时间" size="large" @change="handleChangeStart()" />
        </div>
        <div class="ww100 flex-sc white mt20">
          <span class="mr15">调控时长</span>
          <el-input class="flex1" v-model="state.fieldsForm.interval" placeholder="请输入时间间隔" type="number" size="large">
            <template #suffix>
              <span class="unit-text">秒</span>
            </template>
          </el-input>
        </div>
        <!-- <div class="ww100 flex-sc white mt20" v-if="['unit_1', 'unit_3', 'unit_5'].includes(publicStore.active.type)">
          <span class="mr15">时段数量</span>
          <el-input class="flex1" v-model="state.fieldsForm.count" placeholder="请输入时段数量" type="number" size="large">
            <template #suffix>
              <span class="unit-text">个</span>
            </template>
          </el-input>
        </div> -->
      </div>
			<template #footer>
				<div class="dialog-footer mt20">
					<el-button size="large" type="info" class="i23 bg-white" @click.stop="state.fields = [];state.fieldsForm = {};state.fieldsFalse = !state.fieldsFalse">取 消</el-button>
					<el-button size="large" type="info" class="white bgi22" @click.stop="handleFields()">确定</el-button>
				</div>
			</template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
  import { Plus, Setting } from '@element-plus/icons-vue'

  import { checkStatus } from '@/utils/system'
  import api from '@/api'
  import ec from "@/utils/chart"
  const { drawChart } = ec()
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  const state = reactive({
    ...publicStore.$state,
    setTypes: [
      {name: '光伏设备', ttype: 'fd', type: 'photovoltaic', type2: 'PV', control_point: 'C_AGC', control_code: 'C_AGC'},
      {name: '风机设备', ttype: 'fd', type: 'wind', type2: 'FAN', control_point: 'C_Power', control_code: 'C_Power'},
      {name: '储能设备', ttype: 'fh', type: 'energy', type2: 'BAT', control_point: 'C_Power', control_code: 'Input_Power_Control'},
      {name: '分体空调', ttype: 'fh', type: 'airconditioner', type2: 'SAC', control_point: 'C_Temperature', control_code: '2024'},
      {name: '中央空调', ttype: 'fh', type: 'airconditionerfz', type2: 'CAC', control_point: 'C_Temperature', control_code: 'room_Temperature_set'},
      {name: '充电桩',   ttype: 'fh', type: 'charge', type2: 'EV_CHARGER', control_point: 'C_Power', control_code: 'Input_Power_Control'},
      {name: 'RLC负载',  ttype: 'fh', type: 'RLC', type2: 'RLC_LOAD', control_point: 'C_Power', control_code: 'C_Power'},
      {name: '智能电表', ttype: 'fh', type: 'METER', type2: 'SMART_METER', control_point: '', control_code: ''},
    ],
    charttype: '',
  })

  const props = defineProps({
    state: {
      type: [Object, Array],
      default: ()=>{return {}}
    },
  })
  const emit = defineEmits(['init'])

  const onClose = () => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
  }

  // 弹窗
  const onVisable = async (val?: any) => {
    state.loadings = false
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    // 初始化数据
    state.strategy_details = []
    state.meaChart = []
    state.meaChart2 = []
    state.meaChart3 = []
    publicStore.rechart('Line_meas')
    publicStore.rechart('Line_meas2')
    publicStore.rechart('Line_meas3')
    state.errtxt = ''
    state.total_cost = 0
    state.charttype = ''
    state.overload_threshold = ''
    if(publicStore.active.type != 'dircl_1') publicStore.active.attr.fields = []
		if(['comm_1', 'comm_2', 'dircl_1'].includes(publicStore.active.type)) {
      state.title = '温馨提示'
      state.width = '30%'
		}else{
      state.title = '设置时段'
      state.width = '70%'
    }
    getRedis()
  }
  
  // 获取Redis数据 统计功率
  const getRedis = async() => {
    if(proxy.isNull(publicStore.active.attr.childs)) return
    console.log("获取Redis数据", publicStore.active.attr.childs)
    let query = {model: "redis", key: []}
    let sensors = []
    publicStore.active.attr.childs.forEach(v=>{
      v.items.forEach(vv=>{
        let item = "mo:Hash:sensor:" + vv.sensor_id
        query.key.push(item)
        let sensor = {id: vv.sensor_id, type: v.type}
        sensors.push(sensor)
      })
    })
    let params = {getApi: query}
    let res = await publicStore.http(params)
    let Total_Power = 0
    let DB_Power = 0
    let Active_value = 0
    if(!proxy.isNull(res)) {
      sensors.forEach(v => {
        let redis_exist = res.find(a=>a.sensor_id == v.id)
        let redis_data = redis_exist? redis_exist : {}
        if(redis_data && redis_data.offline == '0') {
          if(!proxy.isNull(redis_data.DB_Power)) DB_Power += Number(redis_data.DB_Power)
          // 按类型合并总功率
          if(v.type == 'airconditioner'){
            Total_Power += Number(redis_data.Total_Power?redis_data.Total_Power:0)
            Active_value = Number(redis_data['2024'])
          } else if(v.type == 'airconditionerfz'){
            Total_Power += Number(redis_data.T_Power?redis_data.T_Power:0)
            Active_value = Number(redis_data['room_Temperature_set'])
          } else if(v.type == 'photovoltaic'){
            // Total_Power += -Number(redis_data.Total_active_power)
            Total_Power += -Number(redis_data.DB_Power?redis_data.DB_Power:0)
            Active_value = Number(redis_data['C_AGC'])
          } else if(v.type == 'FAN'){
            // Total_Power += Number(redis_data.Inv_Power)
            Total_Power += Number(redis_data.DB_Power?redis_data.DB_Power:0)
            Active_value = Number(redis_data['Max_Pwr_Set'])
          } else if(v.type == 'charge'){
            // Total_Power += Number(redis_data.Input_Power)
            Total_Power += Number(redis_data.DB_Power?redis_data.DB_Power:0)
            Active_value = Number(redis_data['Input_Power_Control'])
          } else if(v.type == 'energy'){
            // Total_Power += -Number(redis_data.Total_active_power)
            let Power = Number(redis_data.DB_Power?redis_data.DB_Power:0)
            if(publicStore.active.type != 'unit_5') Power = -Power
            Total_Power += Power
            Active_value = Number(redis_data['Input_Power_Control'])
          } else if(v.type == 'METER'){
            Total_Power += Number(redis_data.Total_active_power?redis_data.Total_active_power:0)
            Active_value = ''
          } else if(v.type == 'RLC'){
            Total_Power += Number(redis_data.Total_active_power?redis_data.Total_active_power:0)
            Active_value = ''
          } else {
            if(redis_data.Total_active_power) Total_Power += Number(redis_data.Total_active_power)
            Active_value = ''
          }
        }
      })
    }
    state.Active_value = Active_value
    state.Total_Power = Total_Power
    state.DB_Power = DB_Power
  }

  // 开始时间改变
  const handleChangeStart = () => {
    if(!state.fieldsForm.start_time) return
    let now = Date.now()
    let start = new Date(state.fieldsForm.start_time).getTime()
    if(start - now < 5*1000) {
      const newtime = start + 60*1000
      state.fieldsForm.start_time = proxy.parseTime(newtime)
    }
  }

  // 快速生成时段
  const handleFields = () => {
    let fields = []
    let start_time = new Date(state.fieldsForm.start_time).getTime()
    let interval = state.fieldsForm.interval * 1000  // 时段长度
    let gap = interval  // 间隔等于时段长度（或单独设置）
    let count = 1
    let pn1 = 0
    let pn2 = 0
    let p = 0
    let stages = []
    let sensor = {}
    // 连续性调节
    if(['unit_1', 'unit_3', 'unit_5'].includes(publicStore.active.type)) {
      publicStore.active.attr.childs.forEach(v=>{
        v.items.forEach(vv=>{
          sensor = publicStore._public.devices.find(a=>a.id == vv.sensor_id)
        })
      })
      if(!proxy.isNull(sensor)) {
        // if(sensor.scale && sensor.type == 'photovoltaic') p = Number(sensor.scale)
        if(sensor.extend1) {
          if(sensor.type == 'photovoltaic'){
            pn1 = Number(sensor.extend1) - Number(state.Active_value)
          }else{
            pn1 = Number(sensor.extend1) - Number(state.Total_Power)
          }
          if(sensor.extend2 || sensor.extend2 == 0) {
            if(sensor.type == 'photovoltaic'){
              pn2 = Number(state.Active_value) - Number(sensor.extend2)
            }else{
              pn2 = Number(state.Total_Power) - Number(sensor.extend2)
            }
          }
        }
        // console.log('pn1---', pn1)
        // console.log('pn2---', pn2)
        if(pn2) stages = [...stages, ...[-0.25, -0.5, -0.75, -1]]
        if(pn1) stages = [...stages, ...[0.25, 0.5, 0.75, 1]]
        // console.log('stages---', stages)
        count = stages.length
        state.fieldsForm.count = count
      }
    }
    for(let i = 0; i < count; i++){
      let segmentStart = start_time + i * (interval + gap)
      let segmentEnd = segmentStart + interval
      let value = ''
      // 连续性调节
      if(!proxy.isNull(stages)) {
        if(pn1 && pn2) {
          if(i < 4) {
            value = pn2*stages[i] + state.Total_Power
            if(sensor.type == 'photovoltaic') value = Math.abs(pn2)*stages[i] + state.Active_value
          } else {
            value = pn1*stages[i] + state.Total_Power
            if(sensor.type == 'photovoltaic') value = pn1*stages[i] + state.Active_value
          }
        }
        if(pn1 && !pn2) {
          value = pn1*stages[i] + state.Total_Power
          if(sensor.type == 'photovoltaic') value = pn1*stages[i] + state.Active_value
        }
        if(!pn1 && pn2) {
          value = pn2*stages[i] + state.Total_Power
          if(sensor.type == 'photovoltaic') value = pn2*stages[i] + state.Active_value
        }
        if(value) value = Math.round(value)
      }
      let temp = {
        datetime: [proxy.parseTime(segmentStart), proxy.parseTime(segmentEnd)], 
        type: '', 
        code: '',  
        value: value
      }
      if(publicStore.active.attr.scene == 'alleviating_heavy_overload' && publicStore.active.attr.threshold) temp.value = publicStore.active.attr.threshold
      fields.push(temp)
    }
    publicStore.active.attr.fields = fields
    // console.log("publicStore.active.attr.fields", publicStore.active.attr.fields)
    state.fieldsFalse = !state.fieldsFalse
    state.errtxt = ''
    state.total_cost = 0
  }

  // 生成策略
  const handleScheme = async() => {
    const check = await checkStatus()
		if(!check.status) {
      if(check.msg.indexOf('控制时段')!=-1 && check.msg.indexOf('开始和结束时间都必须大于当前时间')!=-1 && !proxy.isNull(publicStore.active.attr.fields) && publicStore.active.attr.fields.length == 1){
        console.log("check---", check)
        let datetime = publicStore.active.attr.fields[0]['datetime']
        let diffSeconds = (new Date(datetime[1]) - new Date(datetime[0])) / 1000
        let start_time = new Date().getTime() + 20 * 1000
        let end_time = start_time + diffSeconds * 1000
        datetime = [proxy.parseTime(start_time), proxy.parseTime(end_time)]
        publicStore.active.attr.fields[0]['datetime'] = datetime
        handleScheme()
        return
      }else{
        return ElNotification({ title: '提示', message: `${check.msg}`, type: 'error' })
      }
    }
    state.isFalse2 = !state.isFalse2
    if(!state.isFalse2) return
    state.list = []
    state.content = [
      { width: 'w70', show: true, align: 'center', key: '*', name: '序号' }, 
      { width: 'w50x6', show: true, align: 'left', key: 'sensor_name', name: '设备名称' }, 
      { width: 'w50x5', show: true, align: 'left', key: 'code_name', name: '控制属性' }, 
      { width: 'w50x4', show: true, align: 'left', key: 'time', name: '控制时间' },
      { width: 'flex1', show: true, align: 'left', key: 'value', name: '控制值' }, 
      // { width: 'w50x2', show: true, align: 'left', key: 'status', name: '状态' },  
    ]
    // console.log("publicStore.active---", publicStore.active)
    // console.log("publicStore._public.childs---", publicStore._public.childs)
    if(proxy.isNull(publicStore._public.childs)) return state.list = []
      let list = state.strategy_details.map(v => {
      publicStore._public.childs.forEach(vv => {
        if(!proxy.isNull(vv.sensors)) {
          let sensor = vv.sensors.find(a=>a.id == v.device_info)
          if(sensor) {
            v.sensor_name = sensor.name
          }
        }
        if(!proxy.isNull(vv.meas)) {
          // v.code_name = v.adjust_code
          let settemp = state.setTypes.find(a=>a.type == vv.type && a.control_point == v.adjust_code)
          if(settemp && settemp.control_code) {
            let codes = vv.meas.find(a=>a.code == settemp.control_code)
            if(codes) {
              v.code_name = codes.name
            }
          }
        }
      })
      v.value = v.adjust_value? v.adjust_value : ''
      return v
    })
    let map: Record<string, any[]> = {}
    list.forEach((v: any) => {
      if (!map[v.time]) map[v.time] = []
      map[v.time].push(v)
    })
    state.list = Object.keys(map).sort().map(time => ({
      timestamp: time,
      // v_value: map[time]
      v_value: map[time].filter((v: any, i: number, arr: any[]) => arr.findIndex((a: any) => a.device_info === v.device_info) === i)
    }))
  }

  // 确认任务
	const handleExecute = async() => {
		const check = await checkStatus('2')
		if(!check.status) {
      console.log("check---", check)
      if(check.msg.indexOf('控制时段')!=-1 && check.msg.indexOf('开始和结束时间都必须大于当前时间')!=-1 && !proxy.isNull(publicStore.active.attr.fields) && publicStore.active.attr.fields.length == 1){
        try {
          await ElMessageBox.confirm('时间已过期是否现在执行?', '提示', {confirmButtonText: '确定', cancelButtonText: '关闭', type: 'error' })
          let datetime = publicStore.active.attr.fields[0]['datetime']
          let diffSeconds = (new Date(datetime[1]) - new Date(datetime[0])) / 1000
          let start_time = new Date().getTime() + 20 * 1000
          let end_time = start_time + diffSeconds * 1000
          datetime = [proxy.parseTime(start_time), proxy.parseTime(end_time)]
          publicStore.active.attr.fields[0]['datetime'] = datetime
          handleExecute()
        } catch {
          ElNotification({ title: '提示', message: `${check.msg}`, type: 'error' })
        }
        return
      }else{
        return ElNotification({ title: '提示', message: `${check.msg}`, type: 'error' })
      }
    }
    if(!['comm_1', 'comm_2', 'dircl_1'].includes(publicStore.active?.type)) {
      await ElMessageBox.confirm('是否确定开始执行?', '温馨提示！', {
        confirmButtonText: '确定',
        cancelButtonText: '关闭',
        type: 'success'
      })
    }
    let from = {...publicStore.active}
    // 获取最后时间
    let lastFields = ''
    if(!proxy.isNull(from.attr.fields)){
      let last = from.attr.fields.length - 1
      lastFields = from.attr.fields[last]
      let end_time = lastFields.datetime[1]
      from.end_time = new Date(end_time).getTime() + 10*1000 + ''
    }
    // 缓解重过载 默认100%
    let overload_threshold = 90
    if(from.attr.scene == 'alleviating_heavy_overload'){
      overload_threshold = state.overload_threshold? state.overload_threshold : 90
      from.attr.overload_threshold = overload_threshold
    }
    // 特殊处理-算法
    if(from.type.indexOf('enti')!=-1 || from.type.indexOf('calc')!=-1) {
      // 设置成本价
      if(!proxy.isNull(from.attr.strategy) && !proxy.isNull(from.attr.childs) && !proxy.isNull(publicStore._public.RegulateCost)) {
        from.attr.childs.forEach(v => {
          let RegulateCost = publicStore._public.RegulateCost.find(a=>a.type == v['type'])
          if(RegulateCost) v['price'] = RegulateCost.regulate_cost
        })
      }
      // 设置干扰值
      if(!proxy.isNull(from.attr.interfere)){
        let startTime = lastFields.datetime[0]
        from.attr.interfere.forEach(v => {
          if(v.interferesec && !v.interferetime) {
            let interferetime = new Date(startTime).getTime() + Number(v.interferesec)*1000
            v.interferetime = proxy.parseTime(interferetime)
          }
        })
      }
    }
    // 特殊处理-执行指令一致性
    if(from.type == 'comm_2'){
      if(from.attr.durations){
        from.attr.frequency = 2
        from.attr.count = Math.floor(Number(from.attr.durations) / from.attr.frequency)
      }
    }
    state.loadings = true
    if(!proxy.isNull(from.res)) from.res = JSON.stringify(from.res)
    from.attr = JSON.stringify(from.attr)
    from.model_id = from.id
    from.id = ''
    from.start_time = Date.now() + ''
    from.name = proxy.parseTime(from.start_time) + '-' + from.name 
    from.user_id = configStore.user.id
    from.user_name = configStore.user.name
    from.status = '0'
    // console.log('from', from)
    // return
    let res = await proxy.handleApi('add', from, 't_test_task_execute')
    if(res.code == 200){
      console.log("保存成功")
      // proxy.toPath('/systestdetail2', {type: publicStore.active.type, user_id: configStore.user.id, start_time: from.start_time})
      let query1 = {model: 't_test_task_execute', args: `user_id='${configStore.user.id}' and start_time='${from.start_time}'`}
      let res1 = await publicStore.http({Api1: query1}) 
      if(!proxy.isNull(res1)){
        let url = '/api/v1.0/p3000/monitorOnline/starttask'
        let query2 = {task_id: res1[0]['id']}
        let res2 = await publicStore.http({httpApi: {query: query2, url: url, ip: proxy.getHttp('ip'), port: '19092'}})
        // let res2 = await publicStore.http({httpApi: {query: query2, url: url, ip: '172.16.10.252', port: '19092'}})
        // console.log('响应后端---', res2)
        if(!proxy.isNull(res2) && res2.errcode == 0){
          ElNotification({ title: '提示', message: '确认任务成功', type: 'success' })
          // 保留选中状态
          configStore.actIndex = publicStore.active.id
          // 跳转到结果
          proxy.toPath('/systestdetail2', {type: publicStore.active.type, user_id: configStore.user.id, start_time: from.start_time})
        }else{
          ElNotification({ title: '提示', message: res2&&res2.errtxt? res2.errtxt : '确认任务失败', type: 'error' })
          // 删除刚刚的
          let queryData = {model: 't_test_task_execute', args: `user_id='${configStore.user.id}' and start_time='${from.start_time}'`}
          let resData = await publicStore.http({Api: queryData}) 
          if(!proxy.isNull(resData)){
            let params = {model: 't_test_task_execute', list: resData}
            api.delApi(params).then((ee:any) => {
              if(ee.code == 200){
                console.log("删除错误新增成功")
              }
            })
          }
        }
      }
    }else{
      ElNotification({ title: '提示', message: '保存失败', type: 'error' })
    }
    state.loadings = false
	}

  // 请求曲线数据
  const getMeaChart = async (val?: any, type?:string) => {
		const check = await checkStatus('1')
		if(!check.status) {
      if(check.msg.indexOf('控制时段')!=-1 && check.msg.indexOf('开始和结束时间都必须大于当前时间')!=-1 && !proxy.isNull(publicStore.active.attr.fields) && publicStore.active.attr.fields.length == 1){
        // console.log("check---", check)
        let datetime = publicStore.active.attr.fields[0]['datetime']
        let diffSeconds = (new Date(datetime[1]) - new Date(datetime[0])) / 1000
        let start_time = new Date().getTime() + 20 * 1000
        let end_time = start_time + diffSeconds * 1000
        datetime = [proxy.parseTime(start_time), proxy.parseTime(end_time)]
        publicStore.active.attr.fields[0]['datetime'] = datetime
        getMeaChart()
        return
      }else{
        return ElNotification({ title: '提示', message: `${check.msg}`, type: 'error' })
      }
    }
    // 缓解重过载 默认100%
    let overload_threshold = 90
    // let overload_threshold_time = 0
    if(publicStore.active.attr.scene && publicStore.active.attr.scene == 'alleviating_heavy_overload') {
      // if(state.overload_threshold && state.overload_threshold > 59) overload_threshold = state.overload_threshold
      // overload_threshold_time = Math.ceil(overload_threshold/3.6)/1000
      overload_threshold = state.overload_threshold? state.overload_threshold : 90
    }
    if(!configStore.distributId) return ElNotification({ title: '提示', message: `请选择站点`, type: 'error' }) 
    state.strategy_details = []
    state.meaChart = []
    state.meaChart2 = []
    publicStore.rechart('Line_meas')
    publicStore.rechart('Line_meas2')
    state.loading = true
    state.charttype = ''
    state.errtxt = ''
    state.total_cost = 0
    let device_type = []
    let device_list = []
    if(!proxy.isNull(publicStore.active.attr.childs)){
      publicStore.active.attr.childs.forEach(v => {
        if(!v.type) return
        const exits = state.setTypes.find(a=>a.type == v.type)
        if(!exits) return
        if(!state.charttype) state.charttype = exits.ttype
        if(state.charttype && state.charttype!=exits.ttype) state.charttype = 'fd_fh'
        device_type.push(exits.type2)
        if(!proxy.isNull(v.items)) v.items.forEach(vv => { device_list.push(vv.sensor_id+'') })
      })
      device_type = proxy.isNull(device_list)? device_type : []
    }
    const field = publicStore.active.attr.fields[0]
    const value = publicStore.active.attr.algorithm?publicStore.active.attr.algorithm : '1'
    const start_time = Date.now() + ''
    const end_time = new Date(field.datetime[1]).getTime() + 1 * 60 * 1000 + ''
    const generate = {
      "region": configStore.distributId,
      "time_scale": "real_time",
      "control_target": publicStore.active.attr.scene,
      "control_strategy": publicStore.active.attr.strategy,
      "overload_threshold": Number(overload_threshold),
      "device_info": { 
        "device_type": device_type, 
        "device_list": device_list 
      },
      // "start_time": field.datetime[0],
      // "end_time": field.datetime[1],
      "start_time": proxy.parseTime(start_time),
      "end_time": proxy.parseTime(end_time),
      "target_value": Number(field.value),
      "is_ongrid": 1,
    }
    const query = {
      value: value,
      generate: JSON.stringify(generate)
    }
    // console.log("query", query)
    let params = {query: query, ip: proxy.getHttp('ip'), port: "8808", url: "/api/control/generate_strategy"}
    let res = await publicStore.http({httpApi: params})
    state.loading = false
    state.errtxt = res.errtxt? res.errtxt : ''
    state.total_cost = res.total_cost? res.total_cost : 0
    if(!proxy.isNull(res) && res.errcode == "0") {
      if(!proxy.isNull(res.strategy_details)) state.strategy_details = res.strategy_details
      if(proxy.isNull(res.device_type_power_curves)) return console.log("获取空数据")
      const datas = {}
      const start = new Date(field.datetime[0]).getTime()
      res.device_type_power_curves.forEach(v => {
        if(v.device_id == 'ALL_TOTAL') {
          if(!datas[v.device_id] && !proxy.isNull(v.values)) {
            datas[v.device_id] = v.values.map((vv, ii) => {
              const time = start + 1*60*1000*ii
              return [proxy.parseTime(time, '{m}-{d} {h}:{i}:{s}'), vv, time]
            })
          }
        }
      })
      state.charttype = 'all'
      let meaChart = [{name: '基线曲线', data: []}]
      // 总预测曲线
      if(!proxy.isNull(datas.ALL_TOTAL)) meaChart[0]['data'] = datas.ALL_TOTAL?datas.ALL_TOTAL:[]
      // 发电预测
      // if(state.charttype.indexOf('fd')!=-1) state.meaChart1 = [{name: '发电预测曲线', data: datas.GENERATION_TOTAL?datas.GENERATION_TOTAL:[]}]
      // 负荷预测
      // if(state.charttype.indexOf('fh')!=-1) state.meaChart2 = [{name: '负荷预测曲线', data: datas.LOAD_TOTAL?datas.LOAD_TOTAL:[]}]
      // 过载曲线
      if(publicStore.active.attr.scene && publicStore.active.attr.scene == 'alleviating_heavy_overload') {
        const length = publicStore.active.attr.fields.length
        const fields = publicStore.active.attr.fields[length-1]
        const value = fields.value
        const datetime = fields.datetime
        const start_time = Date.parse(datetime[0])
        const end_time = Date.parse(datetime[1])
        const pointsCount = 10
        const step = (end_time - start_time) / (pointsCount - 1)
        const chartData = Array.from({ length: pointsCount }, (_, i) => {
          const currentTime = start_time + i * step
          return [
            proxy.parseTime(currentTime, '{m}-{d} {h}:{i}:{s}'),
            value,
            currentTime
          ]
        })
        meaChart.push({name: '阈值曲线', data: chartData})
      }
      state.meaChart = [...meaChart]
    }
  }

  // 自动获取曲线
  watch(() => publicStore.active.attr.fields, async(val, old) => {
    if(publicStore.active.type.indexOf('unit')==-1) return 
    // if(JSON.stringify(val) == JSON.stringify(old)) return
    await nextTick();
    const chart = [{name: '调节曲线', data: []}]
    if(!proxy.isNull(publicStore.active.attr.fields)){
      publicStore.active.attr.fields.forEach((v, i) => {
        if(!proxy.isNull(v.datetime) && (v.value || v.value == 0)) {
          const length = publicStore.active.attr.fields.length
          v.datetime.forEach((vv, ii) => {
            const currentTime = new Date(vv).getTime()
            const newTime = currentTime + 0
            const currentDate = proxy.parseTime(currentTime, '{m}-{d} {h}:{i}:{s}')
            const newDate = proxy.parseTime(newTime, '{m}-{d} {h}:{i}:{s}')
            if(i!=0) {
              if(ii==0) {
                chart[0].data.push([currentDate, publicStore.active.attr.fields[i-1].value, currentTime])
              }
              if(i==length-1 && ii!=0) {
                chart[0].data.push([currentDate, v.value, currentTime])
              }else{
                chart[0].data.push([newDate, v.value, newTime])
              }
            }else{
              chart[0].data.push([currentDate, publicStore.active.attr.fields[i].value, currentTime])
            }
          })
        }
      })
      state.meaChart3 = chart
    }else{
      setChart3(chart)
    }
  }, { immediate: false, deep: true });

  watch(() => state.meaChart, async(val, old) => {
    if(proxy.isNull(val)) return
    if(JSON.stringify(val) == JSON.stringify(old)) return
    await nextTick();
    setChart(val);
  }, { immediate: false, deep: true });

  watch(() => state.meaChart1, async(val, old) => {
    if(proxy.isNull(val)) return
    if(JSON.stringify(val) == JSON.stringify(old)) return
    await nextTick();
    setChart1(val);
  }, { immediate: false, deep: true });

  watch(() => state.meaChart2, async(val, old) => {
    if(proxy.isNull(val)) return
    if(JSON.stringify(val) == JSON.stringify(old)) return
    await nextTick();
    setChart2(val);
  }, { immediate: false, deep: true });

  watch(() => state.meaChart3, async(val, old) => {
    if(proxy.isNull(val)) return
    if(JSON.stringify(val) == JSON.stringify(old)) return
    await nextTick();
    setChart3(val);
  }, { immediate: false, deep: true });

	const setChart = async(data) => {
		let chart = 'Linee'
		let id = 'Line_meas'
    let dw = 'kW'
    if(['unit_3', 'unit_4'].includes(publicStore.active.type)) dw = '%'
    if(['unit_7', 'unit_8'].includes(publicStore.active.type)) dw = '℃'
		let attr = {
			// min: 0, 
			// max: 100,
			extent: 4, 
			colorList: [
        {color: '#60E7FF', start: 'rgba(96, 231, 255, 1)', end: 'rgba(96, 231, 255, 0)'}, 
        {color: '#FFC860', start: 'rgba(255, 200, 96, 0.5)', end: 'rgba(255, 200, 96, 0.1)'},
        {color: '#FF41A4', start: 'rgba(247, 198, 204, 1)', end: 'rgba(251, 215, 236, 0)'}
      ],
			legendArr: [],
			legendShow: true,
			labelShow: false,
			areaShow: true,
			y_name: dw,
			tool_dw: '', 
			tool_name_x: '日期：', 
			tool_name_y: '数值：', 
		}
    let datas = []
    let series = {data: []}
    series = data.map(v => {
      datas = [...datas, ...v.data]
      attr.legendArr.push(v.name)
      if(v.data.length>20) attr.symbol = true
      let data = v.data
      return {data}
    })
    let xAxis = []
    let tempDatas = datas.sort((a, b) => a[2] - b[2])
    tempDatas.forEach(v => {
      let x = xAxis.find(a=>a == v[0])
      if(!x) xAxis.push(v[0])
      if(v[1] < 0) delete attr.min
    })
    drawChart(chart, id, attr, {series: series, xAxis: {data: xAxis}}, {});
	}

	const setChart1 = async(data) => {
		let chart = 'Linee'
		let id = 'Line_meas1'
    let dw = 'kW'
    if(['unit_3', 'unit_4'].includes(publicStore.active.type)) dw = '%'
    if(['unit_7', 'unit_8'].includes(publicStore.active.type)) dw = '℃'
		let attr = {
			// min: 0, 
			// max: 100,
			extent: 4, 
			colorList: [{color: '#60E7FF', start: 'rgba(96, 231, 255, 1)', end: 'rgba(96, 231, 255, 0)'}],
			legendArr: [],
			legendShow: true,
			labelShow: false,
			areaShow: true,
			y_name: dw,
			tool_dw: '', 
			tool_name_x: '日期：', 
			tool_name_y: '数值：', 
		}
    let datas = []
    let series = {data: []}
    series = data.map(v => {
      datas = [...datas, ...v.data]
      attr.legendArr.push(v.name)
      if(v.data.length>20) attr.symbol = true
      let data = v.data
      return {data}
    })
    let xAxis = []
    let tempDatas = datas.sort((a, b) => a[2] - b[2])
    tempDatas.forEach(v => {
      let x = xAxis.find(a=>a == v[0])
      if(!x) xAxis.push(v[0])
      if(v[1] < 0) delete attr.min
    })
    drawChart(chart, id, attr, {series: series, xAxis: {data: xAxis}}, {});
	}

	const setChart2 = async(data) => {
		let chart = 'Linee'
		let id = 'Line_meas2'
    let dw = 'kW'
    if(['unit_3', 'unit_4'].includes(publicStore.active.type)) dw = '%'
    if(['unit_7', 'unit_8'].includes(publicStore.active.type)) dw = '℃'
		let attr = {
			// min: 0, 
			// max: 100,
			extent: 4, 
			colorList: [{color: '#FFC860', start: 'rgba(255, 200, 96, 0.5)', end: 'rgba(255, 200, 96, 0.1)'}],
			legendArr: [],
			legendShow: true,
			labelShow: false,
			areaShow: true,
			y_name: dw,
			tool_dw: '', 
			tool_name_x: '日期：', 
			tool_name_y: '数值：', 
		}
    let datas = []
    let series = {data: []}
    series = data.map(v => {
      datas = [...datas, ...v.data]
      attr.legendArr.push(v.name)
      if(v.data.length>20) attr.symbol = true
      let data = v.data
      return {data}
    })
    let xAxis = []
    let tempDatas = datas.sort((a, b) => a[2] - b[2])
    tempDatas.forEach(v => {
      let x = xAxis.find(a=>a == v[0])
      if(!x) xAxis.push(v[0])
      if(v[1] < 0) delete attr.min
    })
    drawChart(chart, id, attr, {series: series, xAxis: {data: xAxis}}, {});
	}

	const setChart3 = async(data) => {
		let chart = 'Linee'
		let id = 'Line_meas3'
    let dw = 'kW'
    if(['unit_3', 'unit_4'].includes(publicStore.active.type)) dw = '%'
    if(['unit_7', 'unit_8'].includes(publicStore.active.type)) dw = '℃'
		let attr = {
			// min: 0, 
			// max: 100,
			extent: 4, 
			colorList: [{color: '#F45C5C', start: 'rgba(244, 92, 92, 0.5)', end: 'rgba(244, 92, 92, 0.1)'}],
			legendArr: [],
			legendShow: true,
			labelShow: false,
			areaShow: true,
			y_name: dw,
			tool_dw: '', 
			tool_name_x: '日期：', 
			tool_name_y: '数值：', 
		}
    let datas = []
    let series = {data: []}
    series = data.map(v => {
      datas = [...datas, ...v.data]
      attr.legendArr.push(v.name)
      if(v.data.length>20) attr.symbol = true
      let data = v.data
      return {data}
    })
    let xAxis = []
    let tempDatas = datas.sort((a, b) => a[2] - b[2])
    tempDatas.forEach(v => {
      let x = xAxis.find(a=>a == v[0])
      if(!x) xAxis.push(v[0])
      if(v[1] < 0) delete attr.min
    })
    drawChart(chart, id, attr, {series: series, xAxis: {data: xAxis}}, {});
	}

  // 暴露
  defineExpose({
    onVisable
  })
</script>

<style lang="scss" scoped>
  :deep(.el-dialog){
    border-radius: 5px;
  }
  :deep(.el-dialog__header){
    border-radius: 0;
  }
  :deep(.el-dialog__body){
    padding: 0;
    height: calc(100% - 60px);
  }
</style>