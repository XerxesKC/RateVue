<script setup>
import {Calendar, User, Lock, Shop} from "@element-plus/icons-vue";
import {ElMessage} from "element-plus";

import {ref} from "vue";
import {useRouter} from "vue-router";
import {userLogin1} from "@/api/user";
import {merchantLogin1} from "@/api/merchant";
import {adminLogin1} from "@/api/admin";

const router = useRouter()
const userName = ref('')
const userPassword = ref('')
const userLogin = () => {
  const user = {
    userName: userName.value,
    password: userPassword.value
  }
  userLogin1(user).then(res => {
    if (!res.data) {
      ElMessage({
        message: res.message,
        type: 'warning',
      })
    } else {
      ElMessage({
        message: '登陆成功',
        type: 'success',
      })
      router.push({ path: '/user' })
    }
  })
}
const register = () => {
  router.push({ path: '/register/user' })
}
const merchantName = ref('')
const merchantPassword = ref('')
const merchantLogin = () => {
  const merchant = {
    merchantName: merchantName.value,
    merchantPassword: merchantPassword.value
  }
  merchantLogin1(merchant).then(res => {
    if(!res.data){
      ElMessage({
        message: res.message,
        type: 'warning',
      })
    }else{
      ElMessage({
        message: '登陆成功',
        type: 'success',
      })
      router.push({path: '/merchant'})
    }
  })
}

const adminName = ref('')
const adminPassword = ref('')
const adminLogin = () => {
  const admin = {
    adminName: adminName.value,
    adminPassword: adminPassword.value
  }
  adminLogin1(admin).then(res => {
    if(!res.data){
      ElMessage({
        message: '管理员密码错误',
        type: 'warning',
      })
    }else{
      ElMessage({
        message: '登陆成功',
        type: 'success',
      })
      router.push({path: '/admin'})
    }
  })
}

const merchantRegister = () => {
  router.push({path: '/register/merchant'})
}
</script>

<template>
  <div class="login-container">
    <div class="login-header">
      <h1 class="app-title">小众点评</h1>
      <p class="app-subtitle">发现城市中的独特体验</p>
    </div>

    <div class="login-card">
      <el-tabs type="border-card" class="login-tabs" stretch>
        <el-tab-pane label="用户登录">
          <div class="form-container">
            <el-form ref="form">
              <el-form-item prop="userName">
                <el-input
                    v-model="userName"
                    clearable
                    placeholder="请输入用户名"
                    size="large"
                    :prefix-icon="User"
                ></el-input>
              </el-form-item>
              <el-form-item prop="userPassword">
                <el-input
                    v-model="userPassword"
                    clearable
                    placeholder="请输入密码"
                    show-password
                    size="large"
                    :prefix-icon="Lock"
                ></el-input>
              </el-form-item>
            </el-form>
            <div class="button-group">
              <el-button
                  type="primary"
                  @click="userLogin"
                  size="large"
                  round
                  class="login-btn"
              >登录</el-button>
              <el-button
                  @click="register"
                  size="large"
                  round
                  class="register-btn"
              >注册</el-button>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="商家登录">
          <div class="form-container">
            <el-form ref="form">
              <el-form-item prop="merchantName">
                <el-input
                    v-model="merchantName"
                    clearable
                    placeholder="请输入商家名称"
                    size="large"
                    :prefix-icon="Shop"
                ></el-input>
              </el-form-item>
              <el-form-item prop="merchantPassword">
                <el-input
                    v-model="merchantPassword"
                    clearable
                    placeholder="请输入密码"
                    show-password
                    size="large"
                    :prefix-icon="Lock"
                ></el-input>
              </el-form-item>
            </el-form>
            <div class="button-group">
              <el-button
                  type="primary"
                  @click="merchantLogin"
                  size="large"
                  round
                  class="login-btn"
              >登录</el-button>
              <el-button
                  @click="merchantRegister"
                  size="large"
                  round
                  class="register-btn"
              >注册</el-button>
            </div>
          </div>
        </el-tab-pane>

        <el-tab-pane label="管理员登录">
          <div class="form-container">
            <el-form ref="form">
              <el-form-item prop="adminName">
                <el-input
                    v-model="adminName"
                    clearable
                    placeholder="请输入管理员账号"
                    size="large"
                    :prefix-icon="User"
                ></el-input>
              </el-form-item>
              <el-form-item prop="adminPassword">
                <el-input
                    v-model="adminPassword"
                    clearable
                    placeholder="请输入密码"
                    show-password
                    size="large"
                    :prefix-icon="Lock"
                ></el-input>
              </el-form-item>
            </el-form>
            <div class="button-group">
              <el-button
                  type="primary"
                  @click="adminLogin"
                  size="large"
                  round
                  class="login-btn"
              >登录</el-button>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.login-container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #e2cac3 100%);
  padding: 20px;
  box-sizing: border-box;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
  color: #333;

  .app-title {
    font-size: 36px;
    font-weight: bold;
    margin-bottom: 10px;
    background: linear-gradient(to right, #ff7e5f, #feb47b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .app-subtitle {
    font-size: 16px;
    color: #666;
    margin: 0;
  }
}

.login-card {
  width: 100%;
  max-width: 450px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.login-tabs {
  :deep(.el-tabs__header) {
    background-color: #f8f8f8;
    margin: 0;
  }

  :deep(.el-tabs__item) {
    font-size: 16px;
    font-weight: 500;
    padding: 0 20px;
    height: 50px;
    line-height: 50px;
  }

  :deep(.el-tabs__content) {
    padding: 30px;
  }
}

.form-container {
  .el-form-item {
    margin-bottom: 25px;
  }

  .el-input {
    :deep(.el-input__inner) {
      height: 48px;
      line-height: 48px;
    }

    :deep(.el-input__prefix) {
      display: flex;
      align-items: center;
      padding-left: 10px;
    }
  }
}

.button-group {
  display: flex;
  justify-content: space-between;
  margin-top: 30px;

  .el-button {
    flex: 1;
    font-weight: 500;
    letter-spacing: 1px;
  }

  .login-btn {
    background: linear-gradient(to right, #ff7e5f, #feb47b);
    border: none;
    color: white;
    margin-right: 15px;

    &:hover {
      opacity: 0.9;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(254, 180, 123, 0.3);
    }
  }

  .register-btn {
    border-color: #dcdfe6;
    color: #666;

    &:hover {
      border-color: #c0c4cc;
      color: #333;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
    }
  }
}

@media (max-width: 768px) {
  .login-card {
    width: 90%;
  }

  .login-header {
    .app-title {
      font-size: 28px;
    }
  }
}
</style>