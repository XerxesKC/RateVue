<script setup lang="ts">
// @ts-ignore
import {useRouter} from "vue-router";

declare global {
  interface Window {
    AMap: any;

  }
}

import { ref, onMounted, watch } from 'vue'
// @ts-ignore
import { merchantList, merchantSearchService } from '@/api/merchant'
// @ts-ignore
import { categorySearchService } from '@/api/category'

const userLocation = ref({ latitude: null, longitude: null })
const merchants = ref([])
const mainCategory = ref('')
const subCategory = ref('')
const detailCategory = ref('')
const total = ref(0)
const searchForm = ref({
  categoryId: '',
  minScore: 1,
  maxScore: 5,
  minPrice: 20,
  maxPrice: 40,
  sortBy: '',
  pageNum: 1,
  pageSize: 100000,
  merchantName: ''
})
const search = () => {
  merchantSearchService(searchForm.value).then(res => {
    merchants.value = res.data.records
    console.log(merchants.value)
    total.value = res.data.total
    renderMap()
  })
}
const list = () => {
  merchantList({ pageNum: searchForm.value.pageNum, pageSize: searchForm.value.pageSize }).then(res => {
    merchants.value = res.data.records
    total.value = res.data.total
    renderMap()
  })
}
const selectMainCategory = (cat) => {
  mainCategory.value = cat
  subCategory.value = ''
  categorySearchService(cat).then(res => {
    searchForm.value.categoryId = res.data
    search()

  })
}
const selectSubCategory = (cat) => {
  subCategory.value = cat
  detailCategory.value = ''
  if (!cat) {
    if (mainCategory.value) {
      categorySearchService(mainCategory.value).then(res => {
        searchForm.value.categoryId = res.data
        search()
      })
    } else {
      list()
    }
  } else {
    categorySearchService(cat).then(res => {
      searchForm.value.categoryId = res.data
      search()
    })
  }
}
const selectDetailCategory = (cat) => {
  detailCategory.value = cat
  if (!cat) {
    if (subCategory.value) {
      categorySearchService(subCategory.value).then(res => {
        searchForm.value.categoryId = res.data
        search()
      })
    } else if (mainCategory.value) {
      categorySearchService(mainCategory.value).then(res => {
        searchForm.value.categoryId = res.data
        search()
      })
    } else {
      list()
    }
  } else {
    categorySearchService(cat).then(res => {
      searchForm.value.categoryId = res.data
      search()
    })
  }
}

function toRad(degrees) {
  return degrees * Math.PI / 180
}
function calcDistance(lat1, lng1, lat2, lng2) {
  // 如果定位纬度小于25，使用西安默认坐标
  if (lat1 < 25) {
    lat1 = 34.252379;
    lng1 = 108.977936;
  }
  const R = 6371.0 // 地球半径 (km)
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}
function loadAMapScript() {
  return new Promise<void>((resolve, reject) => {
    if (window.AMap) {
      resolve();
      return;
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';

    script.src = 'https://webapi.amap.com/maps?v=2.0&key=8109e3d990408e66980ebe8eeea528ab&plugin=AMap.Geolocation,AMap.ControlBar,AMap.ToolBar,AMap.Scale,AMap.Driving';
    script.onload = () => resolve();
    script.onerror = reject;
    document.head.appendChild(script);
  });
}


const getUserLocation = () => {
  if (!window.AMap) {
    console.error('高德地图JS API未加载')
    return
  }
  const map = new window.AMap.Map(document.createElement('div'))
  map.plugin('AMap.Geolocation', function () {
    const geolocation = new window.AMap.Geolocation({
      enableHighAccuracy: true,
      timeout: 10000,
    })
    geolocation.getCurrentPosition(function (status, result) {
      if (status === 'complete') {
        let lat = result.position.lat
        let lng = result.position.lng
        // 如果纬度小于26，使用西安默认坐标
        if (lat < 26) {
          lat = 34.252379
          lng = 108.977936
        }
        userLocation.value.latitude = lat
        userLocation.value.longitude = lng
        renderMap() // 定位后渲染地图
      } else {
        console.error('定位失败', result)
      }
    })
  })
}
function centerMapToUser() {
  if (mapInstance && userLocation.value.latitude && userLocation.value.longitude) {
    mapInstance.setCenter([
      userLocation.value.longitude,
      userLocation.value.latitude
    ]);
    mapInstance.setZoom(14); // 可选：缩放级别
  }
}

//路径规划
const selectedMerchant = ref(null) // 存储当前选中的商家
const driving = ref(null) // 存储路径规划实例

//语音播报
function speak(text: string) {
  const synth = window.speechSynthesis
  const utter = new SpeechSynthesisUtterance(text)
  utter.lang = 'zh-CN' // 中文
  utter.rate = 1       // 播放语速
  synth.cancel()       // 先取消前一个播报
  synth.speak(utter)
}
// 路径规划函数（使用API调用）
// 正确的路径规划函数
function planRoute(merchant) {
  if (!userLocation.value.latitude || !userLocation.value.longitude) {
    console.error('用户位置未知，无法路径规划')
    return
  }

  // 清除之前的路线
  if (driving.value) {
    driving.value.clear()
  }

  // 创建新的 Driving 实例
  driving.value = new window.AMap.Driving({
    map: mapInstance, // ✅ 这里必须加 key
    panel: 'panel'
  })

  driving.value.search(
      new window.AMap.LngLat(userLocation.value.longitude, userLocation.value.latitude),
      new window.AMap.LngLat(merchant.longitude, merchant.latitude),
      (status, result) => {
        if (status === 'complete') {
          console.log('绘制驾车路线完成')

          const route = result.routes[0]
          if (route) {
            const distanceKm = (route.distance / 1000).toFixed(2)
            const durationMin = Math.ceil(route.time / 60)

            speak(`已为您规划前往 ${merchant.merchantName} 的路线，预计耗时 ${durationMin} 分钟，全程 ${distanceKm} 公里。`)
          }
        } else {
          console.error('获取驾车数据失败：', result)
          speak('路径规划失败，请稍后重试')
        }
      }
  )
}

function clearRoute() {
  if (driving.value) {
    driving.value.clear();      // 清除路径绘制
    driving.value = null;       // 销毁实例
  }
  // 同时清除 panel 内容（右侧路线详情）
  const panel = document.getElementById('panel');
  if (panel) {
    panel.innerHTML = '';
  }
  console.log('路线已清除');
}

let mapInstance = null
// drivingService = null // 驾车规划实例

window._AMapSecurityConfig = {
  securityJsCode: "aea00ea10754323d95ce0bee4715a9a9",
};

function renderMap() {
  if (!window.AMap || !userLocation.value.latitude || !userLocation.value.longitude) return
  if (!mapInstance) {
    mapInstance = new window.AMap.Map('amap-container', {
      zoom: 11,
      center: [userLocation.value.longitude, userLocation.value.latitude]
    })
    // 插件加载后添加控件
    mapInstance.plugin([
      'AMap.ControlBar',
      'AMap.ToolBar',
      'AMap.Scale',
      'AMap.MapType',
      'AMap.Driving'
    ], () => {
      // 添加控件
      mapInstance.addControl(new window.AMap.ControlBar({
        position: { right: '10px', top: '10px' }
      }));

      mapInstance.addControl(new window.AMap.ToolBar());
      mapInstance.addControl(new window.AMap.Scale());

      mapInstance.addControl(new window.AMap.MapType({
        defaultType: 0, // 0标准图
        showTraffic: false,
        showRoad: true,
        position: { right: '10px', top: '120px' }
      }));


    });
  } else {
    mapInstance.setCenter([userLocation.value.longitude, userLocation.value.latitude])
  }
  mapInstance.clearMap()

  // 商家 marker
  merchants.value.forEach(m => {
    if (m.longitude && m.latitude) {
      const marker = new window.AMap.Marker({
        position: [m.longitude, m.latitude],
        map: mapInstance,
        icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_r.png'
      })

      // 设置标签显示商家名称
      marker.setLabel({
        direction: 'top',
        offset: new window.AMap.Pixel(0, 0),
        content: `<div style="background-color:white;padding:2px 6px;border-radius:4px;border:1px solid #ccc;font-size:12px;color:#333;">${m.merchantName}</div>`
      })

      // 计算用户与商家的距离
      const dist = calcDistance(
          userLocation.value.latitude,
          userLocation.value.longitude,
          m.latitude,
          m.longitude
      )

      // 创建 InfoWindow 内容
      const infoContent = `
      <div style="font-size:13px; line-height:1.6;">
        <strong>${m.merchantName}</strong><br/>
        评分：${m.avgRating ?? '暂无'}<br/>
        距离：${dist.toFixed(2)} km
      </div>
    `

      const infoWindow = new window.AMap.InfoWindow({
        content: infoContent,
        offset: new window.AMap.Pixel(0, -30)
      })

      // 鼠标移入 marker 显示信息窗口
      marker.on('mouseover', () => {
        infoWindow.open(mapInstance, marker.getPosition())
      })

      // 鼠标移出 marker 关闭信息窗口
      marker.on('mouseout', () => {
        infoWindow.close()
      })

      // 点击 marker 跳转到商家详情页面
      marker.on('click', () => {
        router.push(`/user/shop/${m.merchantId}`)
      })

      // 右键点击开始路径规划
      marker.on('rightclick', () => {
        planRoute(m);
      });
    }
  })
// 用户位置marker
  new window.AMap.Marker({
    position: [userLocation.value.longitude, userLocation.value.latitude],
    map: mapInstance,
    icon: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_b.png',
    title: '我的位置'
  })
}
watch(merchants, () => {
  renderMap()
})
const toList = ref(false)
const router = useRouter()
watch(toList, (val) => {
  if (val) {
    router.push('/user/search/list')
  }
})
onMounted( () => {
   loadAMapScript()
  getUserLocation()
  selectMainCategory('') // 页面加载时自动触发“不限”筛选，显示全部商家

})

</script>

<template>

  <div class="merchant-list-page">
    <!-- 基础类别筛选 -->
    <!-- 主类别按钮 -->
    <div class="category-row">
      <el-button-group>
        <el-button :type="mainCategory === '' ? 'primary' : 'default'" @click="selectMainCategory('')">不限</el-button>
        <el-button :type="mainCategory === '餐饮' ? 'primary' : 'default'" @click="selectMainCategory('餐饮')">餐饮</el-button>
        <el-button :type="mainCategory === '娱乐' ? 'primary' : 'default'" @click="selectMainCategory('娱乐')">娱乐</el-button>
        <el-button :type="mainCategory === '购物' ? 'primary' : 'default'" @click="selectMainCategory('购物')">购物</el-button>
      </el-button-group>
      &nbsp;
      &nbsp;
      &nbsp;
      &nbsp;
      <el-switch
          v-model="toList"
          class="ml-2"
          width="100"
          inline-prompt
          style="--el-switch-on-color: #13ce66; --el-switch-off-color: #d849ff"
          active-text="列表模式"
          inactive-text="地图模式"
      />
    </div>

    <!-- 子类别按钮 -->
    <div class="category-row" v-if="mainCategory">
      <el-button-group>
        <el-button :type="subCategory === '' ? 'primary' : 'default'" @click="selectSubCategory('')">不限</el-button>
        <template v-if="mainCategory === '餐饮'">
          <el-button :type="subCategory === '中餐' ? 'primary' : 'default'" @click="selectSubCategory('中餐')">中餐</el-button>
          <el-button :type="subCategory === '西餐' ? 'primary' : 'default'" @click="selectSubCategory('西餐')">西餐</el-button>
        </template>
        <template v-else-if="mainCategory === '娱乐'">
          <el-button :type="subCategory === '电影院' ? 'primary' : 'default'" @click="selectSubCategory('电影院')">电影院</el-button>
          <el-button :type="subCategory === 'KTV' ? 'primary' : 'default'" @click="selectSubCategory('KTV')">KTV</el-button>
        </template>
      </el-button-group>
    </div>

    <!-- 细分类别按钮 -->
    <div class="category-row" v-if="(mainCategory === '餐饮' && (subCategory === '中餐' || subCategory === '西餐')) || (mainCategory === '娱乐' && (subCategory === '电影院' || subCategory === 'KTV'))">
      <el-button-group>
        <el-button :type="detailCategory === '' ? 'primary' : 'default'" @click="selectDetailCategory('')">不限</el-button>
        <template v-if="mainCategory === '餐饮' && subCategory === '中餐'">
          <el-button :type="detailCategory === '川菜' ? 'primary' : 'default'" @click="selectDetailCategory('川菜')">川菜</el-button>
          <el-button :type="detailCategory === '粤菜' ? 'primary' : 'default'" @click="selectDetailCategory('粤菜')">粤菜</el-button>
          <el-button :type="detailCategory === '鲁菜' ? 'primary' : 'default'" @click="selectDetailCategory('鲁菜')">鲁菜</el-button>
        </template>
        <template v-else-if="mainCategory === '餐饮' && subCategory === '西餐'">
          <el-button :type="detailCategory === '法式' ? 'primary' : 'default'" @click="selectDetailCategory('法式')">法式</el-button>
          <el-button :type="detailCategory === '意式' ? 'primary' : 'default'" @click="selectDetailCategory('意式')">意式</el-button>
          <el-button :type="detailCategory === '美式' ? 'primary' : 'default'" @click="selectDetailCategory('美式')">美式</el-button>
        </template>
        <template v-else-if="mainCategory === '娱乐' && subCategory === '电影院'">
          <el-button :type="detailCategory === 'IMAX厅' ? 'primary' : 'default'" @click="selectDetailCategory('IMAX厅')">IMAX厅</el-button>
          <el-button :type="detailCategory === '普通厅' ? 'primary' : 'default'" @click="selectDetailCategory('普通厅')">普通厅</el-button>
        </template>
        <template v-else-if="mainCategory === '娱乐' && subCategory === 'KTV'">
          <el-button :type="detailCategory === '大' ? 'primary' : 'default'" @click="selectDetailCategory('大')">大</el-button>
          <el-button :type="detailCategory === '中' ? 'primary' : 'default'" @click="selectDetailCategory('中')">中</el-button>
          <el-button :type="detailCategory === '小' ? 'primary' : 'default'" @click="selectDetailCategory('小')">小</el-button>
        </template>
      </el-button-group>
    </div>

    <!--商家名称-->
    <el-input v-model="searchForm.merchantName" style="width: 180px" placeholder="商家名称" clearable @change="search()"/>

    &nbsp;
    &nbsp;
    &nbsp;
    <!-- 评分 -->
    最低评分
    <el-input-number v-model="searchForm.minScore" :precision="1" :step="1" :max="5" :min="0" @change="search()"/>
    &nbsp;
    &nbsp;
    &nbsp;
    最高评分
    <el-input-number v-model="searchForm.maxScore" :precision="1" :step="1" :max="5" :min="0" @change="search()"/>
    <!-- 评分 -->
    &nbsp;
    &nbsp;
    &nbsp;
    <!-- 价格 -->
    最低价格
    <el-input-number v-model="searchForm.minPrice" :precision="1" :step="10" :max="10000" :min="0" @change="search()"/>
    &nbsp;
    &nbsp;
    &nbsp;
    最高价格
    <el-input-number v-model="searchForm.maxPrice" :precision="1" :step="10" :max="10000" :min="0" @change="search()"/>
    <!-- 价格 -->

    &nbsp;
    &nbsp;
    &nbsp;


    <span style="color: #409EFF; font-size: 12px; background: #ecf5ff; padding: 2px 6px; border-radius: 3px; border-left: 3px solid #409EFF;">
      鼠标右键单击商家图标规划路线
    </span>

    <!-- 基础类别筛选 -->

  </div>

  <div id="amap-container" style="width: 100%; height: 82vh;" @contextmenu.prevent>
   <el-button
     type="primary"
   @click="centerMapToUser"
    class="locate-button"
 >
    定位到我
 </el-button>
    <el-button
        v-if="driving"
        type="danger"
        @click="clearRoute"
        class="clear-route-button"
    >
      清除路线
    </el-button>
  </div>
  <div id="panel" style="position: absolute; right: 0; top: 70px; width: 300px; height: 1500px; background-color: white; z-index: 999; overflow: auto;"></div>
</template>

<style scoped>
#amap-container {
  position: relative;
  width: 100%;
  height: 82vh;
}
.locate-button {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 999;
}
.clear-route-button {
  position: absolute;
  top: 10px;
  left: 100px;
  z-index: 999;
}
</style>