<template>
  <el-dialog v-model="state.isFalse" title="测试数据导入（Excel文件）" :before-close="onVisable" :draggable="true" width="40%">
    <el-upload ref="upload" class="upload-demo" multiple action="/" :file-list="state.fileList" :on-change="fileChange" :on-success="uploadSuccess" :auto-upload="false" accept=".xls, .xlsx">
      <el-button type="primary">选取文件</el-button>
      <el-button :type="state.isTrue?'success':''" @click.stop="submitUpload">开始导入</el-button>
    </el-upload>
  </el-dialog>
</template>

<script lang="ts" setup>
  import { readExcel, readExcel2, excelDateToDate, checkFile } from '@/utils/excelTools'
  import api from '../api'
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  const state = reactive({
	  ...publicStore.$state,
    form: [],
    fileList: [],
    dataList: [],
    isStatus: '0',
    isMsg: '',
    addData: [],
    updData: [],
    errorList: [],
    showStatus: '0'
  })
  const props = defineProps({
    state: { 
      type: [Object, Array],
      default: ()=>{return {}}
    },
  })
  // const emit = defineEmits(['init'])

  const onVisable = async (val, type, fn) => {
    state.isFalse = !state.isFalse
    if(!state.isFalse) return
    state.isStatus = '0'
    state.isMsg = ''
    state.addData = []
    state.updData = []
    state.errorList = []
    state.showStatus = '0'
    state.fileList = []
    state.dataList = []
    state.isTrue = false
    state.ctx = val
    state.form = Object.assign({}, val)
    state.fn = fn
  }

  const fileChange = async(file, fileList) => {
    state.isStatus = '0'
    state.isMsg = ''
    state.addData = []
    state.updData = []
    state.errorList = []
    state.showStatus = '0'
    const isXls = /\.xls[x]*$/.test(file.name)
    if (!isXls) {
      state.isStatus = '2'
      state.isMsg = '上传文件只能是 .xls/.xlsx 格式!'
      return removeFile(file, fileList)
    }
    const isLt10M = file.size / 1024 / 1024  < 100;
    if (!isLt10M) {
      state.isStatus = '2'
      state.isMsg = '上传文件大小不能超过 100MB!'
      return removeFile(file, fileList)
    }
    for (const f of fileList) {
      if (f.name === file.name && f.uid !== file.uid) {
        state.isStatus = '2'
        state.isMsg = '该文件已在列表!'
        return removeFile(file, fileList)
      }
    }
    state.fileList = fileList
    let list = []
    // 过滤
    state.fileList.forEach(file=>{
      readExcel2(file).then((res)=>{
        list = [...list, ...res]
        state.dataList = [...list]
        state.isTrue = true
        return list
      })
    })
  }

  const removeFile = async(file, fileList) => {
    for (const i in fileList) {
      if (fileList[i].name === file.name && fileList[i].uid === file.uid) {
        fileList.splice(i, 1)
      }
    }
  }

  const dealExcelData = async(list) => {
    return new Promise((resolve,reject)=>{
      state.dataList = []
      list.forEach(v=>{
        v.forEach(vv=>{
          let model = {}
          state.form.content.forEach((vvv:any)=> {
            model[vvv.key] = vv[vvv.name] != null ? vv[vvv.name] + '' : ''
          })
          // Object.keys(vv).forEach((key:any)=> {
          //   let exist = state.form.content.find(a=>a.name == key)
          //   if(exist) model[exist.key] = vv[key]
          // })
          state.dataList.push(model)
        })
      })
      state.isTrue = true
      resolve()
    })
  }

  const uploadSuccess = (response, file, fileList) => {}

  const uploadError = (err, file, fileList) => {}

  const submitUpload = async() => {
    if (!state.isTrue) return ElNotification({ title: '提示', message: '导入失败', type: 'error' })
    ElNotification({ title: '提示', message: '导入成功', type: 'success' })
    state.fn(state.dataList)
    state.isFalse = !state.isFalse
  }


  defineExpose({
    onVisable
  })
</script>

<style lang="scss" scoped>
  :deep(.el-upload-list__item-file-name){
    color: #fff;
  }
  :deep(.el-icon--document){
    color: #fff;
  }
</style>

