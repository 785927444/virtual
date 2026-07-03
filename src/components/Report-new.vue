<template>
  <el-dialog v-model="state.isFalse" title="生成报告" :before-close="onVisable" :draggable="true" width="40%">
    <el-form ref="formRef" :model="state.form" :rules="state[`ruleList_${state.tab}`]" label-width="85px">
      <!-- <div class="ww100">
        <el-form-item label="检测类型" prop="type">
          <el-input size="large" v-model="state.form.type" placeholder="请输入检测类型" maxlength="100" />
        </el-form-item>
      </div>
      <div class="ww100">
        <el-form-item label="检测时间" prop="check_time">
          <el-input size="large" v-model="state.form.check_time" placeholder="请输入检测时间" maxlength="100" />
        </el-form-item>
      </div> -->
      <!-- <div class="ww100">
        <el-form-item label="检测地点" prop="address">
          <el-input size="large" v-model="state.form.address" placeholder="请输入检测地点" maxlength="100" />
        </el-form-item>
      </div>    -->
      <div class="ww100">
        <el-form-item label="制造单位" prop="manufacturer">
          <el-input size="large" v-model="state.form.manufacturer" placeholder="请输入制造单位" maxlength="100" />
        </el-form-item>
      </div>
      <div class="ww100">
        <el-form-item label="委托单位" prop="client">
          <el-input size="large" v-model="state.form.client" placeholder="请输入委托单位" maxlength="100" />
        </el-form-item>
      </div>
      <div class="ww100">
        <el-form-item label="测试结论" prop="info">
          <el-input size="large" v-model="state.form.info" placeholder="请输入" maxlength="10000" type="textarea" :autosize="{ minRows: 5, maxRows: 5 }" />
        </el-form-item>
      </div>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button size="large" type="info" class="i23 bg-white" @click="onVisable">取 消</el-button>
        <el-button size="large" type="info" class="white bgi22" @click.stop="handleSubmit()">导 出</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
  import api from '@/api'
  import { drawWord } from '@/utils/exportWord'
  import roomImage from '@/assets/imgs/机房.png'
  import roomSvg from '@/assets/imgs/s.svg'
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  let formRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
    form: {
      title: '',
      info: '',
      check_content: '',
      check_time: '',
      manufacturer: '',
      client: ''
    },
    sceneTemp: [
      {name: '削峰', value: 'peak_shaving'},
      {name: '填谷', value: 'valley_filling'},
      {name: '缓解重过载', value: 'alleviating_heavy_overload'},
      {name: '需求响应', value: 'demand_response'},
    ],
    strategys: [
      // {name: '自适应', value: '1'},
      {name: '经济优先', value: 'economically_optimal'},
      {name: '响应优先', value: 'response_priority'},
    ],
    types: [
      {value: 'comm', name: '控制终端性能'},
      {value: 'calc', name: '算法性能/准确性'},
      {value: 'enti', name: '总体性能'},
      {value: 'unit', name: '单体资源'},
      {value: 'dircl', name: '虚拟电厂并网'},
    ],
  })

  const onVisable = async(val?:any) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    state.actives = ''
    state.form = Object.assign({}, { title: '测试报告', info: '' }, val)
    console.log('val---', val)
    if(val){
      state.actives = [...val]
    }else{
      state.active = Object.assign({}, publicStore.active)
    }
  }
  
  const handleSubmit = () => {
    formRef.validate(async valid =>{
      if(!valid) return
      if(state.actives){
        // 多个合在一个文件生成
        getReports()
      } else {
        // 单个报告
        getReport()
      }
	  }).catch((err:any) =>{
      console.log('表单错误信息：', err)
	  })
  }

  // 单个报告
  const getReport = async() => {
    // 标题设置
    if(state.active.name) {
      let parts = state.active.name.split('-')
      state.form.title = parts[parts.length - 1] + '报告'
    } 
    // 案例判断
    try {
      // const chapters = await setPlan()
      // 测试图片
      const roomImageBase64 = await imageToBase64(roomImage)
      let chapters = []
      let tables = []
      // 报告填写
      await getbaseTitle(chapters)
      // 测试描述
      await getbase0(chapters)
      // 表格填充
      await getbaseTable(tables)
      // 测试结论
      // await getbase4(chapters)

      await drawWord({
        title: state.form.title,
        // info: state.form.info,
        chapters: chapters,
        tables: tables,
        fileName: `${state.active.name}报告.docx`
      })
      ElNotification({ title: '成功', message: '报告生成', type: 'success' })
      onVisable()
    } catch (error) {
      console.error('生成报告:', error)
      ElNotification({ title: '错误', message: '报告生成', type: 'error' })
    }
  }

  // 多个报告合在一个文件生成
  const getReports = async() => {

  }

  const getbaseTitle = async (chapters) => {
    let type_name = ''
    let type = state.types.find(item => state.active.type.indexOf(item.value) != -1)
    if(type)type_name = type.name
    chapters.push({
      title: 'meta',
      content: [
        { label: '检测类型：', value: type_name || '' },
        { label: '检测时间：', value: proxy.parseTime(state.active.start_time, '{y}-{m}-{d}') || '' },
        { label: '检测地点：', value: state.form.address || '广西南宁市青秀区五岭路2-96号' },
        { label: '制造单位：', value: state.form.manufacturer || '' },
        { label: '委托单位：', value: state.form.client || '' }
      ]
    })
  }

  const getbaseTable = async (tables) => {
    if(proxy.isNull(state.active.attr)) return
    // 测试开始 测试结束
    if(!proxy.isNull(state.active.start_time) && !proxy.isNull(state.active.end_time)){
      let col = [{title: '测试开始', content: proxy.parseTime(state.active.start_time) || ''}, {title: '测试结束', content: proxy.parseTime(state.active.end_time) || ''}]
      tables.push(col)
    }
    // 采样周期 通讯次数
    if((state.active.attr.frequency || state.active.attr.count) && state.active.type.indexOf('dircl') == -1){
      let col = []
      if(state.active.attr.frequency) col.push({title: '采样周期', content: (state.active.attr.frequency || '') + 's'})
      if(state.active.attr.count) col.push({title: '通讯次数', content: (state.active.attr.count || '') + '次'})
      tables.push(col)
    }
    // 通讯协议
    if(state.active.attr.agreement && state.active.type.indexOf('dircl') == -1){
      let col = [{title: '通讯协议', content: state.active.attr.agreement || ''}]
      tables.push(col)
    }
    // 选择算法
    if(state.active.attr.algorithm && !proxy.isNull(publicStore._public.algorithms) && state.active.type.indexOf('dircl') == -1){
      let col = [{title: '选择算法', content: proxy.find(publicStore._public.algorithms, ['value', state.active.attr.algorithm], 'name') || ''}]
      tables.push(col)
    }
    // 场景类型
    if(state.active.attr.scene){
      let col = [{title: '场景类型', content: proxy.find(state.sceneTemp, ['value', state.active.attr.scene], 'name') || ''}]
      tables.push(col)
    }
    // 缓解数值
    if(state.active.attr.scene && state.active.attr.overload_threshold){
      let col = [{title: '缓解数值', content: (state.active.attr.overload_threshold)+'kW' || ''}]
      tables.push(col)
    }
    // 控制策略
    if(state.active.attr.strategy){
      let col = [{title: '控制策略', content: proxy.find(state.strategys, ['value', state.active.attr.strategy], 'name') || ''}]
      tables.push(col)
    }
    // 调控终端
    if((state.active.attr.terminal || state.active.attr.childs) && state.active.type.indexOf('dircl') == -1){
      let terminal_name = ''
      if(!proxy.isNull(state.active.attr.childs)){
        state.active.attr.childs.forEach((v, i) => {
          if(v.terminal) {
            let name = proxy.find(publicStore._public.terminals, ['id', v.terminal], 'name')
            terminal_name = terminal_name? terminal_name + '，' + name : name
          }
        })
      }
      if(!terminal_name && state.active.attr.terminal) terminal_name += proxy.find(publicStore._public.terminals, ['id', state.active.attr.terminal], 'name') || ''
      let col = [{title: '调控终端', content: terminal_name || ''}]
      tables.push(col)
    }
    // 选择资源
    if(!proxy.isNull(state.active.attr.childs)){
      let content = ''
      state.active.attr.childs.forEach(v => {
        if(!proxy.isNull(v['type'])) {
          let typeName = proxy.find(publicStore._public.deviceTypes, ['type', v['type']], 'name')
          if(!proxy.isNull(typeName)){
            content += `类型: ${typeName}<br>`
            if(!proxy.isNull(v['items'])){
              let names = []
              v.items.forEach(vv => {
                let sensorName = proxy.find(v.sensors, ['id', vv['sensor_id']], 'name')
                if(!proxy.isNull(sensorName)){
                  names.push(sensorName)
                }
              })
              for(let i = 0; i < names.length; i += 2){
                content += names[i] + (names[i + 1] ? '　　　' + names[i + 1] : '') + '<br>'
              }
            }
          }
        }
      })
      let col = [{title: '选择资源', content: content}]
      tables.push(col)
    }
    // 调控时段
    if(!proxy.isNull(state.active.attr.fields)){
      let content = ''
      state.active.attr.fields.forEach((v, i) => {
        if(!proxy.isNull(v['datetime'])) {
          content += `第${i+1}响应阶段: ${v['datetime'][0]} - ${v['datetime'][1]}　　调节值: ${v['value']}kW<br>`
        }
      })
      let col = [{title: '调控时段', content: content}]
      tables.push(col)
    }
    // 测试指标
    if(!proxy.isNull(state.active.res)) {
      var content = []
      if(state.active?.type == 'comm_1') {
        content = [
          {value: `（1）网络延时（含加解密时间）不超过500ms。`},
          {value: `（2）丢包率不高于0.5%。`},
          {value: `（3）数据完整度每天不低于99%。`},
        ]
      } else {
        content = [
          {value: `（1）虚拟电厂响应削峰/填谷指令的速率应不低于虚拟电厂额定容量的0.5%/分钟。`},
          {value: `（2）虚拟电厂总负荷实时功率、所聚合资源单体的实时功率，数据周期不应超过1分钟。`},
          {value: `（3）虚拟电厂对计划调节指令响应时间（自接收控制信号起，直到功率变化量首次达到目标控制功率90%的时间）不应超过15分钟。`},
          {value: `（4）虚拟电厂有功功率调节误差（实际调节量与其控制要求之间的差值）不超过控制要求的20%。`},
          {value: `（5）虚拟电厂数据上送周期不应超过1分钟。`},
        ]
      }
      let contentStr = content.map(item => `${item.value}`).join('<br>')
      let cols = [{title: '测试指标', content: contentStr}]
      tables.push(cols)
    }
    // 指标依据
    if(!proxy.isNull(state.active.res)) {
      let centent = []
      if(state.active?.type == 'comm_1') {
        content = [
          {value: `（1）《虚拟电厂分布式资源并网技术规范（征求意见稿)》8.3：网络延时（含加解密时间）不超过500ms，丢包率不高于0.5%。`},
          {value: `（2）《虚拟电厂并网运行与控制终端技术规范》5.4.3：数据完整度每天不低于99%。`},
        ]
      } else {
        content = [
          {value: `（1）无依据标准：额定容量可按设备的实际容量计算。`},
        ]
      }
      let contentStr = content.map(item => `${item.value}`).join('<br>')
      let cols = [{title: '指标依据', content: contentStr}]
      tables.push(cols)
    }
    // 测试结果
    if(!proxy.isNull(state.active.res) && state.active.type != 'comm_2') {
      let content = []
      // 持续时间
      if(!proxy.isNull(state.active.res.duration)){
        let dw = 's'
        let label = '持续时间'
        let value = `${state.active.res.duration}${dw}`
        content.push({ label: label, value: value })
      }
      // 最大延时
      if(!proxy.isNull(state.active.res.delay)){
        let dw = 'ms'
        let label = '最大延时'
        let value = `${state.active.res.delay}${dw}`
        content.push({ label: label, value: value })
      }
      // 总数据包数
      if(!proxy.isNull(state.active.res.packet)){
        let label = '总数据包数'
        let value = state.active.res.packet
        content.push({ label: label, value: value })
      }
      // 数据完整度
      if(!proxy.isNull(state.active.res.integrity)){
        let dw = '%'
        let label = '数据完整度'
        let value = `${state.active.res.integrity}${dw}`
        content.push({ label: label, value: value })
      }
      // 成功传输数
      if(!proxy.isNull(state.active.res.success_trans)){
        let label = '成功传输数'
        let value = state.active.res.success_trans
        content.push({ label: label, value: value })
      }
      // 失败传输数
      if(!proxy.isNull(state.active.res.fail_trans)){
        let label = '失败传输数'
        let value = state.active.res.fail_trans
        content.push({ label: label, value: value })
      }
      // 丢包率
      if(!proxy.isNull(state.active.res.lossrate)){
        let dw = '%'
        let label = '丢包率'
        let value = `${state.active.res.lossrate}${dw}`
        content.push({ label: label, value: value })
      }
      // 响应速度
      if(!proxy.isNull(state.active.res.average)){
        let dw = state.active.type == 'comm_1' ? 'ms' : 's'
        let label = state.active.type == 'comm_1' ? '平均响应时间' : '响应速度'
        let value = `${state.active.res.average}${dw}`
        content.push({ label: label, value: value })
      }
      // 响应速率
      if(!proxy.isNull(state.active.res.acs)){
        let dw = 'kW/s'
        let label = '响应速率'
        let value = `${state.active.res.acs}${dw}`
        content.push({ label: label, value: value })
      }
      // 功率调节误差
      if(!proxy.isNull(state.active.res.accuracy)){
        let dw = '%'
        let label = '功率调节误差'
        let value = `${state.active.res.accuracy}${dw}`
        content.push({ label: label, value: value })
      }
      // 控制开始时间
      if(!proxy.isNull(state.active.res.strat)){
        let label = '控制开始时间'
        let value = proxy.parseTime(state.active.res.strat)
        content.push({ label: label, value: value })
      }
      // 响应达标时间
      if(!proxy.isNull(state.active.res.end)){
        let label = '响应达标时间'
        let value = proxy.parseTime(state.active.res.end)
        content.push({ label: label, value: value })
      }
      // 起始功率
      if(!proxy.isNull(state.active.res.initial)){
        let dw = 'kW'
        let label = '起始功率'
        let value = `${state.active.res.initial}${dw}`
        content.push({ label: label, value: value })
      }
      // 首个达标功率
      if(!proxy.isNull(state.active.res.arrival)){
        let dw = 'kW'
        let label = '首个达标功率'
        let value = `${state.active.res.arrival}${dw}`
        content.push({ label: label, value: value })
      }
      // 平均调节功率
      if(!proxy.isNull(state.active.res.avgpower)){
        let dw = 'kW'
        let label = '平均调节功率'
        let value = `${state.active.res.avgpower}${dw}`
        content.push({ label: label, value: value })
      }
      // 目标功率
      if(!proxy.isNull(state.active.res.target)){
        let dw = 'kW'
        let label = '目标功率'
        let value = `${state.active.res.target}${dw}`
        content.push({ label: label, value: value })
      }
      let contentStr = content.map(item => `${item.label}：${item.value}`).join('<br>')
      let cols = [{title: '测试结果', content: contentStr}]
      tables.push(cols)
    }
    // 特殊测试结果 comm_2
    if(!proxy.isNull(state.active.res) && state.active.type == 'comm_2' && state.active.res.childs) {
      let content = ''
      const attrChilds = state.active.attr?.childs || []
      state.active.res.childs.forEach(child => {
        if (!proxy.isNull(child.type)) {
          let typeName = proxy.find(publicStore._public.deviceTypes, ['type', child.type], 'name') || child.type
          content += `【${typeName}】\n`
          if (child.items && child.items.length > 0) {
            const attrItem = proxy.find(attrChilds, ['type', child.type]) || {}
            child.items.forEach(item => {
              let sensorName = attrItem.sensors ? proxy.find(attrItem.sensors, ['id', item.sensor_id], 'name') : (item.sensor_id || '')
              let attrName = attrItem.meas ? proxy.find(attrItem.meas, ['code', item.code], 'name') : (item.code || '-')
              content += `设备: ${sensorName} | 属性: ${attrName} | 标准值: ${item.value || '-'} | 采样值: ${item.act_value || '-'} | 允许误差: ${item.act_error || '-'}% | 超误差次数: ${item.error || '0'} | 结果: ${item.act_res == 0 ? '通过' : '失败'}`
              if (item.act_reason) {
                content += ` | 原因: ${item.act_reason}`
              }
              content += '\n'
            })
          }
          content += '\n'
        }
      })
      let cols = [{title: '测试结果', content: content, type: 'comm2'}]
      tables.push(cols)
    }
    // 结果截图
    if(!proxy.isNull(state.active.res.throughput) || !proxy.isNull(state.active.res.throughputpower)){
      let lineBase64 = await echartsToBase64('Line_datas')
      if(lineBase64){
        let col = [{title: '结果截图', content: lineBase64, type: 'line', width: '100%'}]
        tables.push(col)
      }
    }
    // 测试结论
    if(state.active.res){
      let col = [{title: '测试结论', content: state.form.info || '', type: 'info'}]
      tables.push(col)
    }
  }

  const getbase0 = async (chapters) => {
    // 通讯协议一致性
    let content = ``
    if (state.active.type == 'comm_1'){
      content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对终端开展专项测试，以平均响应时间、最大延时、总数据包数、数据完整度、成功传输数、失败传输数、丢包率为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发指令按照预定的频率与次数采集终端数据，验证终端通讯的一致性。`
    } else if (state.active.type.indexOf('comm') != -1){
      let title = ''
      if(state.active.type == 'comm_2'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对终端资源开展专项测试，以误差值、误差次数、结果判断、原因为核心评价参数, 在指定调控时段内，通过虚拟电厂平台下发指令，根据被测资源目标值对比采样值误差是否在可允许误差内，验证终端执行指令一致性。`
      } else if(state.active.type == 'comm_3'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对单终端资源开展专项测试，可进行削峰或填谷场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发指令，被测资源能按照预定的功率进行调节，验证被测资源对预定场景的响应能力与调节精度。`
      } else if(state.active.type == 'comm_4'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对单终端资源组合开展专项测试，可进行削峰、填谷、缓解重过载、需求响应场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发指令，被测资源能按照预定的功率进行调节，验证被测资源对预定场景的响应能力与调节精度。`
      } 
    } else if (state.active.type.indexOf('calc') != -1){
      let title = ''
      if(state.active.type == 'calc_1'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下调控算法开展专项测试，可选择削峰、填谷、缓解重过载、需求响应场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，虚拟电厂平台通过算法下发指令，被测资源能按照预定的功率进行调节，验证被测算法策略的准确性`
      } else if(state.active.type == 'calc_2'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下调控算法开展专项测试，可选择削峰、填谷、缓解重过载、需求响应场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内增加干扰，虚拟电厂平台通过算法下发指令，被测资源能按照预定的功率进行调节，最终结果能调节到目标功率的范围内，验证被测算法策略具有的抗干扰能力。`
      }
    } else if (state.active.type.indexOf('enti') != -1){
      let title = ''
      if(state.active.type == 'unit_1'){
        title = '削峰或填谷'
      } else if(state.active.type == 'unit_2'){
        title = '削峰或填谷'
      } else if(state.active.type == 'unit_3'){
        title = '缓解重过载'
      } else if(state.active.type == 'unit_4'){
        title = '需求响应'
      }
      content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下多种类型资源组合开展专项测试，可进行${title}场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发指令，被测资源能按照预定的功率进行调节，验证被测资源对预定场景的响应能力与调节精度。`
    } else if (state.active.type.indexOf('unit') != -1){
      let title = ''
      if(state.active.type == 'unit_1' && state.active.type == 'unit_2'){
        title = '充电桩'
      } else if(state.active.type == 'unit_3' && state.active.type == 'unit_4'){
        title = '光伏'
      } else if(state.active.type == 'unit_5' && state.active.type == 'unit_6'){
        title = '储能'
      } else if(state.active.type == 'unit_7'){
        title = '分体空调'
      } else if(state.active.type == 'unit_8'){
        title = '中央空调仿真装置'
      }
      content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对${title}资源开展专项测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发指令，被测资源能按照预定的功率进行调节，验证被测资源的可调节能力。`
    }  else if (state.active.type.indexOf('dircl') != -1){
      let title = ''
      if(state.active.type == 'dircl_1'){
        title = '分体空调'
      }
      content = `&nbsp&nbsp&nbsp&nbsp本次针对其他虚拟电厂环境测试数据进行分析与测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，被测资源能按照预定的功率进行调节，验证被测虚拟电厂的可调节能力。`
    } else {
      content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下单体资源参与电网调节的能力开展专项测试，以调控时段、持续时间、响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发调节指令，对目标功率的跟踪响应能力。测试过程中，记录指令下发至功率开始调节的响应速度、单位时间内功率调节幅度响应速率，验证实际输出功率与目标值的调节精度，并考核稳定维持目标功率的持续时间。`
    }
    let base0 = { title: '测试内容', content: content}
    chapters.push(base0)
  }

  const getbase1 = async (chapters) => {
    let base1 = { title: '指标依据', content: '', children: []}
    let base11 =  { title: '测试指标', content: '' }
    let base12 =  { title: '测试依据', content: '' }
    // let base13 =  { title: '备注信息', content: '' }
    let items = ``
    if(state.active.type == 'comm_1'){
      let item1 = `（1）网络延时（含加解密时间）不超过500ms。<br>`
      let item2 = `（2）丢包率不高于0.5%。<br>`
      let item3 = `（3）数据完整度每天不低于99%。<br>`
      base11.content = item1 + item2 + item3
      let item21 = `（1）《虚拟电厂分布式资源并网技术规范（征求意见稿)》8.3：网络延时（含加解密时间）不超过500ms，丢包率不高于0.5%。<br>`
      let item22 = `（2）《虚拟电厂并网运行与控制终端技术规范》5.4.3：数据完整度每天不低于99%。<br>`
      base12.content = item21 + item22
    }
    if(state.active.type != 'comm_1'){
      let item1 = `（1）虚拟电厂响应削峰/填谷指令的速率应不低于虚拟电厂额定容量的0.5%/分钟。<br>`
      let item2 = `（2）虚拟电厂总负荷实时功率、所聚合资源单体的实时功率，数据周期不应超过1分钟。<br>`
      let item3 = `（3）虚拟电厂对计划调节指令响应时间（自接收控制信号起，直到功率变化量首次达到目标控制功率90%的时间）不应超过15分钟。<br>`
      let item4 = `（4）虚拟电厂有功功率调节误差（实际调节量与其控制要求之间的差值）不超过控制要求的20%。<br>`
      let item5 = `（5）虚拟电厂数据上送周期不应超过1分钟。<br>`
      base11.content = item1 + item2 + item3 + item4 + item5
      let item21 = `（1）无依据标准：额定容量可按设备的实际容量计算`
      base12.content = item21
    }
    base1.children.push(base11)
    base1.children.push(base12)
    chapters.push(base1)
  }

  const getbase4 = async (chapters) => {
    let base4 =  { title: '测试结论', content: '测试结果无发现异常数值，符合预设指标', children: []}
    if(state.active.type=='comm_1'){
      let base41 = { title: '平均响应时间', content: '数据符合预期，响应时间在100ms以下' }
      base4.children.push(base41)
      let base42 = { title: '最大延时时间', content: '数据符合预期，最大延时时间在100ms以下' }
      base4.children.push(base42)
      let base43 = { title: '总数据包数', content: '数据符合预期，总数据包数与通讯次数相同一致' }
      base4.children.push(base43)
      let base44 = { title: '数据完整度', content: '数据符合预期，数据完整度在95%以上' }
      base4.children.push(base44)
      let base45 = { title: '成功传输数', content: '数据符合预期，成功传输数与通讯次数相同一致' }
      base4.children.push(base45)
      let base46 = { title: '失败传输数', content: '数据符合预期，失败传输数等于0' }
      base4.children.push(base46)
      let base47 = { title: '丢包率', content: '数据符合预期，丢包率在5%以下' }
      base4.children.push(base47)
    }else{
      let base41 = { title: '结论1', content: '测试过程无异常，各项目条件满足测试' }
      let base42 = { title: '结论2', content: '测试结果无发现异常数值，符合预设指标' }
      let base43 = { title: '结论3', content: '测试完成度100%，已完成所有测试项' }
      base4.children.push(base41)
      base4.children.push(base42)
      base4.children.push(base43)
    }
    chapters.push(base4)
  }

  const imageToBase64 = (url: string): Promise<string> => {
    return new Promise((resolve, reject) => {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.width
        canvas.height = img.height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          reject(new Error('无法获取 canvas context'))
          return
        }
        ctx.drawImage(img, 0, 0)
        const dataURL = canvas.toDataURL('image/png')
        resolve(dataURL)
      }
      img.onerror = (e) => reject(e)
      img.src = url
    })
  }

  const svgToPng = async (svgUrl: string): Promise<string> => {
    try {
      const response = await fetch(svgUrl)
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      const svgString = await response.text()
      
      const container = document.createElement('div')
      container.style.position = 'fixed'
      container.style.left = '-9999px'
      container.style.top = '-9999px'
      container.style.visibility = 'hidden'
      container.style.pointerEvents = 'none'
      container.innerHTML = svgString
      document.body.appendChild(container)
      
      const svgEl = container.querySelector('svg')
      if (!svgEl) {
        document.body.removeChild(container)
        throw new Error('无法解析SVG元素')
      }
      
      const viewBox = svgEl.getAttribute('viewBox')
      let vbWidth = parseFloat(svgEl.getAttribute('width') || '800')
      let vbHeight = parseFloat(svgEl.getAttribute('height') || '600')
      if (viewBox) {
        const parts = viewBox.split(/[\s,]+/).map(Number)
        if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
          vbWidth = parts[2]
          vbHeight = parts[3]
        }
      }
      
      const canvas = document.createElement('canvas')
      canvas.width = vbWidth
      canvas.height = vbHeight
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        document.body.removeChild(container)
        throw new Error('无法获取canvas context')
      }
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, vbWidth, vbHeight)
      
      const svgDataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svgEl))
      
      const img = new Image()
      img.crossOrigin = 'anonymous'
      
      const pngBase64 = await new Promise<string>((resolve, reject) => {
        const timeoutId = setTimeout(() => reject(new Error('SVG加载超时')), 15000)
        img.onload = () => {
          clearTimeout(timeoutId)
          try {
            ctx.drawImage(img, 0, 0, vbWidth, vbHeight)
            resolve(canvas.toDataURL('image/png', 1.0))
          } catch (e) {
            reject(e)
          }
        }
        img.onerror = () => {
          clearTimeout(timeoutId)
          reject(new Error('SVG图片加载失败'))
        }
        img.src = svgDataUrl
      })
      
      document.body.removeChild(container)
      return pngBase64
    } catch (error) {
      console.error('SVG转PNG失败:', error)
      return ''
    }
  }

  const echartsToBase64 = (chartId: string): string => {
    try {
      const chartItem = publicStore.chartArr.find((a: any) => a.id === chartId)
      if (!chartItem || !chartItem.myChart) {
        console.warn(`未找到图表实例: ${chartId}`)
        return ''
      }
      const base64 = chartItem.myChart.getDataURL({
        type: 'png',
        pixelRatio: 2,
        backgroundColor: '#16213e'
      })
      
      return new Promise<string>((resolve) => {
        const img = new Image()
        img.onload = () => {
          const padding = 20
          const canvas = document.createElement('canvas')
          canvas.width = img.width + padding * 2
          canvas.height = img.height + padding * 2
          const ctx = canvas.getContext('2d')
          if (!ctx) {
            resolve(base64)
            return
          }
          ctx.fillStyle = '#16213e'
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          ctx.drawImage(img, padding, padding)
          resolve(canvas.toDataURL('image/png'))
        }
        img.onerror = () => resolve(base64)
        img.src = base64
      }) as any
    } catch (error) {
      console.error('获取ECharts图表失败:', error)
      return ''
    }
  }

  defineExpose({
    onVisable
  })
</script>

<style scoped lang="scss">
  :deep(input:-webkit-autofill) {
    -webkit-text-fill-color: #f5f5f5 !important;
  }
</style>
