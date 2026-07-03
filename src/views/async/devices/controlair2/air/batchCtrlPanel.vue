<template>
<div class="layout-row cw">
    <div class="flex1">
        <div class="h40 ww100 flex-sc relative mb10">
            <img class="hh100 ww100" src="@/assets/imgs/sub-title.png" />
            <div class="ww100 hh100 flex-sc absolute ">
                <span class="fw flex1 ptb5 pl40">选择空调</span>
            </div>
        </div>
        <div class="flex1 dtrans">
            <el-transfer
                v-model="state.selAirs"
                filterable
                :titles="['空调', '批量控制的空调']"
                filter-placeholder="请输入内容"
                :data="state.airList"
            />
        </div>
    </div>
    <div class="flex1 ml35 ba1 h640">
        <div class="h40 ww100 flex-sc relative mb10">
            <img class="hh100 ww100" src="@/assets/imgs/sub-title.png" />
            <div class="ww100 hh100 flex-sc absolute ">
                <span class="fw flex1 ptb5 pl40">控制面板</span>
            </div>
        </div>
        <div class="flex1 layout-col cw f14 pt20">
            <div class="flex1 flex-sc ww100">
                <div class="w70 pl15">开关：</div>
                <div>
                    <span class="ptb8 plr20 bglinex1 cosp">开</span>
                    <span class="ptb8 plr20 bg26509E cosp">关</span>
                </div>
            </div>
            <div class="flex2 flex-sc">
                <div class="w70 pl15">温度：</div>
                <div class="ww70">
                    <el-slider v-model="state.temp" :min="16" :max="30" :marks="state.tempData"/>
                    
                </div>
            </div>
            <div class="flex2 flex-sc">
                <div class="w70 pl15">模式：</div>
                <div class="ww70"><el-slider v-model="state.mode" show-stops :min="1" :max="5" :marks="state.modelData"/></div>
            </div>
            <div class="flex2 flex-sc">
                <div class="w70 pl15">风速：</div>
                <div class="ww70"><el-slider v-model="state.windy" show-stops :min="1" :max="5" :marks="state.windyData"/></div>
            </div>
            <div class="flex2"></div>
        </div>
    </div>
</div>
</template>
<script setup lang="ts">
const { proxy }: any = getCurrentInstance();
const publicStore = proxy.publicStore();
const emit = defineEmits(["close"])
const state = reactive({
    ...publicStore.$state,
    selAirs:[],
    airList:[
        {label:"AC360-172（设计部）",initial:"AC360-172",key:1},
        {label:"AC360-173（设计部）",initial:"AC360-173",key:2},
        {label:"AC360-174（设计部）",initial:"AC360-174",key:3},
        {label:"AC360-175（设计部）",initial:"AC360-175",key:4},
        {label:"AC360-176（设计部）",initial:"AC360-176",key:5},
        {label:"AC360-177（设计部）",initial:"AC360-177",key:6},
        {label:"AC360-178（设计部）",initial:"AC360-178",key:7},
    ],
    tempData:{
        16:'16°C',
        30:{
            style:{
                color:'#FF60E7'
            },
            label:"30℃"
        }
    },
    modelData:{
        1:"自动",
        2:"制冷",
        3:"除湿",
        4:"送风",
        5:"制热"
    },
    windyData:{
        1:"自动",
        2:"风向1",
        3:"风向2",
        4:"风向3",
        5:"风向4",
    },
    temp:16,
    mode:1,
    windy:1,
})
</script>
<style scoped>
.h640{
    height:640px
}
</style>