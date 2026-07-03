<template>
  <div class="topclass">
    <el-dialog v-model="state.isFalse" :title="title?title:'过程数据展示'" :before-close="onVisable" :draggable="true" width="70%">
      <div class="layout-col maxHeight i15 f16">
        <!-- 报文 -->
        <div class="layout-col overlay" v-if="state.remark == 'integrity'">
          <!-- <div class="middata-pre" v-html="formattedMiddata"></div> -->
         <pre class="middata-pre" v-html="formattedMiddata"></pre>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer mt20">
          <el-button size="large" type="info" class="i23 bg-white" @click="onVisable">取 消</el-button>
          <el-button size="large" type="info" class="white bgi22" @click.stop="handleSubmit()">导 出</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
  import api from '@/api'
  import { drawPdf, drawPdfValue } from '@/utils/exportPdf'
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  // const route = useRoute()
  let formRef = $ref()
  const state = reactive({
	  ...publicStore.$state,
  })
  const props = defineProps({
    title: {
      type: String,
      default: ()=>{return ''}
    },
  })

  // 打开关闭弹窗
  const onVisable = async(val?:any, remark?:string) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    state.form = Object.assign({}, val)
    state.remark = remark
  }

   // 导出
  const handleSubmit = async() => {
    if(state.remark == 'integrity') {
      if(publicStore.active.type == 'comm_2'){
        // 无需html2canvas 变成截图 即直接把内容放在pdf
        exportPdfValue(state.form.middata)
      }else{
        // 需html2canvas 变成截图 有样式
        exportPdf(formattedMiddata.value)
      }
    }
  }

  const exportPdf = async(val:any) => {
    const preEl = document.querySelector('.middata-pre')
    if (!preEl) {
      ElMessage.error('未找到报文内容元素')
      return
    }
    const pdfWidthMm = 190
    let title = `${state.form.name}_${state.form.attr.agreement}报文`
    await drawPdf({
      title: title,
      fileName: `${title}.pdf`
    }, preEl, pdfWidthMm)
  }

  const exportPdfValue = async(val:any) => {
    let title = `${state.form.name}_${state.form.attr.agreement}报文`
    await drawPdfValue({
      title: title,
      fileName: `${title}.pdf`
    }, val)
  }

  // 格式化 middata：去除 [receive] 前的空格，并添加颜色
  const formattedMiddata = computed(() => {
    if (!state.form.middata) return ''
    // 按行分割
    const lines = state.form.middata.split('\n')
    // 处理每一行
    const processedLines = lines.map(line => {
      // 去除 [receive] 行前面的空格（顶格显示）
      let processedLine = line.replace(/^\s+(\[receive\])/, '$1')
      
      // 替换 [send] 为带颜色的 span
      processedLine = processedLine.replace(/\[send\]/g, '<span class="log-send">[send]</span>')
      // 替换 [receive] 为带颜色的 span
      processedLine = processedLine.replace(/\[receive\]/g, '<span class="log-receive">[receive]</span>')
      
      return processedLine
    })
    // 用 <br> 连接各行
    return processedLines.join('<br>')
  })

  // 暴露给父组件
  defineExpose({
    onVisable
  })
</script>

<style lang="scss" scoped>
  :deep(input:-webkit-autofill) {
    -webkit-text-fill-color: #f5f5f5 !important;
  }
  :deep(.el-dialog__body){
    padding: 0 !important;
  }
  .maxHeight{
    max-height: 500px;
    min-height: 200px;
  }
  .middata-pre {
    margin: 0;
    padding: 16px;
    background-color: #F5F5F5;
    color: #2d2d2d;
    font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
    font-size: 16px;
    line-height: 1.8;
    overflow-x: auto;
    white-space: pre;
    tab-size: 4;
    :deep(.log-send) {
      color: #00f020;
      font-weight: 500;
    }
    :deep(.log-receive) {
      color: #e18c04;
      font-weight: 500;
    }
  }
</style>