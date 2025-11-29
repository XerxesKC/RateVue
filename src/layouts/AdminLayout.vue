<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {
  User,
  Shop,
  DataAnalysis,
  SwitchButton, ChatDotRound
} from '@element-plus/icons-vue'

const router = useRouter()
const defaultAvatar = ref('https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png')

const handleLogout = () => {
  // 这里添加退出登录逻辑
  console.log('管理员退出登录')
  router.push('/login')
}
</script>

<template>
  <div class="admin-layout">
    <!-- 顶部导航栏 -->
    <header class="admin-header">
      <div class="header-container">
        <!-- 左侧logo或标题 -->
        <el-link underline="never" href="/admin/users" class="logo">
          <h1>系统管理后台</h1>
        </el-link>

        <!-- 中间导航按钮 -->
        <nav class="main-nav">
          <router-link
              to="/admin/users"
              class="nav-button"
              :class="{ active: $route.path.includes('/users') }"
          >
            <el-icon><User /></el-icon>
            <span>用户管理</span>
          </router-link>

          <router-link
              to="/admin/comment"
              class="nav-button"
              :class="{ active: $route.path.includes('/comment') }"
          >
            <el-icon><ChatDotRound /></el-icon>
            <span>评论管理</span>
          </router-link>

          <router-link
              to="/admin/merchants"
              class="nav-button"
              :class="{ active: $route.path.includes('/merchants') }"
          >
            <el-icon><Shop /></el-icon>
            <span>商家管理</span>
          </router-link>

          <router-link
              to="/admin/analytics"
              class="nav-button"
              :class="{ active: $route.path.includes('/analytics') }"
          >
            <el-icon><DataAnalysis /></el-icon>
            <span>数据分析</span>
          </router-link>
        </nav>

        <!-- 右侧退出登录 -->
        <div class="admin-controls">
          <el-dropdown trigger="click">
            <div class="admin-avatar">
              <el-avatar :size="36" :src="defaultAvatar" />
            </div>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="handleLogout">
                  <el-icon><SwitchButton /></el-icon>
                  <span>退出登录</span>
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="admin-main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e2cac3 100%);
}

.admin-header {
  background-color: #22008f;
  color: white;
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
  padding: 0 24px;
  height: 64px;
}

.logo h1 {
  font-size: 20px;
  color: #fff;
  margin: 0;
  font-weight: 600;
}

.main-nav {
  display: flex;
  gap: 20px;
  margin-left: 40px;
}

.nav-button {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 4px;
  color: rgba(255, 255, 255, 0.65);
  text-decoration: none;
  transition: all 0.3s;
  font-size: 14px;
}

.nav-button:hover {
  color: #fff;
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-button.active {
  color: #fff;
  background-color: #1890ff;
}

.nav-button .el-icon {
  font-size: 18px;
}

.admin-controls {
  margin-left: auto;
  display: flex;
  align-items: center;
}

.admin-avatar {
  cursor: pointer;
  transition: all 0.3s;
}

.admin-avatar:hover {
  opacity: 0.8;
}

.admin-main {
  flex: 1;
  max-width: 1400px;
  width: 100%;
  margin: 24px auto;
  padding: 0 24px;
}

/* 下拉菜单样式覆盖 */
:deep(.el-dropdown-menu) {
  background-color: #fff;
  border: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

:deep(.el-dropdown-menu__item) {
  padding: 8px 16px;
  color: #333;
}

:deep(.el-dropdown-menu__item:hover) {
  background-color: #f5f5f5;
  color: #1890ff;
}

:deep(.el-dropdown-menu__item .el-icon) {
  margin-right: 8px;
}
</style>