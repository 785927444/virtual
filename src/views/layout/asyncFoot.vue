<template>
  <div class="ww100 h60 absolute z10 b0 flex-cc">
    <!-- <div class="relative ww100">
      <img class="ww100 plr20 pb5" src="@/assets/imgs/foot-cebg.png"/>
    </div> -->
    <!-- 单站 -->
    <div class="ww100 hh100 flex-cc ptb10">
      <img class="w40 mr60" src="@/assets/imgs/left.png">
      <div class="cursor hh100 mlr10" @click="toPath('/home')">
        <img class="hh100" v-if="route.path == '/home'" src="@/assets/imgs/but-11.png">
        <img class="hh100" v-else src="@/assets/imgs/but-1.png">
      </div>
      <div class="cursor hh100 mlr10" @click="toPath('/devices2/photovoltaic')">
        <img class="hh100" v-if="route.path.indexOf('/devices2')!=-1"  src="@/assets/imgs/but-22.png">
        <img class="hh100" v-else src="@/assets/imgs/but-2.png">
      </div>
      <div class="cursor hh100 mlr10" @click="toPath('/systest2')">
        <img class="hh100" v-if="route.path == '/systest2'"  src="@/assets/imgs/but-33.png">
        <img class="hh100" v-else src="@/assets/imgs/but-3.png">
      </div>
      <div class="cursor hh100 mlr10" @click="toPath('/systestlog2')">
        <img class="hh100" v-if="route.path == '/systestlog2'" systest2 src="@/assets/imgs/but-44.png">
        <img class="hh100" v-else src="@/assets/imgs/but-4.png">
      </div>
      <img class="w40 ml60" src="@/assets/imgs/right.png">
    </div>
  </div>
</template>


<script lang="ts" setup>
	const { proxy }:any = getCurrentInstance()
  const publicStore = proxy.publicStore()
  const configStore = proxy.configStore()
  const route = useRoute()
  const state = reactive({
	  ...publicStore.$state,
  })
</script>

<style scoped lang="scss">

</style>
