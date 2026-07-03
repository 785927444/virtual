<template>
  <div class="layout-col">
		<!-- 标题 -->
		<aa-title title="整体统计情况"><template #right-content></template></aa-title>
		<!-- 内容 -->
		<div class="layout-row">
			<div class="flex2 hh100 flex-ss warp ba1 p15 i15">
				<div class="ww50 hh25 p8">
					<div class="ww100 hh100 p2 rad2 bgi16">
						<div class="layout-row octagon">
							<div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
									<span class="pt5 pb5">充电桩数量<span></span></span>
									<span class="pb5 f16 fw white">{{!isNull(publicStore._public.sensorNodes)?publicStore._public.sensorNodes.length:'0'}}</span>
							</div>
						</div>
					</div>
			  </div>
				<div class="ww50 hh25 p8">
					<div class="ww100 hh100 p2 rad2 bgi16">
						<div class="layout-row octagon">
							<div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
									<span class="pt5 pb5">充电枪数量<span></span></span>
									<span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.sum?publicStore._public.homeInfo.sum:'0'}}</span>
							</div>
						</div>
					</div>
			  </div>
				<div class="ww50 hh25 p8">
					<div class="ww100 hh100 p2 rad2 bgi16">
						<div class="layout-row octagon">
							<div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
									<span class="pt5 pb5">充电枪闲置数<span></span></span>
									<span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.status0?publicStore._public.homeInfo.status0:'0'}}</span>
							</div>
						</div>
					</div>
			  </div>
				<div class="ww50 hh25 p8">
					<div class="ww100 hh100 p2 rad2 bgi16">
						<div class="layout-row octagon">
							<div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
									<span class="pt5 pb5">正准备开始充电<span></span></span>
									<span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.status1?publicStore._public.homeInfo.status1:'0'}}</span>
							</div>
						</div>
					</div>
			  </div>
				<div class="ww50 hh25 p8">
					<div class="ww100 hh100 p2 rad2 bgi16">
						<div class="layout-row octagon">
							<div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
									<span class="pt5 pb5">充电进行中<span></span></span>
									<span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.status2?publicStore._public.homeInfo.status2:'0'}}</span>
							</div>
						</div>
					</div>
			  </div>
				<div class="ww50 hh25 p8">
					<div class="ww100 hh100 p2 rad2 bgi16">
						<div class="layout-row octagon">
							<div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
									<span class="pt5 pb5">充电结束<span></span></span>
									<span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.status3?publicStore._public.homeInfo.status3:'0'}}</span>
							</div>
						</div>
					</div>
			  </div>
				<div class="ww50 hh25 p8">
					<div class="ww100 hh100 p2 rad2 bgi16">
						<div class="layout-row octagon">
							<div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
									<span class="pt5 pb5">启动失败<span></span></span>
									<span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.status4?publicStore._public.homeInfo.status4:'0'}}</span>
							</div>
						</div>
					</div>
			  </div>
				<div class="ww50 hh25 p8">
					<div class="ww100 hh100 p2 rad2 bgi16">
						<div class="layout-row octagon">
							<div class="flex-col-cc flex-sc bgbox11 plr5 ptb5 ww100">
									<span class="pt5 pb5">放电进行中<span></span></span>
									<span class="pb5 f16 fw white">{{!isNull(publicStore._public.homeInfo)&&publicStore._public.homeInfo.status5?publicStore._public.homeInfo.status5:'0'}}</span>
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

</script>
 
<style scoped lang="scss">

</style>
