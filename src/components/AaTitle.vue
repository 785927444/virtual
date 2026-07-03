<template>
  <div class="ww100 flex-col relative">
    <img v-if="titlebg" class="absolute t18 z1 w50x3 h50"  src="@/assets/imgs/title-bg.png" />
    <div class="ww100 flex-ss hidden">
      <img class="h7 w50x4" src="@/assets/imgs/title-l.png" />
      <div class="flex1 flex-ss hidden"><img class="h7 ww100" src="@/assets/imgs/title-c.png" /></div>
      <img class="h7 w50x5" src="@/assets/imgs/title-r.png" />
    </div>
    <div class="ww100 hh100 flex-sc pl20 pr5 ba1 hh">
      <span class="fontStyle f15">{{ title }}</span>
      <div class="flex-ec flex1">
        <slot name="right-content"></slot>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
  const props = defineProps({
    title: {
      type: String,
      default: ''
    },
    titlebg: {
      type: Boolean,
      default: true
    }
  })
</script>

<style scoped lang="scss">
.hh{height: 40px !important;}
</style>
