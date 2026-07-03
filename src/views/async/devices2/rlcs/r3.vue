<template>
  <div class="layout-col hidden">
    <!-- 标题 -->
    <aa-title title="整体统计情况"><template #right-content></template></aa-title>
    <!-- 内容 -->
    <div class="layout-row">
        <div class="flex2 hh100 flex-ss warp ba1 p10 i15">
            <div class="ww hh50 p8">
                <div class="ww100 hh100 p2 rad2 bgi16">
                    <div class="layout-row octagon">
                        <div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
                            <span class="pt5 pb5">总数量<span></span></span>
                            <span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.sum?publicStore._public.homeInfo.sum:'0'}}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ww hh50 p8">
                <div class="ww100 hh100 p2 rad2 bgi16">
                    <div class="layout-row octagon">
                        <div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
                            <span class="pt5 pb5">通信正常<span></span></span>
                            <span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.offline0?publicStore._public.homeInfo.offline0:'0'}}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ww hh50 p8">
                <div class="ww100 hh100 p2 rad2 bgi16">
                    <div class="layout-row octagon">
                        <div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
                            <span class="pt5 pb5">通信异常<span></span></span>
                            <span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.sum&&publicStore._public.homeInfo.offline0?publicStore._public.homeInfo.sum-publicStore._public.homeInfo.offline0:'0'}}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ww hh50 p8">
                <div class="ww100 hh100 p2 rad2 bgi16">
                    <div class="layout-row octagon">
                        <div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
                            <span class="pt5 pb5">通信故障<span></span></span>
                            <span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.sum&&publicStore._public.homeInfo.offline0&&publicStore._public.homeInfo.offline1?
                                            publicStore._public.homeInfo.sum - publicStore._public.homeInfo.offline0 - publicStore._public.homeInfo.offline1:'0'}}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ww hh50 p8">
                <div class="ww100 hh100 p2 rad2 bgi16">
                    <div class="layout-row octagon">
                        <div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
                            <span class="pt5 pb5">风机开启<span></span></span>
                            <span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.fanStatus1?publicStore._public.homeInfo.fanStatus1:'0'}}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div class="ww hh50 p8">
                <div class="ww100 hh100 p2 rad2 bgi16">
                    <div class="layout-row octagon">
                        <div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
                            <span class="pt5 pb5">负载开启<span></span></span>
                            <span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.loadStatus1?publicStore._public.homeInfo.loadStatus1:'0'}}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- 底部 -->
    <aa-foot></aa-foot>
  </div>
</template>

<script lang="ts" setup>
  const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
	const configStore = proxy.configStore()
  const dictStore = proxy.dictStore()
  const state = reactive({
	  ...publicStore.$state,
  })
  const defaultProps = {
    children: 'children',
    label: 'station_name',
  }
  let treeRef = $ref()

  const changeSelect = async(val) => {
		let node = proxy.findNode(publicStore._public.tree?publicStore._public.tree:[], (node) => { return node[state.key] == val })
		if(node) publicStore.active = Object.assign({}, node)
  }

</script>
 
<style scoped lang="scss">
:deep(.el-carousel__container){
	height: 100%;
}
:deep(.el-carousel__arrow){
	background: rgba(28,128,245,0.2);
}
.ww { width: 33.3%;}
.hh { height: 33.3%;}
</style>
