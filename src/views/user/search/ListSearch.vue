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
          v-model="toMap"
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

    <!--  选择排序方式-->
    <el-select v-model="searchForm.sortBy" placeholder="排序方式" style="width: 200px" @change="search()">
      <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
      />
    </el-select>

    <!-- 商户列表 -->
    <el-card>
      <el-table :data="merchants" style="width: 100%">
        <el-table-column prop="merchantName" label="名称" width="110" />
        <el-table-column prop="description" label="描述" width="150" />
        <el-table-column prop="tag" label="标签" width="80" />
        <el-table-column prop="contactPhone" label="联系电话" width="120" />
        <el-table-column prop="contactEmail" label="联系邮箱" width="180" />
        <el-table-column prop="address" label="地址" width="180" />
        <el-table-column prop="avgRating" label="评分" width="80" />
        <el-table-column prop="priceLevel" label="人均消费" width="80" />
        <el-table-column prop="businessHours" label="营业时间" width="120" />
        <el-table-column
            prop="distance"
            label="距离 (km)"
            width="100"
            :formatter="(row) => row.distance != null ? row.distance.toFixed(2) + ' km' : '暂无数据'"
        />
        <el-table-column label="操作" width="150">
          <template #default="scope">
            <el-button type="primary" size="small" @click="toMerchant(scope.row.merchantId)">访问</el-button>
            <el-button type="success" size="small" @click="collectMerchant(scope.row.merchantId)">收藏</el-button>
          </template>
        </el-table-column>
      </el-table>

      <el-pagination
          v-model:current-page="searchForm.pageNum"
          v-model:page-size="searchForm.pageSize"
          :page-sizes="[5, 10, 20, 50]"
          :background="true"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
          @size-change="handleSizeChange"
          @current-change="pageNoChange"
      />
    </el-card>
    <!-- 基础类别筛选 -->
  </div>
  <!-- 隐藏地图容器（AMap要求必须有容器） -->
  <div id="amap-container" style="display: none; width: 0; height: 0;"></div>

</template>

<script setup>
// ----------------------------------------------基础类别筛选------------------------------------------
import {ref, onMounted, watch} from 'vue'
import {merchantList, merchantSearchService} from '@/api/merchant'
import { categorySearchService } from '@/api/category'
import { useRouter } from 'vue-router'
import {addFavorite, getCurrentUser, getFavoriteByUserAndMerchant} from "@/api/user";
import { ElMessage } from "element-plus";
import { useUserInfoStore } from '@/stores/userInfo'; // 导入 Pinia Store
import { ElMessageBox } from "element-plus";

const userInfoStore = useUserInfoStore(); // 初始化用户信息 Store
//const userInfo = ref(userInfoStore.userInfo); // 使用响应式对象存储用户信息

// 高德地图定位
const userLocation = ref({ latitude: '', longitude: '' })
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
  pageSize: 10,
  merchantName:''
})
const pageNoChange = (value) => {
  searchForm.pageNum = value
  search()
}
const handleSizeChange = (value) => {
  searchForm.pageSize = value
  search()
}

const search = () => {
  merchantSearchService(searchForm.value).then(res => {
    merchants.value = res.data.records
    total.value = res.data.total ;
    computeMerchantDistances()
    // 按价格升序排序
    if (searchForm.value.sortBy === 'price') {
      merchants.value.sort((a, b) => {
        if (a.priceLevel == null) return 1;
        if (b.priceLevel == null) return -1;
        return a.priceLevel - b.priceLevel;
      })
    }
  })
}
const list = () => {
  merchantList({pageNum: searchForm.value.pageNum, pageSize: searchForm.value.pageSize}).then(res => {
    merchants.value = res.data.records
    total.value = res.data.total;
    computeMerchantDistances ()
  })
}
const options = [
  { value: 'distance', label: '距离' },
  { value: 'score', label: '评分' },
  { value: 'price', label: '价格' },
]
// 主类筛选
const selectMainCategory = (cat) => {
  mainCategory.value = cat
  subCategory.value = ''
  categorySearchService(cat).then(res => {
    searchForm.value.categoryId = res.data
    search()
  })
}

// 子类筛选
const selectSubCategory = (cat) => {
  subCategory.value = cat
  detailCategory.value = ''
  if (!cat) {
    // 子类不限，按主类搜索
    if (mainCategory.value) {
      categorySearchService(mainCategory.value).then(res => {
        searchForm.value.categoryId = res.data
        search()
      })
    } else {
      list()
    }
  } else {
    // 按子类搜索
    categorySearchService(cat).then(res => {
      searchForm.value.categoryId = res.data
      search()
    })
  }
}
const selectDetailCategory = (cat) => {
  detailCategory.value = cat
  if (!cat) {
    // 细分不限，按子类搜索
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
    // 按细分搜索
    categorySearchService(cat).then(res => {
      searchForm.value.categoryId = res.data
      search()
    })
  }
}

const getUserLocation = () => {
  // 加载高德地图脚本
  const script = document.createElement('script')
  script.src = 'https://webapi.amap.com/maps?v=2.0&key=8109e3d990408e66980ebe8eeea528ab&plugin=AMap.Geolocation'
  script.onload = () => {
    const map = new window.AMap.Map('amap-container') // 需要一个容器但不显示，可以隐藏
    const geolocation = new window.AMap.Geolocation({
      enableHighAccuracy: true, // 是否使用高精度定位
      timeout: 10000,           // 超时时间
    })

    map.addControl(geolocation)
    geolocation.getCurrentPosition((status, result) => {
      if (status === 'complete' && result.position) {
        userLocation.value = {
          latitude: result.position.lat,
          longitude: result.position.lng,
        }
        console.log('高德定位成功：', userLocation.value)
      } else {
        console.error('高德定位失败：', result.message)
        userLocation.value = { latitude: 39.9042, longitude: 116.4074 } // 默认北京
      }
    })
  }
  document.head.appendChild(script)
}
function toRad(degrees) {
  return degrees * Math.PI / 180
}

function calcDistance(lat1, lng1, lat2, lng2) {
  // 如果定位纬度小于26，使用西安默认坐标
  if (lat1 < 26) {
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
const computeMerchantDistances = () => {
  if (!userLocation.value.latitude || !userLocation.value.longitude) return;

  merchants.value.forEach(merchant => {
    if (merchant.latitude && merchant.longitude) {
      merchant.distance = calcDistance(
          Number(userLocation.value.latitude),
          Number(userLocation.value.longitude),
          Number(merchant.latitude),
          Number(merchant.longitude)
      );
    } else {
      merchant.distance = null;
    }
  });
  // 根据距离排序
  if (searchForm.value.sortBy === 'distance') {
    merchants.value.sort((a, b) => {
      if (a.distance == null) return 1;
      if (b.distance == null) return -1;
      return a.distance - b.distance; // 升序
    });
  }
}
//用 watch 监听定位值，等定位完成后再计算距离
watch(
    () => userLocation.value,
    (newVal) => {
      if (newVal.latitude && newVal.longitude) {
        computeMerchantDistances()
      }
    },
    { deep: true }
)
const toMap = ref(true)
const router = useRouter()
watch(toMap, (val) => {
  if (!val) {
    router.push('/user/search/map')
  } else {
    router.push('/user/search/list')
  }
})
const toMerchant = (id) => {
  router.push(`/user/shop/${id}`)
}

// 新增收藏方法
const collectMerchant = (merchantId) => {
   //console.info(userInfoStore.userInfo)
  if (!userInfoStore.userInfo || !userInfoStore.userInfo.userId) {
    ElMessage.error('用户信息未加载，请刷新页面后重试');
    return;
  }

  // 调用后端接口检查是否已收藏
  getFavoriteByUserAndMerchant(userInfoStore.userInfo.userId, merchantId)
    .then((response) => {
      const favorites = response.data.records;
      if (favorites.length > 0) {
        // 如果已经存在收藏记录，则提示用户
        ElMessage.warning('该商家已收藏'); // 使用 ElMessage 提示用户
      } else {
        // 弹出对话框让用户输入标签，默认值为“默认”
        ElMessageBox.prompt('请输入收藏标签', '收藏商家', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputValue: '默认', // 设置默认值
          inputPattern: /^[\u4e00-\u9fa5\w,]{1,8}$/,
          inputErrorMessage: '标签必须为1-8个字符且不能包含空格',
          inputPlaceholder: '请输入1-8个字符的标签'
        }).then(({ value }) => {
          // 调用收藏接口并传递用户输入的标签
          addFavorite({ userId: userInfoStore.userInfo.userId, merchantId, tag: value })
            .then(() => {
              ElMessage.success('收藏成功');
            })
            .catch(() => {
              ElMessage.error('收藏失败，请稍后重试');
            });
        }).catch(() => {
          ElMessage.info('取消收藏');
        });
      }
    })
    .catch(() => {
      ElMessage.error('检查收藏状态失败，请稍后重试');
    });
};

onMounted(() => {
  getUserLocation()
  selectMainCategory('')
  console.log('组件挂载，用户ID:', userInfoStore.userInfo.userId)
})

// ----------------------------------------------基础类别筛选------------------------------------------
</script>

<style scoped>
.merchant-list-page { padding: 20px; width:100%;}
.category-row { margin-bottom: 12px; }
</style>
