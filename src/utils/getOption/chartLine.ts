  import * as echarts from 'echarts'
  import publicStore from '@/stores/publicStore'
  import dictStore from '@/stores/dictStore'
  import { isNull, newSize } from "@/utils/common"
  /* 
  参数
  id      dom节点
  data    数据
  params  可选参数
  attr    属性  
          最大值：  max: 0,           （空：取最大值）   
          最小值：  min: 0,           （空：取最大值负值）
          幅度值：  extent: 4         （空：默认4 min、max空有效）
          颜色列表: colorList: []     （空：默认）
          图例列表：legendArr: []     （空：默认）
          图例显隐：legendShow: false （空：隐藏）
          点值显隐：labelShow: false  （空：隐藏）
          面积显隐：areaShow: false   （空：隐藏）
          线上圆点：symbol：false     （空：圆点）
          y轴名称： y_name: '温度'    （空：无）
          窗单位：  tool_dw： '°C'    （空：无）
          窗x名称： tool_name_x '时间'（空：无）
          窗y名称： tool_name_y '值'  （空：无）
  */
  const colorLists = dictStore().colorLists
  const setOption = {
    Line(attr:any, data:any, pramas:any, pramas1:any){
      var extent = attr.extent?attr.extent:4
      var colorList = !isNull(attr.colorList)? attr.colorList : colorLists
      var legendArr = !isNull(attr.legendArr)?attr.legendArr:['']
      var seriesArr = []
      var visualMap = []
			for (var i = 0; i <= legendArr.length-1; i++) {
        let series = {
					name: legendArr[i],type: 'line',connectNulls:true,smooth: attr.smooth?false:true,sampling: 'none',large: true,animation: false,clip: true,showSymbol: true, symbolSize: attr.symbol? 4 : 4,
          itemStyle: {color:colorList[i].color},
          label: {show: attr.labelShow,position: 'top',color: '#1BFFDF',fontSize: newSize(12),fontWeight: 'bold', 
            rich:{ 
              a:{fontSize: newSize(12), padding: [0, 0, 8, 0]},
              b:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#FF4D4F'},
              c:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#DC1185'},
              d:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#FEC746'},
            },
					  // formatter: function(p) {
            //   if (p.value[2] == 'isAlarm') {
            //     return `${p.value[4]}`
            //   }else if (p.value[2] == 'offline') {
            //     if(p.value[1] == 0) return `在线`
            //     else if(p.value[1] == 1) return `{c|离线}`
            //     else return `{d|故障}`
            //   } else {
            //     if(p.value[3] == 0) return Math.floor((p.value[1]*100))/100
            //     if(p.value[3] == 1) return `{b|${Math.floor((p.value[1]*100))/100}}`
            //   }
            // }
					},
          yAxisIndex: attr.y_name2_i?(attr.y_name2_i == i? 1 : 0) : (attr.y_name2&&i==1? i : 0),
					data: [],
				}
        // console.log("series---", series)
        // if(!isNull(attr.symbol)) series.symbol = 'none'
        if(isNull(attr.visualMap)) series.lineStyle = {color:colorList[i].color, type: colorList[i].type?colorList[i].type:'solid'}
        if(attr.areaShow) series.areaStyle = {color: {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: colorList[i].start}, { offset: 1, color: colorList[i].end}], global: false}} 
        seriesArr.push(series)
			}
      if(!isNull(attr.visualMap)){
        visualMap = attr.visualMap.map(v => {
          let t = {pieces: [], top: 0, right: 0, itemHeight: 2, itemWidth: 20, textStyle: {color: '#FFFFFF', fontSize: newSize(12)},}
          v.pieces.forEach((vv,ii) => {
            let tt = {color: vv.color, label: vv.label}
            if(ii==0){
              tt.lte = vv.value[0]
            }else if(ii!=0&&ii==v.pieces.length-1){
              tt.gt = vv.value[0]
            }else{
              tt.gt = vv.value[0]
              tt.lte = vv.value[1]
            }
            t.pieces.push(tt)
          })
          return t
        })
      }
      let allShow = attr.allAxisShow===false?false:true;
			let grid = [{top: 30, bottom: '0', left: newSize(10), right: newSize(24), containLabel: true}]
			let tooltip = { show: true, backgroundColor:'rgba(0,0,0,0.5)', borderColor: '#6f8dcb', textStyle: {color: '#e4eaf7'}, trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#A7BFDC', type: 'dashed',  width: 1 }},
        formatter: function (p) {
          let result = ''
          p.forEach(item => {
            result += (attr.tool_name_x ? attr.tool_name_x : 'x：') + item.value[0] + '<br />' 
              + (attr.tool_name_y ? attr.tool_name_y : 'y：') 
              + (Math.floor((item.value[1] * 100)) / 100) 
              + ' ' + (attr.tool_dw ? attr.tool_dw : '') + '<br />'
          })
          return result
        }
      }
      // let tooltip = {show: true, backgroundColor:'rgba(0,0,0,0.5)', borderColor: '#ccc', borderWidth: 1, textStyle: {color: '#FFFFFF'}, trigger: 'item', 
			// formatter: function (p:any) { return (attr.tool_name_x?attr.tool_name_x:'x：') + p.value[0] + '<br />' + (attr.tool_name_y?attr.tool_name_y:'y：') + (Math.floor((p.value[1]*100))/100) + ' ' + (attr.tool_dw?attr.tool_dw:'')}}
      let legend = {show: attr.legendShow,data: legendArr,align:'left',x:attr.legendX?attr.legendX:'right',y: 'top',top: -2,icon: "roundRect",itemWidth: 18,itemHeight: 1,
				textStyle: {color: '#FFFFFF',rich: {a: {verticalAlign: 'middle'}},padding:[4,0,0,0]}}
			let dataZoom = [{type: 'inside',show : true,realtime: true,startValue: attr.zoomStart?attr.zoomStart:0,endValue: attr.zoomEnd?attr.zoomEnd:1000}]
			let xAxis = {
				type: 'category',
        boundaryGap: false,
 				//刻度线
        axisTick: {show: false},
				// 轴线
				axisLine: {lineStyle: {color: '#6f8dcb',fontSize: newSize(12)},show:true},
				// 分割线
				splitLine: {show: false,lineStyle: {color: '#6f8dcb'}},
				// 轴文字
				axisLabel: {color: '#6f8dcb',show: true,fontSize: newSize(12),formatter:function(value:any) {return value.replace(' ', '\n')}},
				z: 10
			}
      
      let yLineShow  = attr.yAxisShow===false?false:true;
			let yAxis = [{
				name: attr.y_name,
				type: 'value',
				min: attr.min == 0 || attr.min ? attr.min : (value) => {
          // 对于负值数据，确保min比数据最小值更小
          if (value.min < 0) {
            return Math.floor(value.min * 1.1); // 向下扩展10%
          }
          return 0; // 正值数据从0开始
        },
				max: attr.max == 0 || attr.max ? attr.max : (value) => {
          // 确保max比数据最大值更大
          const padding = Math.abs(value.max) * 0.1; // 10%的padding
          return Math.ceil(value.max + padding);
        },
        //刻度线
        axisTick: {show: false},
        // 轴线
				axisLine: {show: yLineShow,lineStyle: {color: '#6f8dcb'}},
        // 分割线
				splitLine: {show: !yLineShow,lineStyle: {color: '#939393'}},
        // 轴文字
				axisLabel: {color: '#6f8dcb',fontSize: newSize(12),formatter: '{value}'},
        // 基准线
        // markLine: attr.baseline !== undefined && attr.baseline !== null ? {
        //   silent: true,
        //   data: [{ yAxis: attr.baseline }],
        //   lineStyle: { color: '#FF4D4F', width: 2, type: 'dashed' },
        //   label: { show: false }
        // } : undefined
			}]
      // 双y轴
      if(attr.y_name2){
        let yAxis2 = {
          name: attr.y_name2,
          type: 'value',
          min: attr.min2==0||attr.min2?attr.min2:(value) => {
            // 对于负值数据，确保min比数据最小值更小
            if (value.min < 0) {
              return Math.floor(value.min * 1.1); // 向下扩展10%
            }
            return 0; // 正值数据从0开始
          },
          max: attr.max2==0||attr.max2?attr.max2:(value) => {
            // 确保max比数据最大值更大
            const padding = Math.abs(value.max) * 0.1; // 10%的padding
            return Math.ceil(value.max + padding);
          },
          //刻度线
          axisTick: {show: false},
          // 轴线
          axisLine: {show: yLineShow,lineStyle: {color: '#6f8dcb'}},
          // 分割线
          splitLine: {show: !yLineShow,lineStyle: {color: '#939393'}},
          // 轴文字
          axisLabel: {color: '#6f8dcb',fontSize: newSize(12),formatter: '{value}'}
        }
        yAxis.push(yAxis2)
      }
      if(!allShow){
       xAxis.axisLabel.formatter=()=>""
       yAxis.forEach(item=>{ item.show=false})
      }
			const option = {
				grid: grid,
				tooltip: tooltip,
				legend: legend,
				dataZoom: dataZoom,
        visualMap: visualMap,
				xAxis: xAxis,
				yAxis: yAxis,
				series: seriesArr
			};
			return option
		},
    Linee(attr:any, data:any, pramas:any, pramas1:any){
      var extent = attr.extent?attr.extent:4
      var colorList = !isNull(attr.colorList)? attr.colorList : colorLists
      var legendArr = !isNull(attr.legendArr)?attr.legendArr:['']
      var seriesArr = []
      var visualMap = []
      var colorArr = []
      for (var i = 0; i <= attr.legendArr.length-1; i++) {
        let series = {
					name: legendArr[i],type: 'line',connectNulls:true,smooth: attr.smooth?false:true,sampling: 'average',large: true,animation: false,clip: true,showSymbol: true, symbolSize: attr.symbol? 4 : 4, showAllSymbol: attr.symbol? false : 'auto',
          itemStyle: {color:colorList[i].color},
          label: {show: attr.labelShow,position: 'top',color: '#1BFFDF',fontSize: newSize(12),fontWeight: 'bold', 
            rich:{ 
              a:{fontSize: newSize(12), padding: [0, 0, 8, 0]},
              b:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#FF4D4F'},
              c:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#DC1185'},
              d:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#FEC746'},
            },
					  // formatter: function(p) {
            //   if (p.value[2] == 'isAlarm') {
            //     return `${p.value[4]}`
            //   }else if (p.value[2] == 'offline') {
            //     if(p.value[1] == 0) return `在线`
            //     else if(p.value[1] == 1) return `{c|离线}`
            //     else return `{d|故障}`
            //   } else {
            //     if(p.value[3] == 0) return Math.floor((p.value[1]*100))/100
            //     if(p.value[3] == 1) return `{b|${Math.floor((p.value[1]*100))/100}}`
            //   }
            // }
					},
          yAxisIndex: attr.y_name2_i?(attr.y_name2_i == i? 1 : 0) : (attr.y_name2&&i==1? i : 0),
					data: [],
          // 添加 markLine
          markLine: attr.markTimes ? {
            silent: false,
            symbol: ['none', 'circle'],
            // symbolSize: [12, 12],
            data: attr.markTimes.map(item => ({ 
              xAxis: item.time,
              lineStyle: {
                color: item.color || attr.markColor || '#00D8FF',
                width: item.width || attr.markWidth || 1,
                type: item.type || attr.markType || 'dashed'
              },
              label: {
                show: item.labelShow !== undefined ? item.labelShow : (attr.markLabelShow !== false),
                formatter: function() {
                  // 同时显示 name 和 value
                  if (item.name && item.value) {
                    return `${item.name}\n ${item.value}`
                  } else if (item.name) {
                    return item.name
                  } else if (item.value) {
                    return item.value
                  } else {
                    return item.time
                  }
                },
                position: 'top',
                offset: [0, 0],
                color: item.labelColor || '#00D8FF',
                fontSize: item.fontSize || 10,
                rotate: 0,
                align: 'center',
                verticalAlign: 'bottom',
                // lineHeight: 14,
                position: item.labelPosition || 'insideEndTop',
                // 关键：防止文字竖排
                rotate: 0,
                // 或者使用 formatter 返回数组
              },
              // ✅ 添加 tooltip 配置
              tooltip: {
                  show: true,
                  trigger: 'item',
                  borderColor: '#00D8FF',
                  textStyle: {
                    fontSize: newSize(14),
                  },
                  formatter: function(params) {
                    let result = ''
                    // console.log('params--',params)
                    if(!isNull(publicStore().active) && !isNull(publicStore().active.attr) && !isNull(publicStore().active.attr.interfere)) {
                      let interfere = publicStore().active.attr.interfere.find(v => v.interferetime.indexOf(params.value) != -1)
                      if(interfere && !isNull(interfere.interferetimeinfo)){
                        // 遍历 interferetimeinfo 数组，每个元素显示为一行
                        interfere.interferetimeinfo.forEach((item, index) => {
                          let unit = ''
                          if (item.type == 'airconditioner' && item.code == '2024') {
                              unit = '℃'
                          } else if (item.type == 'centralair' && item.code == 'room_Temperature_set') {
                              unit = '℃'
                          } else if (item.type == 'photovoltaic' && item.code == 'C_AGC') {
                              unit = '%'
                          } else if (item.type == 'energy' && item.code == 'Input_Power_Control') {
                              unit = 'kW'
                          } else if (item.type == 'charge' && item.code == 'Input_Power_Control') {
                              unit = 'kW'
                          } else if (item.type == 'FAN' && item.code == 'Max_Pwr_Set') {
                              unit = 'kW'
                          }
                          result += item.sensor_name + ' ' + item.code_name + ' 设置 ' + item.action  + unit
                          if(index < interfere.interferetimeinfo.length - 1) {
                            result += '<br/>'
                          }
                        })
                      }
                      return result
                    }
                  }
              }
            }))
          } : undefined
				}
        if(isNull(attr.visualMap)) series.lineStyle = {color:colorList[i].color, type: colorList[i].type?colorList[i].type:'solid'}
        if(attr.areaShow) series.areaStyle = {color: {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: colorList[i].start}, { offset: 1, color: colorList[i].end}], global: false}} 
        seriesArr.push(series)
      }
      if(!isNull(attr.visualMap)){
        visualMap = attr.visualMap.map(v => {
          let t = {pieces: [], top: 0, right: 0, itemHeight: 2, itemWidth: 20, textStyle: {color: '#FFFFFF', fontSize: newSize(12)},}
          v.pieces.forEach((vv,ii) => {
            let tt = {color: vv.color, label: vv.label}
            if(ii==0){
              tt.lte = vv.value[0]
            }else if(ii!=0&&ii==v.pieces.length-1){
              tt.gt = vv.value[0]
            }else{
              tt.gt = vv.value[0]
              tt.lte = vv.value[1]
            }
            t.pieces.push(tt)
          })
          return t
        })
      }
      let allShow = attr.allAxisShow===false?false:true;
			let grid = [{top: 30, bottom: '0', left: newSize(10), right: newSize(24), containLabel: true}]
			let tooltip = { show: true, backgroundColor:'rgba(0,0,0,0.5)', borderColor: '#6f8dcb', textStyle: {color: '#e4eaf7'}, trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#A7BFDC', type: 'dashed',  width: 1 }},
        formatter: function (p) {
          let result = ''
          p.forEach(item => {
            result += (attr.tool_name_x ? attr.tool_name_x : 'x：') + item.value[0] + '<br />' 
              + (attr.tool_name_y ? attr.tool_name_y : 'y：') 
              + (Math.floor((item.value[1] * 100)) / 100) 
              + ' ' + (attr.tool_dw ? attr.tool_dw : '') + '<br />'
          })
          return result
        }
      }
			// let tooltip = {show: true, backgroundColor:'rgba(0,0,0,0.5)', borderColor: '#ccc', borderWidth: 1, textStyle: {color: '#FFFFFF'}, trigger: 'item', 
			// formatter: function (p:any) { return (attr.tool_name_x?attr.tool_name_x:'x：') + p.value[0] + '<br />' + (attr.tool_name_y?attr.tool_name_y:'y：') + (Math.floor((p.value[1]*100))/100) + ' ' + (attr.tool_dw?attr.tool_dw:'')}}
      let legend = {show: attr.legendShow,data: legendArr,align:'left',x:attr.legendX?attr.legendX:'right',y: 'top',top: -2,icon: "roundRect",itemWidth: 18,itemHeight: 1,
				textStyle: {color: '#FFFFFF',rich: {a: {verticalAlign: 'middle'}},padding:[4,0,0,0]}}
      // 缩放
      let dataZoom = [{type: 'inside',show : true,realtime: true,startValue: attr.zoomStart?attr.zoomStart:0,endValue: attr.zoomEnd?attr.zoomEnd:1500}]
			// x轴
      let xAxis = {
				type: 'category',
        boundaryGap: false,
 				//刻度线
        axisTick: {show: false},
				// 轴线
				axisLine: {lineStyle: {color: '#6f8dcb',fontSize: newSize(12)},show:true},
				// 分割线
				splitLine: {show: false,lineStyle: {color: '#6f8dcb'}},
				// 轴文字
				axisLabel: {color: '#6f8dcb',show: true,fontSize: newSize(12),formatter:function(value:any) {return value.replace(' ', '\n')}},
				z: 10
			}
      // y轴
      let yLineShow  = attr.yAxisShow===false?false:true;
			let yAxis = [{
				name: attr.y_name,
				type: 'value',
				min: attr.min == 0 || attr.min ? attr.min : (value) => {
          // 对于负值数据，确保min比数据最小值更小
          if (value.min < 0) {
            return Math.floor(value.min * 1.1); // 向下扩展10%
          }
          return 0; // 正值数据从0开始
        },
				max: attr.max == 0 || attr.max ? attr.max : (value) => {
          // 确保max比数据最大值更大
          const padding = Math.abs(value.max) * 0.1; // 10%的padding
          return Math.ceil(value.max + padding);
        },
        //刻度线
        axisTick: {show: false},
        // 轴线
				axisLine: {show: yLineShow,lineStyle: {color: '#6f8dcb'}},
        // 分割线
				splitLine: {show: !yLineShow,lineStyle: {color: '#939393'}},
        // 轴文字
				axisLabel: {color: '#6f8dcb',fontSize: newSize(12),formatter: '{value}'},
        // 基准线
        // markLine: attr.baseline !== undefined && attr.baseline !== null ? {
        //   silent: true,
        //   data: [{ yAxis: attr.baseline }],
        //   lineStyle: { color: '#FF4D4F', width: 2, type: 'dashed' },
        //   label: { show: false }
        // } : undefined
			}]
      // 双y轴
      if(attr.y_name2){
        let yAxis2 = {
          name: attr.y_name2,
          type: 'value',
          min: attr.min2==0||attr.min2?attr.min2:(value) => {
            // 对于负值数据，确保min比数据最小值更小
            if (value.min < 0) {
              return Math.floor(value.min * 1.1); // 向下扩展10%
            }
            return 0; // 正值数据从0开始
          },
          max: attr.max2==0||attr.max2?attr.max2:(value) => {
            // 确保max比数据最大值更大
            const padding = Math.abs(value.max) * 0.1; // 10%的padding
            return Math.ceil(value.max + padding);
          },
          //刻度线
          axisTick: {show: false},
          // 轴线
          axisLine: {show: yLineShow,lineStyle: {color: '#6f8dcb'}},
          // 分割线
          splitLine: {show: !yLineShow,lineStyle: {color: '#939393'}},
          // 轴文字
          axisLabel: {color: '#6f8dcb',fontSize: newSize(12),formatter: '{value}'}
        }
        yAxis.push(yAxis2)
      }
      if(!allShow){
       xAxis.axisLabel.formatter=()=>""
       yAxis.forEach(item=>{ item.show=false})
      }
      // 配置
      const option = {
				grid: grid,
				tooltip: tooltip,
				legend: legend,
				dataZoom: dataZoom,
        visualMap: visualMap,
				xAxis: xAxis,
				yAxis: yAxis,
				series: seriesArr
      };
      return option
    },
    Linen(attr:any, data:any, pramas:any, pramas1:any){
      var extent = attr.extent?attr.extent:4
      var colorList = !isNull(attr.colorList)? attr.colorList : colorLists
      var legendArr = !isNull(attr.legendArr)?attr.legendArr:['']
      var seriesArr = []
      var visualMap = []
      var colorArr = []
      for (var i = 0; i <= attr.legendArr.length-1; i++) {
        let series = {
					name: legendArr[i],type: 'line',connectNulls:true,smooth: attr.smooth?false:true,sampling: 'average',large: true,animation: false,clip: true,showSymbol: true, symbolSize: attr.symbol? 4 : 4,
          itemStyle: {color:colorList[i].color},
          label: {show: attr.labelShow,position: 'top',color: '#333333',fontSize: newSize(12),fontWeight: 'bold',
            rich:{ 
              a:{fontSize: newSize(12), padding: [0, 0, 8, 0]},
              b:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#FF4D4F'},
              c:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#DC1185'},
              d:{fontSize: newSize(12), padding: [0, 0, 8, 0], color: '#E6A23C'},
            },
					  // formatter: function(p) {
            //   if (p.value[2] == 'isAlarm') {
            //     return `${p.value[4]}`
            //   }else if (p.value[2] == 'offline') {
            //     if(p.value[1] == 0) return `在线`
            //     else if(p.value[1] == 1) return `{c|离线}`
            //     else return `{d|故障}`
            //   } else {
            //     if(p.value[3] == 0) return Math.floor((p.value[1]*100))/100
            //     if(p.value[3] == 1) return `{b|${Math.floor((p.value[1]*100))/100}}`
            //   }
            // }
					},
          yAxisIndex: attr.y_name2_i?(attr.y_name2_i == i? 1 : 0) : (attr.y_name2&&i==1? i : 0),
					data: [],
				}
        if(isNull(attr.visualMap)) series.lineStyle = {color:colorList[i].color, type: colorList[i].type?colorList[i].type:'solid'}
        if(attr.areaShow) series.areaStyle = {color: {type: 'linear', x: 0, y: 0, x2: 0, y2: 1, colorStops: [{ offset: 0, color: colorList[i].start}, { offset: 1, color: colorList[i].end}], global: false}} 
        seriesArr.push(series)
      }
      if(!isNull(attr.visualMap)){
        visualMap = attr.visualMap.map(v => {
          let t = {pieces: [], top: 0, right: 0, itemHeight: 2, itemWidth: 20, textStyle: {color: '#666666', fontSize: newSize(12)},}
          v.pieces.forEach((vv,ii) => {
            let tt = {color: vv.color, label: vv.label}
            if(ii==0){
              tt.lte = vv.value[0]
            }else if(ii!=0&&ii==v.pieces.length-1){
              tt.gt = vv.value[0]
            }else{
              tt.gt = vv.value[0]
              tt.lte = vv.value[1]
            }
            t.pieces.push(tt)
          })
          return t
        })
      }
      let allShow = attr.allAxisShow===false?false:true;
			let grid = [{top: 30, bottom: '0', left: newSize(10), right: newSize(24), containLabel: true}]
			let tooltip = { show: true, backgroundColor:'rgba(0,0,0,0.5)', borderColor: '#6f8dcb', textStyle: {color: '#e4eaf7'}, trigger: 'axis', axisPointer: { type: 'line', lineStyle: { color: '#A7BFDC', type: 'dashed',  width: 1 }},
        formatter: function (p) {
          let result = ''
          p.forEach(item => {
            result += (attr.tool_name_x ? attr.tool_name_x : 'x：') + item.value[0] + '<br />' 
              + (attr.tool_name_y ? attr.tool_name_y : 'y：') 
              + (Math.floor((item.value[1] * 100)) / 100) 
              + ' ' + (attr.tool_dw ? attr.tool_dw : '') + '<br />'
          })
          return result
        }
      }
      // let tooltip = {show: true, backgroundColor:'rgba(0,0,0,0.5)', borderColor: '#ccc', borderWidth: 1, textStyle: {color: '#FFFFFF'}, trigger: 'item', 
			// formatter: function (p:any) { return (attr.tool_name_x?attr.tool_name_x:'x：') + p.value[0] + '<br />' + (attr.tool_name_y?attr.tool_name_y:'y：') + (Math.floor((p.value[1]*100))/100) + ' ' + (attr.tool_dw?attr.tool_dw:'')}}
      let legend = {show: attr.legendShow,data: legendArr,align:'left',x:attr.legendX?attr.legendX:'right',y: 'top',top: -2,icon: "roundRect",itemWidth: 18,itemHeight: 1,
				textStyle: {color: '#333333',rich: {a: {verticalAlign: 'middle'}},padding:[4,0,0,0]}}
      // 缩放
      let dataZoom = [{type: 'inside',show : true,realtime: true,startValue: attr.zoomStart?attr.zoomStart:0,endValue: attr.zoomEnd?attr.zoomEnd:1500}]
			// x轴
      let xAxis = {
				type: 'category',
        boundaryGap: false,
 				//刻度线
        axisTick: {show: false},
				// 轴线
				axisLine: {lineStyle: {color: '#999999',fontSize: newSize(12)},show:true},
				// 分割线
				splitLine: {show: false,lineStyle: {color: '#E0E0E0'}},
				// 轴文字
				axisLabel: {color: '#666666',show: true,fontSize: newSize(12),formatter:function(value:any) {return value.replace(' ', '\n')}},
				z: 10
			}
      // y轴
      let yLineShow  = attr.yAxisShow===false?false:true;
			let yAxis = [{
				name: attr.y_name,
				type: 'value',
				min: attr.min == 0 || attr.min ? attr.min : (value) => {
          // 对于负值数据，确保min比数据最小值更小
          if (value.min < 0) {
            return Math.floor(value.min * 1.1); // 向下扩展10%
          }
          return 0; // 正值数据从0开始
        },
				max: attr.max == 0 || attr.max ? attr.max : (value) => {
          // 确保max比数据最大值更大
          const padding = Math.abs(value.max) * 0.1; // 10%的padding
          return Math.ceil(value.max + padding);
        },
        //刻度线
        axisTick: {show: false},
        // 轴线
				axisLine: {show: yLineShow,lineStyle: {color: '#999999'}},
        // 分割线
				splitLine: {show: !yLineShow,lineStyle: {color: '#E0E0E0'}},
        // 轴文字
				axisLabel: {color: '#666666',fontSize: newSize(12),formatter: '{value}'},
        // 基准线
        // markLine: attr.baseline !== undefined && attr.baseline !== null ? {
        //   silent: true,
        //   data: [{ yAxis: attr.baseline }],
        //   lineStyle: { color: '#FF4D4F', width: 2, type: 'dashed' },
        //   label: { show: false }
        // } : undefined
			}]
      // 双y轴
      if(attr.y_name2){
        let yAxis2 = {
          name: attr.y_name2,
          type: 'value',
          min: attr.min2==0||attr.min2?attr.min2:(value) => {
            // 对于负值数据，确保min比数据最小值更小
            if (value.min < 0) {
              return Math.floor(value.min * 1.1); // 向下扩展10%
            }
            return 0; // 正值数据从0开始
          },
          max: attr.max2==0||attr.max2?attr.max2:(value) => {
            // 确保max比数据最大值更大
            const padding = Math.abs(value.max) * 0.1; // 10%的padding
            return Math.ceil(value.max + padding);
          },
          //刻度线
          axisTick: {show: false},
          // 轴线
          axisLine: {show: yLineShow,lineStyle: {color: '#999999'}},
          // 分割线
          splitLine: {show: !yLineShow,lineStyle: {color: '#E0E0E0'}},
          // 轴文字
          axisLabel: {color: '#666666',fontSize: newSize(12),formatter: '{value}'}
        }
        yAxis.push(yAxis2)
      }
      if(!allShow){
       xAxis.axisLabel.formatter=()=>""
       yAxis.forEach(item=>{ item.show=false})
      }
      // 配置
      const option = {
				grid: grid,
				tooltip: tooltip,
				legend: legend,
				dataZoom: dataZoom,
        visualMap: visualMap,
				xAxis: xAxis,
				yAxis: yAxis,
				series: seriesArr
      };
      return option
    },
  }
  export default setOption

