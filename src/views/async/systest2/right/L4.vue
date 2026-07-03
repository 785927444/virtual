<template>
	<div class="ww100 flex-col bo-i16-1">
		<!-- 标题 -->
		<div class="ww100 flex-sc h40 plr10" style="background: rgba(7, 55, 100, 0.7)">
      <div class="fontStyle">步骤四：干扰配置</div>
      <div class="flex1 flex-ec i7 cursor" style="display: flex;" @click.stop="addInterfere" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr) && !isNull(publicStore.active.attr.childs)">
        <span class="cursor bo-i7-1 i7 rad100 p2 w13 h13 flex-cc"><i-ep-plus /></span>
        <span class="ml5 mr5">干扰项</span>
      </div>
		</div>
    <aa-foot></aa-foot>
    <div class="ww100 flex-col hidden" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr)">
      <div class="ww100" v-if="!isNull(publicStore.active.attr.childs)">
        <div class="ww100 flex-col hidden" v-if="!isNull(publicStore.active.attr.interfere)">
          <div class="flex-ss ww100" :class="i%2 == 1?'bgi23':'bgi18'" v-for="(v, i) in publicStore.active.attr.interfere" :key="i">
            <div class="flex2 flex-col hidden">
              <div class="ww100 flex-sc p15">
                <span class="w50x3">调控开始后</span>
                <el-input class="ww100" v-model="v.interferesec" placeholder="请输入">
                  <template #append>
                    <span>秒</span>
                  </template>
                </el-input>
                <span class="w50x2 ml10">执行</span>
              </div>
            </div>
            <div class="flex5 flex-col hidden bol-i16-1">
              <div class="ww100 flex-col p15">
                <div class="ww100 flex-sc">
                  <div class="w100 ptb6 bgi1 rad3 cursor tc mr15" @click.stop="state.isFalse = !state.isFalse; state.item = v; state.childs = JSON.parse(JSON.stringify(publicStore.active.attr.childs))">选择干扰设备</div>
                  <div class="w100 ptb6 bgi8 rad3 cursor tc mr15" @click.stop="delInterfere(v, i)">删除干扰项</div>
                </div>
                <div class="ww100 bo-i16-1 mt10" v-if="!isNull(v.interferetimeinfo)">
                  <div class="ww100 flex-sc p6" style="background: rgba(0, 216, 255, 0.3);">
                    <span class="flex4">设备名称</span>
                    <span class="flex3">控制属性</span>
                    <span class="flex2">控制值</span>
                    <span class="flex1 tr pr10">操作</span>
                  </div>
                  <div class="ptb5 ww100 hh100 flex-col maxHeight">
                    <div class="ww100 flex-sc plr6 ptb5" v-for="(vv, ii) in v.interferetimeinfo" :key="ii">
                      <div class="flex4 flex-sc pr10">
                        <span>{{ vv.sensor_name }}</span>
                      </div>
                      <div class="flex3 flex-sc pr10">
                        <span class="ww100" v-if="publicStore._public.templateControls">
                          <el-select class="ww100" v-model="vv.code" placeholder="控制点" clearable filterable @change="handleChange(vv)">
                            <el-option v-for="sel in !isNull(publicStore._public.templateControls)? publicStore._public.templateControls.filter(a=>a.sensor_type == vv.type) : []" :key="sel['code']" :value="sel['code']" :label="sel['name']" />
                          </el-select> 
                        </span>
                      </div>
                      <div class="flex2 flex-sc pr10">
                        <span class="ww100">
                          <el-input v-model="vv.action" placeholder="请输入" />
                        </span>
                      </div>
                      <div class="flex1 flex-ec pr10 cursor" @click.stop="v.interferetimeinfo.splice(ii, 1)">
                        <span class="i8">删除</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-else class="flex-cc p15">请配置干扰项</div>
      </div>
      <div v-else class="flex-cc p15">请选择资源</div>
    </div>
    <!-- 选择干扰设备 -->
    <el-dialog v-model="state.isFalse" title="选择干扰设备" :draggable="true" width="50%">
      <div class="layout-col white" v-if="!isNull(publicStore.active) && !isNull(publicStore.active.attr) && !isNull(publicStore._public)">
        <!-- 标题 -->
        <div class="ww100 flex-sc h40 plr10 bgi22">
          <div class="white" @click="tabss">可选资源</div>
          <div class="flex1 flex-ec"></div>
        </div>
        <!-- 内容 -->
         <div class="layout-col">
          <div class="layout-col overlay maxHeight2" v-if="!isNull(state.childs)">
            <div class="p5" :class="i%2 == 1?'bgi23':'bgi18'" v-for="(v, i) in state.childs" :key="i">
              <div class="ww100 flex-col">
                <!-- <div>终端：{{ find(publicStore._public.terminals, ['id', item.terminal], 'name') }}</div> -->
                <div class="p5 flex-sc">设备类型：
                  <span v-if="publicStore._public.deviceTypes">{{ find(publicStore._public.deviceTypes, ['type', v.type], 'name') }}</span>
                  <span class="tr flex1">可选：{{ !isNull(v.items)?v.items.length:0 }}个</span>
                </div>
                <div class="p5 flex-ss">
                  <div>可选设备：</div>
                  <div v-if="!isNull(v.items) && !isNull(publicStore._public.devices)" class="flex1 flex-sc warp hidden">
                    <div class="ww49 mml1 mb5 flex-sc rad2 h30 lh30 pl10 f12 cursor" @click.stop="vv.checked = !vv.checked" style="background: rgba(0, 216, 255, 0.3)" v-for="(vv, ii) in !isNull(v.items)?v.items:[]" :key="ii">
                      <span class="flex1 line1">
                        {{ find(publicStore._public.devices, ['id', vv.sensor_id], 'name') }}
                      </span>
                      <span class="bga plr10" :class="vv.checked?'bgi5':'bgi2'">{{ vv.checked?'取消':'选择' }}</span>
                    </div>
                  </div>
                  <div class="w50x4 i15" v-else>无</div>
                </div>
              </div>
            </div>
          </div>
          <div class="ww100 hh100 flex-cc" v-else>请选择设备</div>
         </div>
      </div>
      <div class="ww100 flex-ec mt15 white pr15 pb15">
        <div class="rad4 ptb10 plr25 tc ml20 cursor bgc" @click.stop="state.isFalse=!state.isFalse">取 消</div>
        <div class="rad4 ptb10 plr25 tc ml20 cursor bgi1" @click.stop="addInterferetimeinfo(state.item)">确 定</div>
      </div>
    </el-dialog>
	</div>
</template>

<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
	const configStore = proxy.configStore()
	const publicStore = proxy.publicStore()
  let frontRefs = $ref()
	const state = reactive({
		...publicStore.$state,
	})

	onMounted(async() => {
    if(!proxy.isNull(publicStore.active)){
      console.log(publicStore.active)
    }
	})

  watch(() => publicStore.active.attr.childs, (val, old) => {
    if(proxy.isNull(publicStore.active)) return
    if(proxy.isNull(publicStore.active.attr)) return
    if(proxy.isNull(publicStore.active.attr.childs)) state.childs = []
    if(proxy.isNull(publicStore.active.attr.childs) && !proxy.isNull(publicStore.active.attr.interfere)) return  publicStore.active.attr.interfere = []
    state.childs = JSON.parse(JSON.stringify(publicStore.active.attr.childs))
  }, { immediate: false, deep: true })

  const addInterfere = () => {
    if(proxy.isNull(publicStore.active)) return
    if(proxy.isNull(publicStore.active.attr)) return
    if(proxy.isNull(publicStore.active.attr.childs)) return
    if(proxy.isNull(publicStore.active.attr.interfere)) publicStore.active.attr.interfere = []
    let item = 	{interferetime: "",	interferesec: "", interferetimeinfo:[]}
    publicStore.active.attr.interfere.push(item)
  }

  const addInterferetimeinfo = (val) => {
    if(proxy.isNull(publicStore.active)) return
    if(proxy.isNull(publicStore.active.attr)) return
    if(proxy.isNull(publicStore.active.attr.childs)) return
    if(proxy.isNull(publicStore.active.attr.interfere)) return
    if(proxy.isNull(val.interferetimeinfo)) val.interferetimeinfo = []
    let checked = []
    state.childs.forEach((v, i) => {
      if(v.items) {
        v.items.forEach((vv, ii) => {
          if(vv.checked) {
            let exist = val.interferetimeinfo.find((a) => a.sensor_id == vv.sensor_id)
            if(!exist){
              let sensor = publicStore._public.devices.find(b=>b.id == vv.sensor_id)
              let sensor_name = sensor? sensor.name : vv.sensor_id
              let item = {sensor_id: vv.sensor_id, sensor_name: sensor_name, type: v.type, code: '', action: ''}
              checked.push(item)
            }
          }
        })
      }
    })
    if(!proxy.isNull(checked)) val.interferetimeinfo = [...val.interferetimeinfo, ...checked]
    state.isFalse = !state.isFalse
  }

  const delInterfere = (v, i) => {
    if(proxy.isNull(publicStore.active)) return
    if(proxy.isNull(publicStore.active.attr)) return
    if(proxy.isNull(publicStore.active.attr.childs)) return
    if(proxy.isNull(publicStore.active.attr.interfere)) return
    ElMessageBox.confirm('是否确定删除干扰项?', '删除提示', {confirmButtonText: '确定', cancelButtonText: '关闭', type: 'error'}).then(() => {
      publicStore.active.attr.interfere.splice(i, 1)
    })
  }

  const handleChange = (val) => {
    if(proxy.isNull(publicStore.active)) return
    if(proxy.isNull(publicStore.active.attr)) return
    if(proxy.isNull(publicStore.active.attr.childs)) return
    if(proxy.isNull(publicStore.active.attr.interfere)) return
    if(proxy.isNull(val.code)) return
    if(!proxy.isNull(val.code)){
      let control = publicStore._public.templateControls.find(a=>a.code == val.code)
      val.code_name = control? control.name : val.code
    }
  }
</script>

<style lang="scss" scoped>
:deep(.el-dialog__body){
  padding: 0 !important;
}
.maxHeight{
  // min-height: 80px;
  max-height: 300px;
  overflow: overlay;
}
.maxHeight2{
  max-height: 500px;
  overflow: overlay;
}
.triangle::after {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 20px; /* 10px * √2 ≈ 14.14px，取稍大值确保覆盖 */
  height: 20px;
  background-color: #0A87C1;
  transform: rotate(0deg);
  transform-origin: 100% 0;
  clip-path: polygon(100% 0, 100% 100%, 0 0);
  box-sizing: border-box;
}
</style>
