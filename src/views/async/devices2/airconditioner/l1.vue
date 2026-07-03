<template>
  <div class="layout-col">
    <!-- 标题 -->
    <aa-title title="区域" :titlebg="false"><template #right-content></template></aa-title>
    <!-- 内容 -->
    <div class="layout-col">
      <div class="table-col ba1">
        <el-tree 
        class="ww100" 
        ref="treeRef" 
        :data="publicStore._public.tree?publicStore._public.tree:[]"
        :default-expand-all="true"
        :node-key="state.key" 
        :current-node-key="defaultId"
        :props="defaultProps"
        highlight-current    
        @node-click="handleNodeClick"
        empty-text="暂无数据">
          <template #default="{ node, data }">
            <span class="row">
              <div v-show="v.show" :class="v.width" :style="{textAlign: v.align}" v-for="(v, i) in state.content" :key="i">
                <span v-if="typeof(v.key) == 'object'" class="cursor mlr5" v-for="(vv, kk, ii) in v.key" :key="ii" 
                :class="((data['classify']==2&&kk!='add') || data['classify']==1 || (data['classify']!=2&&kk=='add') || state.auth[kk] == false)?'none':kk=='del'?'i8':'i21'" @click.stop="handleClick(kk, data)">{{vv}}</span>
                <span v-else-if="v.type == 'select'" :class="find(v.list, [v.value, data[v.key]], 'color')?find(v.list, [v.value, data[v.key]], 'color'):''">
                  {{find(v.list, [v.value, data[v.key]], v.label)}}
                </span>
                <!-- <span v-else-if="data.parent_id == 0" class="flex-sc">
                  <span class="flex1">{{data[v.key]}}</span>
                  <span style="color: #00D8FF !important;">全部</span>
                </span> -->
                <span v-else>{{isNull(data[v.key]) && v.key!=''? '/' : data[v.key]}}</span>
              </div>
            </span>
          </template>
        </el-tree>
      </div>
    </div>
    <!-- 底部 -->
    <aa-foot></aa-foot>
  </div>
</template>

<script lang="ts" setup>
  const { proxy }: any = getCurrentInstance();
  const publicStore = proxy.publicStore();
  const configStore = proxy.configStore();
  const state = reactive({
    ...publicStore.$state,
    content: [
      { width: 'flex1', show: true, align: 'start', key: 'station_name', name: '名称', type: 'icon2' }, 
    ],
  })
  const defaultProps = {
    children: 'children',
    label: 'station_name',
  }
  let treeRef = $ref()
  let defaultId = $ref()

  watch(() => publicStore.actIndex, async (val) => {
    if(proxy.isNull(val)) return
    handleNodeClick(val)
  },{ immediate: false, deep: true });

  const handleNodeClick = async(node, mark) => {
    defaultId = node[state.key]
    if(mark) treeRef.setCurrentKey(defaultId, true)
    publicStore.active = Object.assign({}, node)
  }

  const handleClick = (remark, val) => {
    if(remark == 'active'){
      publicStore.active = Object.assign({}, val)
    }
  }

  // 暴露给父组件
  defineExpose({
    handleNodeClick,
  })

</script>