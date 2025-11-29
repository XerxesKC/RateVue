<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  Search,
  Star,
  ChatDotRound,
  User,
  SwitchButton
} from '@element-plus/icons-vue'
import {useUserInfoStore} from "@/stores/userInfo";
import {getCurrentUser} from "@/api/user";
import {ElMessage} from "element-plus";

const router = useRouter()
const defaultAvatar = ref('https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png')

const goToProfile = () => {
  router.push('/user/profile')
}

const handleLogout = () => {
  userInfoStore.removeUserInfo(); // 清除用户信息
  ElMessage.success("已成功退出登录");
  router.push('/login');
}

const userInfoStore = useUserInfoStore()
const getUserInfo = () => {
  getCurrentUser().then(res => {
    if (res.data) {
      userInfoStore.setUserInfo(res.data)
    } else {
      ElMessage.error("获取用户信息失败,请先登录")
      router.push({path:'/login'})
    }
  })
}
getUserInfo()

const avatarSrc = ref(userInfoStore.userInfo.avatar ? userInfoStore.userInfo.avatar : defaultAvatar.value)

watch(() => userInfoStore.userInfo.avatar, (val) => {
  avatarSrc.value = val ? val : defaultAvatar.value
})

function onAvatarError() {
  avatarSrc.value = defaultAvatar.value
}
</script>

<template>
  <div class="user-layout">
    <!-- 顶部导航栏 -->
    <header class="user-header">
      <div class="header-container">
        <!-- 左侧logo或标题 -->
        <el-link underline="never" href="/user/search/list" class="logo">
          <h1 class="app-title">小众点评</h1>
        </el-link>

        <!-- 中间导航按钮 -->
        <nav class="main-nav">
          <router-link
              to="/user/search/list"
              class="nav-button"
              :class="{ active: $route.path.includes('/search') }"
          >
            <el-icon><Search /></el-icon>
            <span>商家搜索</span>
          </router-link>

          <router-link
              to="/user/collections"
              class="nav-button"
              :class="{ active: $route.path.includes('/collections') }"
          >
            <el-icon><Star /></el-icon>
            <span>收藏管理</span>
          </router-link>

          <router-link
              to="/user/comments"
              class="nav-button"
              :class="{ active: $route.path.includes('/comments') }"
          >
            <el-icon><ChatDotRound /></el-icon>
            <span>评价管理</span>
          </router-link>
        </nav>

        <!-- 右侧用户头像 -->
        <div class="user-avatar" style="display: flex; align-items: center;">
          <el-dropdown trigger="click">
            <div class="avatar-wrapper">
              <el-avatar :size="40" :src="avatarSrc" @error="onAvatarError" />
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="goToProfile">
                  <el-icon><User /></el-icon>
                  个人中心
                </el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">
                  <el-icon><SwitchButton /></el-icon>
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
          <div style="margin-left: 12px; white-space: nowrap;"><h5>用户：{{ userInfoStore.userInfo.userName }}</h5></div>
        </div>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="user-main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.user-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e2cac3 100%);
}

.user-header {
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
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 60px;
}

.app-title {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 10px;
  background: linear-gradient(to right, #ff7e5f, #feb47b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.logo h1 {
  font-size: 20px;
  color: #333;
  margin: 0;
}

.main-nav {
  display: flex;
  gap: 20px;
}

.nav-button {
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 8px 16px;
  border-radius: 4px;
  color: #666;
  text-decoration: none;
  transition: all 0.3s;
}

.nav-button:hover {
  background-color: #f5f5f5;
  color: #333;
}

.nav-button.active {
  background-color: #ecf5ff;
  color: #409eff;
}

.nav-button .el-icon {
  font-size: 18px;
}

.user-avatar {
  cursor: pointer;
}

.avatar-wrapper {
  display: flex;
  align-items: center;
}

.user-main {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 20px auto;
  padding: 0 20px;
}
</style>