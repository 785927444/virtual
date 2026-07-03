import { RouteRecordRaw } from 'vue-router'
import asyncLayout from "@/views/layout/asyncDefault.vue"
import adminLayout from "@/views/layout/adminDefault.vue"

// 公共路由
export const constantRoutes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/async'
  },
  {
    path: '/noPermission',
    name: '无权限',
    meta: { next: true },
    component: () => import('@/views/error/noPermission.vue')
  },
  // {
  //   path: '/404',
  //   name: '404',
  //   meta: { next: true },
  //   component: () => import('@/views/error/notFound.vue')
  // },
  {
    path: '/405',
    name: '405',
    meta: { next: true },
    component: () => import('@/views/error/notErrlog.vue')
  },
  // {
  //   path: '/:pathMatch(.*)',
  //   name: '404',
  //   meta: { next: true },
  //   component: () => import('@/views/error/notFound.vue')
  // },
]

// 无需权限
export const asyncRoutes: Array<RouteRecordRaw> = [
  {
    path: '/async',
    redirect: '/home',
    component: asyncLayout,
    children: [
      {
        path: '/home',
        name: '首页监控',
        meta: { next: true },
        component: () => import('@/views/async/home/index.vue'),
        children: []
      },
      // 虚拟电厂
      {
        path: '/photovoltaic',
        name: '光伏运行',
        meta: { next: true },
        component: () => import('@/views/async/photovoltaic/index.vue'),
        children: []
      },
      {
        path: '/energy',
        name: '储能站',
        meta: { next: true },
        component: () => import('@/views/async/energy/index.vue'),
        children: []
      },
      {
        path: '/charge',
        name: '充电站',
        meta: { next: true },
        component: () => import('@/views/async/charge/index.vue'),
        children: []
      },
      {
        path: '/devices',
        name: '设备监控',
        meta: { next: true },
        component: () => import('@/views/async/devices/index.vue'),
        children: []
      },
      {
        path: '/detail',
        name: '设备详情',
        meta: { next: true },
        component: () => import('@/views/async/detail/index.vue'),
        children: []
      },
      {
        path: '/microgrid',
        name: '微网信息',
        meta: { next: true },
        component: () => import('@/views/async/microgrid/index.vue'),
        children: []
      },
      {
        path: '/gather',
        name: '负荷聚集商',
        meta: { next: true },
        component: () => import('@/views/async/gather/index.vue'),
        children: []
      },
      {
        path: '/gather2',
        name: '负荷管理',
        meta: { next: true },
        component: () => import('@/views/async/gather2/index.vue'),
        children: []
      },
      {
        path: '/systest',
        name: '响应总览',
        meta: { next: true },
        component: () => import('@/views/async/systest/index.vue'),
        children: []
      },
      {
        path: '/demand2',
        name: '邀约下发',
        meta: { next: true },
        component: () => import('@/views/async/demand2/index.vue'),
        children: []
      },
      {
        path: '/demand3',
        name: '客户管理',
        meta: { next: true },
        component: () => import('@/views/async/demand3/index.vue'),
        children: []
      },
      // 源网荷储
      {
        path: '/devices2',
        name: '源网荷储-设备监控',
        meta: { next: true },
        component: () => import('@/views/async/devices2/index.vue'),
        children: []
      },
      {
        path: '/devices2/photovoltaic',
        name: '源网荷储-光伏',
        meta: { next: true },
        component: () => import('@/views/async/devices2/photovoltaic/index.vue'),
        children: []
      },
      {
        path: '/devices2/energy',
        name: '源网荷储-储能',
        meta: { next: true },
        component: () => import('@/views/async/devices2/energy/index.vue'),
        children: []
      },
      {
        path: '/devices2/charge',
        name: '源网荷储-充电',
        meta: { next: true },
        component: () => import('@/views/async/devices2/charge/index.vue'),
        children: []
      },
      {
        path: '/devices2/wind',
        name: '源网荷储-风机',
        meta: { next: true },
        component: () => import('@/views/async/devices2/wind/index.vue'),
        children: []
      },
      {
        path: '/devices2/airconditioner',
        name: '源网荷储-空调',
        meta: { next: true },
        component: () => import('@/views/async/devices2/airconditioner/index.vue'),
        children: []
      },
      {
        path: '/devices2/centralair',
        name: '源网荷储-中央空调',
        meta: { next: true },
        component: () => import('@/views/async/devices2/centralair/index.vue'),
        children: []
      },
      {
        path: '/devices2/rlc',
        name: '源网荷储-RLC负载',
        meta: { next: true },
        component: () => import('@/views/async/devices2/rlc/index.vue'),
        children: []
      },
      {
        path: '/devices2/rlcs',
        name: '源网荷储-分布式负载',
        meta: { next: true },
        component: () => import('@/views/async/devices2/rlcs/index.vue'),
        children: []
      },
      {
        path: '/devices2/mock',
        name: '源网荷储-风光模拟',
        meta: { next: true },
        component: () => import('@/views/async/devices2/mock/index.vue'),
        children: []
      },
      {
        path: '/devices2/meter',
        name: '源网荷储-电表',
        meta: { next: true },
        component: () => import('@/views/async/devices2/meter/index.vue'),
        children: []
      },
      {
        path: '/systest2',
        name: '源网荷储-系统测试',
        meta: { next: true },
        component: () => import('@/views/async/systest2/index.vue'),
        children: []
      },
      {
        path: '/systestdetail2',
        name: '源网荷储-测试结果',
        meta: { next: true },
        component: () => import('@/views/async/systestdetail2/index.vue'),
        children: []
      },
      {
        path: '/systestlog2',
        name: '源网荷储-测试日志',
        meta: { next: true },
        component: () => import('@/views/async/systestlog2/index.vue'),
        children: []
      }
    ]
  },
  {
    path: '/login',
    name: '登录',
    meta: { next: true },
    component: () => import('@/views/async/login/index.vue')
  },
  {
    path: '/test',
    name: '测试',
    meta: { next: true },
    component: () => import('@/views/async/test/index.vue')
  },
  {
    path: '/three',
    name: 'three',
    meta: { next: true },
    component: () => import('@/views/async/three/index.vue')
  },
  {
    path: '/three2',
    name: 'three2',
    meta: { next: true },
    component: () => import('@/views/async/three/index2.vue')
  },
  {
    path: '/three3',
    name: 'three3',
    meta: { next: true },
    component: () => import('@/views/async/three/index3.vue')
  },
]

// 必需权限
export const adminRoutes: Array<RouteRecordRaw> = [
  // {
  //   path: '/admin',
  //   name: '系统管理',
  //   meta: { isroute: true, icon: 'i-ep-menu' },
  //   component: adminLayout,
  //   redirect: '/user',
  //   children: [
  //     {
  //       path: '/user',
  //       name: '用户列表',
  //       meta: { isroute: true, icon: 'r1' },
  //       component: () => import('@/views/admin/user/index.vue'),
  //       children: []
  //     }
  //   ]}
  ]
