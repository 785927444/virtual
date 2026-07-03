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
      <div class="ww100">
        <el-form-item label="检测地点" prop="address">
          <el-input size="large" v-model="state.form.address" placeholder="请输入检测地点" maxlength="100" />
        </el-form-item>
      </div>
      <div class="ww100">
        <el-form-item label="检测人员" prop="user">
          <el-input size="large" v-model="state.form.user" placeholder="请输入检测人员" maxlength="100" />
        </el-form-item>
      </div>
      <!-- <div class="ww100">
        <el-form-item label="制造单位" prop="manufacturer">
          <el-input size="large" v-model="state.form.manufacturer" placeholder="请输入制造单位" maxlength="100" />
        </el-form-item>
      </div>
      <div class="ww100">
        <el-form-item label="委托单位" prop="client">
          <el-input size="large" v-model="state.form.client" placeholder="请输入委托单位" maxlength="100" />
        </el-form-item>
      </div> -->
      <!-- <div class="ww100" v-if="isNull(state.actives)">
        <el-form-item label="测试结论" prop="info">
          <el-input size="large" v-model="state.form.info" placeholder="请输入" maxlength="10000" type="textarea" :autosize="{ minRows: 5, maxRows: 5 }" />
        </el-form-item>
      </div> -->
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
      {value: 'comm', name: '控制终端性能测试'},
      {value: 'calc', name: '算法性能测试'},
      {value: 'enti', name: '算法性能测试'},
      {value: 'unit', name: '单体资源测试'},
      {value: 'dircl', name: '虚拟电厂并网测试'},
    ],
  })

  const onVisable = async(val?:any) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    state.actives = ''
    state.form = Object.assign({}, { title: '测试报告', info: '' }, val)
    // console.log('val---', val)
    state.form.address = state.form.address || '广西南宁市青秀区五岭路2-96号'
    if(val){
      state.actives = [...val]
    }else{
      state.active = Object.assign({}, publicStore.active)
    }
    getSensor()
    getType()
  }

  const getSensor = async() => {
    if(!proxy.isNull(state.terminals)) return
    let query = {model: 't_sensor', args: `class='0'`}
    publicStore.http({Api: query}).then((res) => {
      if(!proxy.isNull(res)){
        state.terminals = res.filter(v => v.type=='ZYTJZD')
      }
    })
  }

  const getType = async() => {
    if(!proxy.isNull(state.deviceTypes)) return
    let query = {model: 't_sensor_template', args: `attribute='0'`}
    publicStore.http({Api: query}).then((res) => {
      if(!proxy.isNull(res)){
        state.deviceTypes = res.filter(v => v.type!='ZYTJZD')
      }
    })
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
      await getDescription(chapters)
      // 表格填充
      await getbaseTable(tables)
      // 导出报告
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
    try {
      let chapters = []
      let tableGroups = []
      let originalActive = JSON.parse(JSON.stringify(state.active))
      state.active = state.actives[0]
      await getbaseTitle(chapters)
      await getDescription(chapters)
      // 获取测试日期范围
      let dates = []
      for(let i = 0; i < state.actives.length; i++) {
        let v = state.actives[i]
        if(v.start_time) {
          let d = proxy.parseTime(v.start_time, '{y}-{m}-{d}')
          if(d && !dates.includes(d)) dates.push(d)
        }
        if(v.end_time) {
          let d = proxy.parseTime(v.end_time, '{y}-{m}-{d}')
          if(d && !dates.includes(d)) dates.push(d)
        }
        state.active = v
        let tables = []
        await getbaseTable(tables)
        tables = tables.filter(t => !t.some(col => col.type === 'line') && !t.some(col => col.type === 'info'))
        let groupName = ''
        if(v.name) {
          let parts = v.name.split('-')
          groupName = parts[parts.length - 1]
        }
        tableGroups.push({ name: v.name, tables })
      }
      dates.sort()
      state.dates = dates
      state.active = originalActive
      // 导出报告
      let title = `广西电网有限责任公司电力科学研究院`
      let subtitle = `测试报告`
      await drawWord({
        title: title,
        subtitle: subtitle,
        info: state.form.info,
        chapters: chapters,
        tableGroups: tableGroups,
        fileName: `${title}.docx`
      })
      ElNotification({ title: '成功', message: '报告生成', type: 'success' })
      onVisable()
    } catch (error) {
      console.error('生成报告:', error)
      ElNotification({ title: '错误', message: '报告生成', type: 'error' })
    }
  }

  const getbaseTitle = async (chapters) => {
    let test_tiem = ''
    if(state.active.start_time) test_tiem = proxy.parseTime(state.active.start_time, '{y}-{m}-{d}')
    let type_name = ''
    let type = state.types.find(item => state.active.type.indexOf(item.value) != -1)
    if(type)type_name = type.name
    if(!proxy.isNull(state.actives)) type_name = '多类型组合'
    if(!proxy.isNull(state.actives)) {
      if(!proxy.isNull(state.dates)) {
        if(state.dates.length == 1) test_tiem = state.dates[0]
        if(state.dates.length > 1) test_tiem = state.dates[0] + ' 至 ' + state.dates[state.dates.length - 1]
      }
    }
    chapters.push({
      title: 'meta',
      content: [
        { label: '检测类型：', value: type_name || '' },
        { label: '检测时间：', value: test_tiem || '' },
        { label: '检测地点：', value: state.form.address || '' },
        { label: '检测人员：', value: state.form.user || '' },
        // { label: '制造单位：', value: state.form.manufacturer || '' },
        // { label: '委托单位：', value: state.form.client || '' }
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
      if(state.active.attr.frequency) col.push({title: '采样周期', content: (state.active.attr.frequency || '') + '秒'})
      if(state.active.attr.count) col.push({title: '通讯次数', content: (state.active.attr.count || '') + '次'})
      tables.push(col)
    }
    // 通讯时长
    if(state.active.attr.durations){
      let col = [{title: '通讯时长', content: (state.active.attr.durations || '') + '秒'}]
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
    // 设置阈值
    if(state.active.attr.scene && state.active.attr.scene == 'alleviating_heavy_overload'){
      if(!proxy.isNull(state.active.attr.fields)){
        let content = ''
        let dw = 'kW'
        state.active.attr.fields.forEach((v, i) => {
          if(!proxy.isNull(v['datetime'])) {
            content += `${v['value']}${dw}`
          }
        })
        let col = [{title: '设置阈值', content: content}]
        tables.push(col)
      }
    }
    // 补贴价格
    if(!proxy.isNull(state.active.attr.electricity_price)){
      let col = [{title: '补贴价格', content: state.active.attr.electricity_price+'元/kWh' || ''}]
      tables.push(col)
    }
    // 响应下限
    if(!proxy.isNull(state.active.attr.lower_limit)){
      let col = [{title: '响应下限', content: state.active.attr.lower_limit+'%'  || ''}]
      tables.push(col)
    }
    // 响应上限
    if(!proxy.isNull(state.active.attr.upper_limit)){
      let col = [{title: '响应上限', content: state.active.attr.upper_limit+'%' || ''}]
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
      let terminal_names: any[] = []
      if(!proxy.isNull(state.active.attr.childs)){
        state.active.attr.childs.forEach((v, i) => {
          if(v.terminal) {
            let name = proxy.find(state.terminals, ['id', v.terminal], 'name')
            if(name && !terminal_names.includes(name)) terminal_names.push(name)
          }
        })
      }
      if(terminal_names.length == 0 && state.active.attr.terminal) {
        let name = proxy.find(state.terminals, ['id', state.active.attr.terminal], 'name')
        if(name) terminal_names.push(name)
      }
      terminal_name = terminal_names.join('，')
      let col = [{title: '调控终端', content: terminal_name || ''}]
      tables.push(col)
    }
    // 选择资源
    if(!proxy.isNull(state.active.attr.childs)){
      let content = ''
      state.active.attr.childs.forEach(v => {
        if(!proxy.isNull(v['type'])) {
          let typeName = proxy.find(state.deviceTypes, ['type', v['type']], 'name')
          if(!proxy.isNull(typeName)){
            content += `类型: ${typeName}${v['price'] && v['price'] !== undefined ? `　　成本: ${v['price']} 元/kW` : ''}<br>`
            if(!proxy.isNull(v['items'])){
              let names = []
              v.items.forEach(vv => {
                let sensorName = proxy.find(v.sensors, ['id', vv['sensor_id']], 'name')
                if(!proxy.isNull(sensorName)){
                  names.push(sensorName)
                }
              })
              names.forEach(name => {
                content += name + '<br>'
              })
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
      let dw = 'kW'
      if(state.active?.type == 'unit_3' || state.active?.type == 'unit_4') dw = '%'
      if(state.active?.type == 'unit_7' || state.active?.type == 'unit_8') dw = '℃'
      state.active.attr.fields.forEach((v, i) => {
        if(!proxy.isNull(v['datetime'])) {
          if(state.active?.attr?.scene == 'alleviating_heavy_overload'){
            content += `${v['datetime'][0]} - ${v['datetime'][1]}<br>`
          }else{
            content += `${v['datetime'][0]} - ${v['datetime'][1]}　　调节值: ${v['value']}${dw}<br>`
          }
        }
      })
      let col = [{title: '调控时段', content: content}]
      tables.push(col)
    }
    // 干扰项
    if(!proxy.isNull(state.active.attr.interfere)){
      let content = ''
      state.active.attr.interfere.forEach(v => {
        content += `干扰下发时间：${v.interferetime || ''}<br>`
        if(!proxy.isNull(v.interferetimeinfo)){
          v.interferetimeinfo.forEach(info => {
            let unit = ''
            if(info.type == 'airconditioner' && info.code == '2024') unit = '℃'
            if(info.type == 'centralair' && info.code == 'room_Temperature_set') unit = '℃'
            if(info.type == 'photovoltaic' && info.code == 'C_AGC') unit = '%'
            if(info.type == 'energy' && info.code == 'Input_Power_Control') unit = 'kW'
            if(info.type == 'charge' && info.code == 'Input_Power_Control') unit = 'kW'
            if(info.type == 'FAN' && info.code == 'Max_Pwr_Set') unit = 'kW'
            content += `${info.sensor_name || ''}　${info.code_name || ''}设置：${info.action || ''}${unit}<br>`
          })
        }
        content += '<br>'
      })
      let col = [{title: '干扰项', content: content}]
      tables.push(col)
    }
    // 测试结果
    if(!proxy.isNull(state.active.res) && state.active?.attr?.scene != 'alleviating_heavy_overload' && state.active.type != 'comm_2') {
      let content = []
      // 持续时间
      if(!proxy.isNull(state.active.res.duration)){
        let dw = 's'
        let label = '持续时间'
        let value = `${state.active.res.duration}${dw}`
        content.push({ label: label, value: value })
      }
      // 补贴收益
      if(!proxy.isNull(state.active.res.subsidy_price) && (state.active.type.indexOf('calc')!=-1 || state.active.type.indexOf('enti')!=-1)){
        let dw = '元'
        let label = '补贴收益'
        let value = `${state.active.res.subsidy_price}${dw}`
        content.push({ label: label, value: value })
      }
      // 总成本
      if(!proxy.isNull(state.active.res.total_cost) && (state.active.type.indexOf('calc')!=-1 || state.active.type.indexOf('enti')!=-1)){
        let dw = '元'
        let label = '总成本'
        let value = `${state.active.res.total_cost}${dw}`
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
    // 特殊测试结果 缓解重过载
    if(!proxy.isNull(state.active.res) && state.active?.attr?.scene == 'alleviating_heavy_overload') {
      let content = []
      // 持续时间
      if(!proxy.isNull(state.active.res.duration)){
        let dw = 's'
        let label = '持续时间'
        let value = `${state.active.res.duration}${dw}`
        content.push({ label: label, value: value })
      }
      // 目标功率
      if(!proxy.isNull(state.active.res.target)){
        let dw = 'kW'
        let label = '目标功率'
        let value = `${state.active.res.target}${dw}`
        content.push({ label: label, value: value })
      }
      // 总成本
      if(!proxy.isNull(state.active.res.total_cost)){
        let dw = '元'
        let label = '总成本'
        let value = `${state.active.res.total_cost}${dw}`
        content.push({ label: label, value: value })
      }
      // 过载时长
      if(!proxy.isNull(state.active.res.overload_time)){
        let dw = 's'
        let label = '过载时长'
        let value = `${state.active.res.overload_time}${dw}`
        content.push({ label: label, value: value })
      }
      // 重过载比例
      if(!proxy.isNull(state.active.res.overload_acs)){
        let dw = '%'
        let label = '重过载比例'
        let value = `${state.active.res.overload_acs}${dw}`
        content.push({ label: label, value: value })
      }
      // 过载平均功率
      if(!proxy.isNull(state.active.res.overload_avgpower)){
        let dw = 'kW'
        let label = '过载平均功率'
        let value = `${state.active.res.overload_avgpower}${dw}`
        content.push({ label: label, value: value })
      }
      let contentStr = content.map(item => `${item.label}：${item.value}`).join('<br>')
      let cols = [{title: '测试结果', content: contentStr}]
      tables.push(cols)
    }
    // 特殊测试结果 终端准确性
    if(!proxy.isNull(state.active.res) && state.active.type == 'comm_2' && state.active.res.childs) {
      let content = ''
      const attrChilds = state.active.attr?.childs || []
      state.active.res.childs.forEach(child => {
        if (!proxy.isNull(child.type)) {
          let typeName = proxy.find(state.deviceTypes, ['type', child.type], 'name') || child.type
          content += `【${typeName}】\n`
          if (child.items && child.items.length > 0) {
            const attrItem = proxy.find(attrChilds, ['type', child.type]) || {}
            child.items.forEach(item => {
              let sensorName = attrItem.sensors ? proxy.find(attrItem.sensors, ['id', item.sensor_id], 'name') : (item.sensor_id || '')
              let attrName = attrItem.meas ? proxy.find(attrItem.meas, ['code', item.code], 'name') : (item.code || '-')
              let attrName2 = attrItem.meas ? proxy.find(attrItem.meas, ['code', item.code2], 'name') : (item.code2 || '-')
              content += `设备名称: ${sensorName}\n控制属性: ${attrName}\n测量属性: ${attrName2}\n控制值: ${item.action || '-'}\n目标值: ${item.value || '-'}\n允许误差: ${item.error || '-'}%\n超误差次数: ${item.act_error || '0'}\n结果: ${item.act_res == 0 ? '通过' : '失败'}`
              if (item.act_reason) {
                content += `\n原因: ${item.act_reason}`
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
    // 测试指标
    if(!proxy.isNull(state.active.res)) {
      var content = []
      if(state.active && (state.active.type.indexOf('enti') != -1 || state.active.type.indexOf('calc') != -1)) {
        // content = [
        //   {value: `（1）网络延时（含加解密时间）不超过500ms。`},
        //   {value: `（2）丢包率不高于0.5%。`},
        //   {value: `（3）数据完整度每天不低于99%。`},
        // ]
        content = [
          {value: `（1）虚拟电厂响应削峰/填谷指令的速率应不低于虚拟电厂额定容量的0.5%/分钟。`},
          {value: `（2）虚拟电厂总负荷实时功率、所聚合资源单体的实时功率，数据周期不应超过1分钟。`},
          {value: `（3）虚拟电厂对计划调节指令响应时间（自接收控制信号起，直到功率变化量首次达到目标控制功率90%的时间）不应超过15分钟。`},
          {value: `（4）虚拟电厂有功功率调节误差（实际调节量与其控制要求之间的差值）不超过控制要求的20%。`},
        ]
        let contentStr = content.map(item => `${item.value}`).join('<br>')
        let cols = [{title: '测试指标', content: contentStr}]
        // tables.push(cols)
      }
    }
    // 指标依据 (缓解重过载没有)
    if(!proxy.isNull(state.active.res) && state.active?.attr?.scene != 'alleviating_heavy_overload') {
      let centent = []
      if(state.active && (state.active.type.indexOf('enti') != -1 || state.active.type.indexOf('calc') != -1)) {
        // content = [
        //   {value: `（1）《虚拟电厂分布式资源并网技术规范（征求意见稿)》8.3：网络延时（含加解密时间）不超过500ms，丢包率不高于0.5%。`},
        //   {value: `（2）《虚拟电厂并网运行与控制终端技术规范》5.4.3：数据完整度每天不低于99%。`},
        // ]
        content = [
          {value: `（1）《虚拟电厂系统闭环联调测试技术规范》。10.1.2通过虚拟电厂并网测试装置下发典型测试曲线。`},
          {value: `（2）《虚拟电厂系统闭环联调测试技术规范》。10.1.3现场测试挑选原则，应覆盖所有聚合资源的类型且总调节能力大于申报最大调节能力的30%。`},
        ]
        let contentStr = content.map(item => `${item.value}`).join('<br>')
        let cols = [{title: '指标依据', content: contentStr}]
        // tables.push(cols)
      }
    }
    // 响应速度 标准公式 与 计算方式
    if(state.active.type != 'comm_1' && state.active.type != 'comm_2' && state.active?.attr?.scene != 'alleviating_heavy_overload') {
      let content = ''
      // content += `【标准公式】<br>`
      // content += `t_up = t_2 − t_1<br>`
      // content += `t_up —— 被测试虚拟电厂按照从P_1,targ到P_2,targ方向完成一次向上的调节<br>`
      // content += `t_1 —— 记录被测试虚拟电厂功率首次高于并在调节过程中始终高于P_1,targ的10%的时刻<br>`
      // content += `t_2 —— 记录被测试虚拟电厂的功率首次达到并维持在目标功率的90%的时刻<br>`
      content += `【计算方式】响应达标时间 - 控制开始时间<br>`
      content += `控制开始时间：${!proxy.isNull(state.active.res.start) ? proxy.parseTime(state.active.res.start) : '-'}<br>`
      content += `响应达标时间：${!proxy.isNull(state.active.res.end) ? proxy.parseTime(state.active.res.end) : '-'}<br>`
      content += `计算结果：${!proxy.isNull(state.active.res.average) ? state.active.res.average + 's' : '-'}`
      let cols = [{title: '响应速度', content: content}]
      tables.push(cols)
    }
    // 响应速率 标准公式 与 计算方式
    if(state.active.type != 'comm_1' && state.active.type != 'comm_2' && state.active?.attr?.scene != 'alleviating_heavy_overload') {
      let content = ''
      // content += `【标准公式】<br>`
      // content += `V_up = （P_2,targ − P_1,targ）/ t_up<br>`
      // content += `V_up —— 向上的调节速率<br>`
      // content += `t_up —— 被测试虚拟电厂按照从P_1,targ到P_2,targ方向完成一次向上的调节<br>`
      // content += `P_1,targ —— 向上调节速率测试时间段内的稳态目标功率值，较小功率<br>`
      // content += `P_2,targ —— 向上调节速率测试时间段内的稳态目标功率值，较大功率<br>`
      content += `【计算方式】（起始功率 - 首个达标功率）/ 响应时间<br>`
      content += `响应时间：${!proxy.isNull(state.active.res.average) ? state.active.res.average + 's' : '-'}<br>`
      content += `起始功率：${!proxy.isNull(state.active.res.initial) ? state.active.res.initial + 'kW' : '-'}<br>`
      content += `首个达标功率：${!proxy.isNull(state.active.res.arrival) ? state.active.res.arrival + 'kW' : '-'}<br>`
      content += `计算结果：${!proxy.isNull(state.active.res.acs) ? state.active.res.acs + 'kW/s' : '-'}`
      let cols = [{title: '响应速率', content: content}]
      tables.push(cols)
    }
    // 功率调节误差 标准公式 与 计算方式
    if(state.active.type != 'comm_1' && state.active.type != 'comm_2' && state.active?.attr?.scene != 'alleviating_heavy_overload') {
      let content = ''
      // content += `【标准公式】<br>`
      // content += `ε₁ = |（P_as,cap,targ − P_as,cap,av）/ P_as,cap,targ| × 100%<br>`
      // content += `P_as,cap,av —— 按给定目标调节容量运行时段内采样的各实际调节容量值的平均值<br>`
      // content += `P_as,cap(k) —— k时刻的实际调节容量<br>`
      // content += `N —— 满足目标调节容量要求时间段内测试仪器记录的功率值的总个数<br>`
      // content += `ε₁ —— 给定目标调节容量的调节精度<br>`
      content += `【计算方式】（（起始功率 - 平均调节功率）-（起始功率 - 目标功率））/（起始功率 - 目标功率）* 100<br>`
      content += `起始功率：${!proxy.isNull(state.active.res.initial) ? state.active.res.initial + 'kW' : '-'}<br>`
      content += `目标功率：${!proxy.isNull(state.active.res.target) ? state.active.res.target + 'kW' : '-'}<br>`
      content += `平均调节功率：${!proxy.isNull(state.active.res.avgpower) ? state.active.res.avgpower + 'kW' : '-'}<br>`
      content += `计算结果：${!proxy.isNull(state.active.res.accuracy) ? state.active.res.accuracy + '%' : '-'}`
      let cols = [{title: '功率调节误差', content: content}]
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
    // if(state.active.res){
    //   let col = [{title: '测试结论', content: state.form.info || '', type: 'info'}]
    //   tables.push(col)
    // }
  }

  const getDescription = async (chapters) => {
    // 通讯协议一致性
    let content = ``
    if (state.active.type == 'comm_1'){
      content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对终端开展专项测试，以平均响应时间、最大延时、总数据包数、数据完整度、成功传输数、失败传输数、丢包率为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发指令按照预定的频率与次数采集终端数据，验证终端通讯的一致性。`
    } else if (state.active.type.indexOf('comm') != -1){
      let title = ''
      if(state.active.type == 'comm_2'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对终端开展专项测试，以误差值、误差次数、结果判断、偏差原因为核心评价参数, 在指定调控时段内，通过虚拟电厂平台下发指令，由被测终端分解执行，根据被测资源目标值对比采样值，判断误差是否在可允许范围内，验证终端执行指令准确性。`
      } else if(state.active.type == 'comm_3'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对单终端资源开展专项测试，可进行削峰或填谷场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发指令，被测资源能按照预定的功率进行调节，验证被测资源对预定场景的响应能力与调节精度。`
      } else if(state.active.type == 'comm_4'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下对单终端资源组合开展专项测试，可进行削峰、填谷、缓解重过载、需求响应场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发指令，被测资源能按照预定的功率进行调节，验证被测资源对预定场景的响应能力与调节精度。`
      } 
    } else if (state.active.type.indexOf('calc') != -1){
      let title = ''
      if(state.active.type == 'calc_1'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下调控算法开展专项测试，可选择削峰、填谷、缓解重过载、需求响应等多场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。通过部署及配置算法服务API接口，在既定调控时段内，由虚拟电厂平台下发目标调控功率，经由算法生成并分发调控指令，驱动各类资源完成功率调节，全面校验算法调控策略的实用性、准确性与运行稳定性。`
      } else if(state.active.type == 'calc_2'){
        content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下调控算法性能的抗干扰能力开展专项测试，可选择削峰、填谷、缓解重过载、需求响应等多场景测试，以响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内增加干扰，虚拟电厂平台通过算法下发调控指令，在调节过程中，通过施加算法干扰，测试在施加干扰情况下，检测结果是否与预期效果一致。`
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
    // 整体测试总结
    if(!proxy.isNull(state.actives)) {
      content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下参与电网调节的能力开展专项测试，以功率调节为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发调节指令，对目标功率的跟踪响应能力，各项测试需遵从规范进行测试。`
    }
    let base0 = { title: '测试内容', content: content}
    chapters.push(base0)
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
      const myChart = chartItem.myChart
      const option = myChart.getOption()
      // 保存原始颜色用于恢复
      const savedColors: any = { series: [], xAxis: [], yAxis: [], legend: [] }
      // 白底样式覆盖
      const whiteOverrides: any = { backgroundColor: '#FFFFFF', series: [], xAxis: [], yAxis: [], legend: [] }
      // series
      if (option.series) {
        option.series.forEach((serie: any) => {
          if (serie.type === 'line') {
            savedColors.series.push({
              labelColor: serie.label?.color,
              rich: serie.label?.rich ? JSON.parse(JSON.stringify(serie.label.rich)) : null
            })
            whiteOverrides.series.push({
              label: { color: '#333333', rich: { a: { color: '#333333' }, b: { color: '#FF4D4F' }, c: { color: '#DC1185' }, d: { color: '#E6A23C' } } }
            })
          } else {
            savedColors.series.push({})
            whiteOverrides.series.push({})
          }
        })
      }
      // xAxis
      if (option.xAxis) {
        option.xAxis.forEach((axis: any) => {
          savedColors.xAxis.push({
            axisLineColor: axis.axisLine?.lineStyle?.color,
            axisLabelColor: axis.axisLabel?.color,
            splitLineColor: axis.splitLine?.lineStyle?.color
          })
          whiteOverrides.xAxis.push({
            axisLine: { lineStyle: { color: '#999999' } },
            axisLabel: { color: '#666666' },
            splitLine: { lineStyle: { color: '#E0E0E0' } }
          })
        })
      }
      // yAxis
      if (option.yAxis) {
        option.yAxis.forEach((axis: any) => {
          savedColors.yAxis.push({
            axisLineColor: axis.axisLine?.lineStyle?.color,
            axisLabelColor: axis.axisLabel?.color,
            splitLineColor: axis.splitLine?.lineStyle?.color
          })
          whiteOverrides.yAxis.push({
            axisLine: { lineStyle: { color: '#999999' } },
            axisLabel: { color: '#666666' },
            splitLine: { lineStyle: { color: '#E0E0E0' } }
          })
        })
      }
      // legend
      if (option.legend) {
        option.legend.forEach((leg: any) => {
          savedColors.legend.push({ textStyleColor: leg.textStyle?.color })
          whiteOverrides.legend.push({ textStyle: { color: '#333333' } })
        })
      }
      // 隐藏图表DOM，避免白底样式切换时闪烁
      const dom = myChart.getDom()
      const originalVisibility = dom.style.visibility
      dom.style.visibility = 'hidden'
      // 应用白底样式
      myChart.setOption(whiteOverrides)
      
      return new Promise<string>((resolve) => {
        setTimeout(() => {
          const base64 = myChart.getDataURL({
            type: 'png',
            pixelRatio: 2,
            backgroundColor: '#FFFFFF'
          })
          // 恢复原始样式
          const restoreOption: any = { backgroundColor: 'transparent', series: [], xAxis: [], yAxis: [], legend: [] }
          if (option.series) {
            option.series.forEach((_: any, i: number) => {
              const s = savedColors.series[i]
              const restore: any = {}
              if (s.labelColor) restore.label = { color: s.labelColor }
              if (s.rich) restore.label = { ...restore.label, rich: s.rich }
              restoreOption.series.push(restore)
            })
          }
          if (option.xAxis) {
            option.xAxis.forEach((_: any, i: number) => {
              const s = savedColors.xAxis[i]
              restoreOption.xAxis.push({
                axisLine: { lineStyle: { color: s.axisLineColor } },
                axisLabel: { color: s.axisLabelColor },
                splitLine: { lineStyle: { color: s.splitLineColor } }
              })
            })
          }
          if (option.yAxis) {
            option.yAxis.forEach((_: any, i: number) => {
              const s = savedColors.yAxis[i]
              restoreOption.yAxis.push({
                axisLine: { lineStyle: { color: s.axisLineColor } },
                axisLabel: { color: s.axisLabelColor },
                splitLine: { lineStyle: { color: s.splitLineColor } }
              })
            })
          }
          if (option.legend) {
            option.legend.forEach((_: any, i: number) => {
              restoreOption.legend.push({ textStyle: { color: savedColors.legend[i].textStyleColor } })
            })
          }
          myChart.setOption(restoreOption)
          // 恢复DOM可见性
          dom.style.visibility = originalVisibility
          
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
            ctx.fillStyle = '#FFFFFF'
            ctx.fillRect(0, 0, canvas.width, canvas.height)
            ctx.drawImage(img, padding, padding)
            resolve(canvas.toDataURL('image/png'))
          }
          img.onerror = () => resolve(base64)
          img.src = base64
        }, 200)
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
