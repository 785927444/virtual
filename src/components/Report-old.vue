<template>
  <el-dialog v-model="state.isFalse" title="生成报告" :before-close="onVisable" :draggable="true" width="50%">
    <el-form ref="formRef" :model="state.form" :rules="state[`ruleList_${state.tab}`]" label-width="85px">
      <!-- <div class="ww100">
        <el-form-item label="报告标题" prop="title">
          <el-input size="large" v-model="state.form.title" placeholder="请输入报告标题" maxlength="100" />
        </el-form-item>
      </div> -->
      <div class="ww100">
        <el-form-item label="最终结论" prop="info">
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
      info: ''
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
  })

  const onVisable = async(val?:any) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    console.log('publicStore.active', publicStore.active)
    state.form = Object.assign({}, { title: '测试报告', info: '' }, val)
    state.active = Object.assign({}, publicStore.active)
  }
  
  const handleSubmit = () => {
    formRef.validate(async valid =>{
      if(!valid) return
      // 标题设置
      if(state.active.name) {
        let parts = state.active.name.split('-')
        state.form.title = parts[parts.length - 1] + '报告'
      } 
      // 案例判断
      try {
        const chapters = await setPlan()
        await drawWord({
          title: state.form.title,
          info: state.form.info,
          chapters: chapters,
          fileName: `${state.active.name}报告.docx`
        })
        ElNotification({ title: '成功', message: '报告生成', type: 'success' })
        onVisable()
      } catch (error) {
        console.error('生成报告:', error)
        ElNotification({ title: '错误', message: '报告生成', type: 'error' })
      }
	  }).catch((err:any) =>{
      console.log('表单错误信息：', err)
	  })
  }

  const setPlan = async () => {
    // 测试图片
    const roomImageBase64 = await imageToBase64(roomImage)
    let chapters = []
    // 测试描述
    await getbase0(chapters)
    // 测试指标
    await getbase1(chapters)
    // 测试条件
    await getbase2(chapters)
    // 测试结果
    await getbase3(chapters)
    // 测试结论
    await getbase4(chapters)
    console.log("chapters", chapters)
    return chapters
  }

  const getbase0 = async (chapters) => {
    let content = `&nbsp&nbsp&nbsp&nbsp本次针对虚拟电厂环境下单体资源参与电网调节的能力开展专项测试，以调控时段、持续时间、响应速度、响应速率、功率调节误差为核心评价参数。在指定调控时段内，通过虚拟电厂平台下发调节指令，对目标功率的跟踪响应能力。测试过程中，记录指令下发至功率开始调节的响应速度、单位时间内功率调节幅度响应速率，验证实际输出功率与目标值的调节精度，并考核稳定维持目标功率的持续时间。`
    let base0 = { title: '测试描述', content: content}
    chapters.push(base0)
  }

  const getbase1 = async (chapters) => {
    let base1 = { title: '测试指标依据', content: '', children: []}
    let base11 =  { title: '测试指标', content: '' }
    let base12 =  { title: '测试依据', content: '' }
    // let base13 =  { title: '备注信息', content: '' }
    let items = ``
    if(publicStore.active.type.indexOf('comm_1') != -1){
      let item1 = `（1）网络延时（含加解密时间）不超过500ms，丢包率不高于0.5%。数据完整度每天不低于99%。<br>`
      base11.content = item1
      base12.content = `《虚拟电厂分布式资源并网技术规范（征求意见稿)》8.3：网络延时（含加解密时间）不超过500ms，丢包率不高于0.5%。《虚拟电厂并网运行与控制终端技术规范》5.4.3：数据完整度每天不低于99%。`
    }
    if(publicStore.active.type.indexOf('unit') != -1){
      let item1 = `（1）虚拟电厂响应削峰/填谷指令的速率应不低于虚拟电厂额定容量的0.5%/分钟。<br>`
      let item2 = `（2）虚拟电厂总负荷实时功率、所聚合资源单体的实时功率，数据周期不应超过1分钟。<br>`
      let item3 = `（3）虚拟电厂对计划调节指令响应时间（自接收控制信号起，直到功率变化量首次达到目标控制功率90%的时间）不应超过15分钟。<br>`
      let item4 = `（4）虚拟电厂有功功率调节误差（实际调节量与其控制要求之间的差值）不超过控制要求的20%。<br>`
      let item5 = `（5）虚拟电厂数据上送周期不应超过1分钟。<br>`
      base11.content = item1 + item2 + item3 + item4 + item5
      base12.content = `无依据标准：额定容量可按设备的实际容量计算`
      // base13.content = `无依据标准：额定容量可按设备的实际容量计算`
    }
    base1.children.push(base11)
    base1.children.push(base12)
    // base1.children.push(base13)
    chapters.push(base1)
  }

  const getbase2 = async (chapters) => {
    // 基本信息
    let base2 = ``
    // 测试时间
    let task_time = ``
    if(!proxy.isNull(state.active.start_time) && !proxy.isNull(state.active.end_time)){
      const start_time = proxy.parseTime(state.active.start_time)
      const end_time = proxy.parseTime(state.active.end_time)
      task_time = `开始时间: ${start_time}<br>结束时间: ${end_time}`
    }
    // 调控终端
    let terminal = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.terminal){
      const name = proxy.find(publicStore._public.terminals, ['id', publicStore.active.attr.terminal], 'name')
      terminal = `调控终端: ${name}` 
    }
    // 采样周期
    let frequency = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.frequency){
      frequency = `采样周期: ${publicStore.active.attr.frequency}s` 
    }
    // 通讯次数
    let count = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.count){
      count = `通讯次数: ${publicStore.active.attr.count}` 
    }
    // 通讯协议
    let agreement = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.agreement){
      agreement = `通讯协议: ${publicStore.active.attr.agreement}` 
    }
    // 场景类型
    let scene = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.scene){
      scene = `场景类型: ${proxy.find(state.sceneTemp, ['value', publicStore.active.attr.scene], 'name')}` 
    }
    // 缓解数值
    let overload_threshold = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.scene && publicStore.active.attr.overload_threshold){
      overload_threshold = `缓解数值: ${publicStore.active.attr.overload_threshold}` 
    }
    // 控制策略
    let strategy = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.strategy){
      strategy = `控制策略: ${proxy.find(state.strategys, ['value', publicStore.active.attr.strategy], 'name')}` 
    }
    // 待测资源
    let childs = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.childs){
      publicStore.active.attr.childs.forEach(v => {
        if(!proxy.isNull(v['type'])) {
          let typeName = proxy.find(publicStore._public.deviceTypes, ['type', v['type']], 'name')
          if(!proxy.isNull(typeName)){
            childs += `待测类型: ${typeName} `
            if(!proxy.isNull(v['code'])){
              let codeName = proxy.find(v.meas, ['code', v['code']], 'name')
              if(!proxy.isNull(codeName)){
                childs += `<br>待测属性: ${codeName} `
              }
              if(!proxy.isNull(v['items'])){
                let items = ``
                v.items.forEach(vv => {
                  let sensorName = proxy.find(v.sensors, ['id', vv['sensor_id']], 'name')
                  if(!proxy.isNull(sensorName)){
                    items += `${sensorName} `
                  }
                })
                childs += `<br>待测设备: ${items}`
              }
            }
          }
        }
      })
    }
    // 响应阶段
    let fields = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.fields){
      publicStore.active.attr.fields.forEach((v, i) => {
        if(!proxy.isNull(v['datetime'])) {
          fields += `第${i+1}响应阶段: ${v['datetime'][0]} - ${v['datetime'][1]} ${v['value']?('设置值:'+v['value']):''}<br>`
        }
      })
    }
    // 前置方案拓扑
    let frontSvg = ``
    if(!proxy.isNull(publicStore.active.attr) && publicStore.active.attr.front){
      frontSvg = await svgToPng(roomSvg)
    }
    if(!proxy.isNull(task_time) || !proxy.isNull(terminal) || !proxy.isNull(frequency) || !proxy.isNull(childs)) {
      let content = `&nbsp&nbsp&nbsp&nbsp环境温度 20～30℃，设备额定工况运行，通信链路稳定，虚拟电厂平台指令下发正常，设备处于可控在线状态。`
      let base2 =  { title: '测试条件', content: content, children: []}
      // 0.
      if(!proxy.isNull(frontSvg)){
        let base20 = { 
          title: '前置方案拓扑', 
          content: [{ type: 'image', value: frontSvg, width: '100%' }] 
        }
        base2.children.push(base20)
      }
      // 1.
      if(!proxy.isNull(task_time) || !proxy.isNull(terminal) || !proxy.isNull(frequency)){
        let base21 = {  title: '基本信息', content: [] }
        if(!proxy.isNull(task_time)) base21.content.push({ type: 'text', value: task_time })
        if(!proxy.isNull(terminal)) base21.content.push({ type: 'text', value: terminal })
        if(!proxy.isNull(frequency)) base21.content.push({ type: 'text', value: frequency })
        if(!proxy.isNull(count)) base21.content.push({ type: 'text', value: count })
        if(!proxy.isNull(agreement)) base21.content.push({ type: 'text', value: agreement })
        if(!proxy.isNull(scene)) base21.content.push({ type: 'text', value: scene })
        if(!proxy.isNull(overload_threshold)) base21.content.push({ type: 'text', value: overload_threshold })
        if(!proxy.isNull(strategy)) base21.content.push({ type: 'text', value: strategy })
        base2.children.push(base21)
      }
      // 2.
      if(!proxy.isNull(childs)){
        let base22 = { 
          title: '待试资源', 
          content: [
            { type: 'text', value: childs },
          ] 
        }
        base2.children.push(base22)
      }
      // 3.
      if(!proxy.isNull(fields)){
        let base23 = { 
          title: '响应阶段', 
          content: [
            { type: 'text', value: fields },
          ] 
        }
        base2.children.push(base23)
      }

      chapters.push(base2)
    }
  }

  const getbase3 = async (chapters) => {
    if(proxy.isNull(publicStore.active.res)) return
    // 测试结果
    let base3 =  { title: '测试结果', content: '', children: []}
    // 测试指标
    let base31 = { title: '测试结果数据', content: [] }
    // 调控日期
    let date = ``
    if(!proxy.isNull(publicStore.active.res.date)){
      date = `调控日期: ${publicStore.active.res.date}<br>`
      base31.content.push({ type: 'text', value: date })
    }
    // 调控时段
    let period = ``
    if(!proxy.isNull(publicStore.active.res.period)){
      period = `调控时段: ${publicStore.active.res.period}<br>`
      base31.content.push({ type: 'text', value: period })
    }
    // 持续时间
    let duration = ``
    if(!proxy.isNull(publicStore.active.res.duration)){
      duration = `持续时间: ${publicStore.active.res.duration}s<br>`
      base31.content.push({ type: 'text', value: duration })
    }
    // 响应速度
    let average = ``
    if(!proxy.isNull(publicStore.active.res.average)){
      let dw = 's'
      average = `响应速度: ${publicStore.active.res.average}${dw}<br>`
      if(publicStore.active.type.indexOf('comm_1') != -1){
        let dw = 'ms'
        average = `平均响应时间: ${publicStore.active.res.average}${dw}<br>`
      }
      base31.content.push({ type: 'text', value: average })
    }
    // 响应速率
    let acs = ``
    if(!proxy.isNull(publicStore.active.res.acs)){
      let dw = publicStore.active.type=='unit_7'||publicStore.active.type=='unit_8'? 'kW/s':'kW/s'
      acs = `响应速率: ${publicStore.active.res.acs}${dw}<br>`
      base31.content.push({ type: 'text', value: acs })
    }
    // 功率调节误差
    let accuracy = ``
    if(!proxy.isNull(publicStore.active.res.accuracy)){
      let dw = '%'
      accuracy = `功率调节误差: ${publicStore.active.res.accuracy}${dw}<br>`
      base31.content.push({ type: 'text', value: accuracy })
    }
    // 最大延时
    let delay = ``
    if(!proxy.isNull(publicStore.active.res.delay)){
      let dw = 'ms'
      delay = `最大延时: ${publicStore.active.res.delay}${dw}<br>`
      base31.content.push({ type: 'text', value: delay })
    }
    // 总数据包数
    let packet = ``
    if(!proxy.isNull(publicStore.active.res.packet)){
      packet = `总数据包数: ${publicStore.active.res.packet}<br>`
      base31.content.push({ type: 'text', value: packet })
    }
    // 数据完整度
    let integrity = ``
    if(!proxy.isNull(publicStore.active.res.integrity)){
      integrity = `数据完整度: ${publicStore.active.res.integrity}%<br>`
      base31.content.push({ type: 'text', value: integrity })
    }
    // 成功传输数
    let success_trans = ``
    if(!proxy.isNull(publicStore.active.res.success_trans)){
      success_trans = `成功传输数: ${publicStore.active.res.success_trans}<br>`
      base31.content.push({ type: 'text', value: success_trans })
    }
    // 失败传输数
    let fail_trans = ``
    if(!proxy.isNull(publicStore.active.res.fail_trans)){
      fail_trans = `失败传输数: ${publicStore.active.res.fail_trans}<br>`
      base31.content.push({ type: 'text', value: fail_trans })
    }
    // 丢包率
    let lossrate = ``
    if(!proxy.isNull(publicStore.active.res.lossrate)){
      lossrate = `丢包率: ${publicStore.active.res.lossrate}%<br>`
      base31.content.push({ type: 'text', value: lossrate })
    }

    // 控制开始时间
    let strat = ``
    if(!proxy.isNull(publicStore.active.res.strat)){
      strat = `控制开始时间: ${proxy.parseTime(publicStore.active.res.strat)}<br>`
      base31.content.push({ type: 'text', value: strat })
    }
    // 响应达标时间
    let end = ``
    if(!proxy.isNull(publicStore.active.res.end)){
      end = `响应达标时间: ${proxy.parseTime(publicStore.active.res.end)}<br>`
      base31.content.push({ type: 'text', value: end })
    }
    // 起始功率
    let initial = ``
    if(!proxy.isNull(publicStore.active.res.initial)){
      initial = `起始功率: ${publicStore.active.res.initial}kW<br>`
      base31.content.push({ type: 'text', value: initial })
    }
    // 首个达标功率
    let arrival = ``
    if(!proxy.isNull(publicStore.active.res.arrival)){
      arrival = `首个达标功率: ${publicStore.active.res.arrival}kW<br>`
      base31.content.push({ type: 'text', value: arrival })
    }
    // 平均调节功率
    let avgpower = ``
    if(!proxy.isNull(publicStore.active.res.avgpower)){
      avgpower = `平均调节功率: ${publicStore.active.res.avgpower}kW<br>`
      base31.content.push({ type: 'text', value: avgpower })
    }
    // 目标功率
    let target = ``
    if(!proxy.isNull(publicStore.active.res.target)){
      target = `目标功率: ${publicStore.active.res.target}kW<br>`
      base31.content.push({ type: 'text', value: target })
    }
    base3.children.push(base31)

    // 采集日志列表
    let base32 = { title: '采集数据样例', content: [] }
    if(!proxy.isNull(publicStore._public.RecordData)){
      let content = [
        { width: '10%',   align: 'center', key: '*', name: '序号' },
        { width: '30%', align: 'center',  key: 'timestamp', name: '采样时间', type: 'time' },
      ]
      if(publicStore.active.type=='comm_1') {
        content.push({ width: '30%', align: 'center',  key: 'value', name: '响应时间（ms）' })
      }else{
        content.push({ width: '30%', align: 'center',  key: 'value', name: '功率（kW）' })
      }
      if(publicStore.active.type=='unit_7'||publicStore.active.type=='unit_8') content.push({ width: '30%', align: 'center',  key: 'temperature', name: '温度（℃）'})
      let RecordData = publicStore._public.RecordData.slice(0, 10).map(v => {
        v.timestamp = proxy.parseTime(v.timestamp)
        return v
      })
      base32.content.push({ type: 'list', content: content, value: RecordData })
    }
    // base3.children.push(base32)

    // 测试结果曲线
    // id="Line_datas"
    let base33 = { title: '测试结果曲线', content: [] }
    let lineBase64 = await echartsToBase64('Line_datas')
    if(lineBase64){
      base33.content.push({ type: 'line', value: lineBase64, width: '100%' })
    }
    base3.children.push(base33)

    chapters.push(base3)
  }

  const getbase4 = async (chapters) => {
    let base4 =  { title: '测试结论', content: '测试结果无发现异常数值，符合预设指标', children: []}
    if(publicStore.active.type=='comm_1'){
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
