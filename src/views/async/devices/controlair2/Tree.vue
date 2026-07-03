<template>
    <div class="layout-col flex1">
        <!-- 标题 -->
        <div class="h40 ww100 flex-sc relative mb5">
            <img class="hh100" src="@/assets/imgs/title2.png" />
            <div class="ww100 hh100 flex-sc absolute pl35">
                <span class="fw flex1 ptb5">区域</span>
                <div class="flex-ec flex1">
                </div>
            </div>
        </div>
        <!-- 内容 -->
        <div class="bs1 flex1 overlay">
            <el-tree 
            ref="treeRef" 
            node-key="id"
            :data="state.treeData" 
            :default-expand-all="true" 
            :props="defaultProps" 
            @check-change="handleCheckChange" 
            show-checkbox></el-tree>
        </div>
    </div>
</template>

<script lang="ts" setup>
    const { proxy }: any = getCurrentInstance();
    const publicStore = proxy.publicStore();
    const state = reactive({
        ...publicStore.$state,
        treeData:[]
    })
    const defaultProps = {
        children: 'children',
        label: 'station_name',
    }
    let treeRef = $ref()
    const handleCheckChange = (data: any, checked: boolean) =>  publicStore._public.checks = treeRef.getCheckedKeys(true)
    watch(() => publicStore._public.bays, async (val) => {
        if(proxy.isNull(val)) return
        await nextTick()
        publicStore._public.treeData = JSON.parse(JSON.stringify(publicStore._public.bays))
        state.treeData = publicStore._public.treeData.map(v => {
            v.children = []
            return v
        })
        publicStore._public.checks = [state.treeData[0].id]
        treeRef.setCheckedKeys(publicStore._public.checks, true)
    },{ immediate: false, deep: true });
</script>