<template>
    <div class="layout-col" style="overflow: visible;">
        <!-- 标题 -->
        <aa-title title="当日总功率趋势">
            <template #right-content>
                <div class="ww100 flex-ec ml20">
                    <!-- <span class="plr10">时间</span>
                    <span class="w50x8">
                    <el-date-picker style="width:100%;" v-model="state.datetime" format="YYYY-MM-DD HH:mm:ss" value-format="YYYY-MM-DD HH:mm:ss"
                        type="datetimerange" range-separator="-" start-placeholder="开始时间" end-placeholder="结束时间" />
                    </span> -->
                </div>
            </template>
        </aa-title>
        <!-- 图表 -->
        <div class="layout-col ba1" style="overflow: visible;">
            <div class="flex1 hh100 flex-col ptb10 pl10 pr20">
                <div class="hh100 ww100" id="Line_DevicesPower"></div>
            </div>
        </div>
        <!-- 底部 -->
        <aa-foot></aa-foot>
    </div>
</template>

<script setup lang="ts">
    import ec from "@/utils/chart";
    const { drawChart } = ec();
    const { proxy }: any = getCurrentInstance();
    const publicStore = proxy.publicStore();
    const state = reactive({
        ...publicStore.$state,
        content: [
        { width: 'w70',   show: true, align: 'center', key: '*', name: '序号' },
        { width: 'w50x3', show: true, align: 'left', key: 'name', name: '名称' },
        { width: 'flex1', show: true, align: 'right', key: 'Total_Power', name: '功率' }, 
        ],
    })

    watch(() => publicStore._public.DevicesPower, async(val, old) => {
        if(proxy.isNull(val)) return
        if(JSON.stringify(val) == JSON.stringify(old)) return
        await nextTick();
        setChart(val);
    }, { immediate: false, deep: true });

    const setChart = async(data) => {
        let chart = 'Linee'
        let id = 'Line_DevicesPower'
        let attr = {
            min: 0, 
            // max: 100,
            extent: 4, 
            colorList: [{color: '#60E7FF', start: 'rgba(96, 231, 255, 1)', end: 'rgba(96, 231, 255, 0)'}],
            legendArr: [],
            legendShow: false,
            labelShow: false,
            areaShow: true,
            y_name: 'kW',
            tool_dw: '', 
            tool_name_x: '日期：', 
            tool_name_y: '数值：', 
        }
        let datas = []
        let series = {data: []}
        series = data.map(v => {
        datas = [...datas, ...v.data]
        attr.legendArr.push(v.name)
        if(v.data.length>20) attr.symbol = true
        let data = [...new Map(v.data.map(item => [item[0], item])).values()]
        return {data}
        })
        let xAxis = []
        let tempDatas = datas.sort((a, b) => a[2] - b[2])
        tempDatas.forEach(v => {
        let x = xAxis.find(a=>a == v[0])
        if(!x) xAxis.push(v[0])
        if(v[1] < 0) delete attr.min
        })
		let today = proxy.getToday()
		const start = proxy.parseTime(today.start, '{m}-{d} {h}:{i}:{s}')
		const end = proxy.parseTime(today.end, '{m}-{d} {h}:{i}:{s}')
		xAxis.unshift(start)
		if(!proxy.isNull(xAxis) && xAxis.length == 1) {
			xAxis.push(end)
			attr.max = 10
		}
		drawChart(chart, id, attr, {series: series, xAxis: {data: xAxis}}, {});
    }

    const handleClick = async(remark, val) => {
        if(remark == 'add' || remark == 'upd'){
        val.bayNum = publicStore.active.bayNum
        addRef.onVisable(val)
        }
        if(remark == 'del'){
        addRef.del(val)
        }
    }
</script>