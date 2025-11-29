<script setup>
import { useRouter } from 'vue-router'
import {
  Shop,
  DataBoard,
  ChatLineRound,
  TrendCharts,
  SwitchButton
} from '@element-plus/icons-vue'
import {useMerchantInfoStore} from "@/stores/merchantInfo";
import {getCurrentMerchant} from "@/api/merchant";
import {ElMessage} from "element-plus";

const router = useRouter()

const handleLogout = () => {
  // 退出登录逻辑
  merchantInfoStore.removeMerchantInfo();
  console.log('商家退出登录')
  router.push('/login')
}

const merchantInfoStore = useMerchantInfoStore()
const getMerchantInfo = () => {
  getCurrentMerchant().then(res => {
    if (res.data) {
      merchantInfoStore.setMerchantInfo(res.data)
    } else {
      ElMessage.error("获取商家信息失败,请先登录")
      router.push({path:'/login'})
    }
  })
}
getMerchantInfo()

const gotoMerchantProfile = () => {
  router.push('/merchant/profile')
}

// 检查认证状态的函数
const checkVerificationStatus = (path) => {
  const verificationStatus = merchantInfoStore.merchantInfo.verificationStatus

  // 店铺信息页始终可以访问
  if (path === '/merchant/profile') {
    return true
  }

  // 其他页面需要审核通过才能访问
  if (verificationStatus !== 2) {
    let message = ''
    if (verificationStatus === 0) {
      message = '您的商家认证未通过，无法访问此页面'
    } else if (verificationStatus === 1) {
      message = '您的商家认证正在审核中，请耐心等待'
    } else {
      message = '请先完成商家认证'
    }

    ElMessage.warning(message)
    return false
  }

  return true
}

// 路由跳转前的处理
const handleNavigation = (path) => {
  if (checkVerificationStatus(path)) {
    router.push(path)
  }
}

// 获取当前路由对应的路径
const getActivePath = (routePath) => {
  if (routePath.includes('/profile')) return '/merchant/profile'
  if (routePath.includes('/contents')) return '/merchant/contents'
  if (routePath.includes('/comments')) return '/merchant/comments'
  if (routePath.includes('/analytics')) return '/merchant/analytics'
  return ''
}
</script>

<template>
  <div class="merchant-layout">
    <!-- 顶部导航栏 -->
    <header class="merchant-header">
      <div class="header-container">
        <!-- 左侧logo或标题 -->
        <el-link underline="never" href="/merchant/profile" class="logo">
          <h1>商家管理中心</h1>
        </el-link>

        <!-- 中间导航按钮 -->
        <nav class="main-nav">
          <div
              @click="handleNavigation('/merchant/profile')"
              class="nav-button"
              :class="{ active: $route.path.includes('/profile') }"
          >
            <el-icon><Shop /></el-icon>
            <span>店铺信息</span>
          </div>

          <div
              @click="handleNavigation('/merchant/contents')"
              class="nav-button"
              :class="{
                active: $route.path.includes('/contents'),
                disabled: merchantInfoStore.merchantInfo.verificationStatus !== 2
              }"
          >
            <el-icon><DataBoard /></el-icon>
            <span>动态管理</span>
          </div>

          <div
              @click="handleNavigation('/merchant/comments')"
              class="nav-button"
              :class="{
                active: $route.path.includes('/comments'),
                disabled: merchantInfoStore.merchantInfo.verificationStatus !== 2
              }"
          >
            <el-icon><ChatLineRound /></el-icon>
            <span>评论处理</span>
          </div>

<!--          <div-->
<!--              @click="handleNavigation('/merchant/analytics')"-->
<!--              class="nav-button"-->
<!--              :class="{-->
<!--                active: $route.path.includes('/analytics'),-->
<!--                disabled: merchantInfoStore.merchantInfo.verificationStatus !== 2-->
<!--              }"-->
<!--          >-->
<!--            <el-icon><TrendCharts /></el-icon>-->
<!--            <span>互动数据</span>-->
<!--          </div>-->
        </nav>

        <!-- 右侧退出登录 -->
        <div class="logout-area">
          <div>
            <el-button @click="gotoMerchantProfile">{{ merchantInfoStore.merchantInfo.merchantName }}</el-button>
            <el-tooltip content="退出登录" placement="bottom">
              <el-button
                  circle
                  @click="handleLogout"
                  class="logout-button"
              >
                <el-icon><SwitchButton /></el-icon>
              </el-button>
            </el-tooltip>
          </div>
        </div>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="merchant-main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.merchant-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e2cac3 100%);
}

.merchant-header {
  background-color: #fff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  height: 60px;
}

.logo h1 {
  font-size: 20px;
  color: #333;
  margin: 0;
  font-weight: 600;
}

.main-nav {
  display: flex;
  gap: 20px;
  margin-left: 30px;
}

.nav-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 4px;
  color: #606266;
  text-decoration: none;
  transition: all 0.3s;
  font-size: 14px;
  cursor: pointer;
}

.nav-button:hover:not(.disabled) {
  background-color: #f5f5f5;
  color: #333;
}

.nav-button.active:not(.disabled) {
  background-color: #ecf5ff;
  color: #409eff;
  font-weight: 500;
}

.nav-button.disabled {
  color: #c0c4cc;
  cursor: not-allowed;
}

.nav-button .el-icon {
  font-size: 18px;
}

.logout-area {
  margin-left: auto;
}

.logout-button {
  color: #606266;
  border: none;
  background-color: transparent;
}

.logout-button:hover {
  color: #409eff;
  background-color: #f5f5f5;
}

.merchant-main {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 20px auto;
  padding: 0 20px;
}
</style>