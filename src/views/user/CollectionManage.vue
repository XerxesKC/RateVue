<template>
  <div class="merchant-list-page">
    <!-- 商户列表 -->
    <el-card>
      <!-- 批量操作按钮 -->
      <div style="margin-bottom: 16px">
        <el-button type="danger" :disabled="selectedMerchants.length === 0" @click="batchRemoveFavorite">
          批量取消收藏 ({{ selectedMerchants.length }})
        </el-button>
      </div>

      <el-table
          :data="merchants"
          style="width: 100%"
          @selection-change="handleSelectionChange"
          @select="handleSelect"
          @select-all="handleSelectAll"
      >

        <el-table-column type="selection" width="55" />
        <el-table-column prop="merchantName" label="名称" width="150" />
        <el-table-column prop="description" label="描述" width="150" />
        <el-table-column prop="tag" label="标签" width="80" />
        <el-table-column prop="contactPhone" label="联系电话" width="120" />
        <el-table-column prop="address" label="地址" width="180" />
        <el-table-column prop="avgRating" label="评分" width="80" />
        <el-table-column prop="priceLevel" label="人均消费" width="80" />
        <el-table-column prop="businessHours" label="营业时间" width="120" />
        <el-table-column label="操作" width="300">
          <template #default="scope">
            <el-button type="primary" size="small" @click="viewMerchantDetails(scope.row)">查看详情</el-button>
            <el-button type="primary" size="small" @click="updateFavoriteTag(scope.row)">修改标签</el-button>
            <el-button type="danger" size="small" @click="removeFavoriteById(scope.row)">取消收藏</el-button>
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
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserInfoStore } from '@/stores/userInfo';
import {getUserCollect, getFavoriteByUserAndMerchant, deleteFavorite, updateFavorite} from "@/api/user";
import {ElMessage, ElMessageBox} from "element-plus";

const userInfoStore = useUserInfoStore();

const merchants = ref([])
const selectedMerchants = ref([]) // 存储选中的商户
const total = ref(0)

const searchForm = ref({
  userId: userInfoStore.userInfo.userId || '',
  minScore: '',
  maxScore: '',
  minPrice: '',
  maxPrice: '',
  sortBy: '',
  pageNum: 1,
  pageSize: 10
})

// 处理选择变化
const handleSelectionChange = (selection) => {
  selectedMerchants.value = selection
  console.log('当前所有选中行:', selection)
}

// 处理单行选择/取消选择
const handleSelect = (selection, row) => {
  console.log('单行选择变化:', {
    action: selection.includes(row) ? '选中' : '取消选中',
    row: row,
    currentSelection: selection
  })
}

// 处理全选/取消全选
const handleSelectAll = (selection) => {
  console.log('全选变化:', {
    action: selection.length > 0 ? '全选' : '取消全选',
    selectedCount: selection.length,
    currentSelection: selection
  })
}

// 批量删除收藏
const batchRemoveFavorite = async () => {
  try {
    console.log('准备批量删除的商户:', selectedMerchants.value)

    await ElMessageBox.confirm(
        `确定要取消收藏这 ${selectedMerchants.value.length} 个商户吗？`,
        '提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
    )

    // 获取所有收藏ID
    const userId = userInfoStore.userInfo.userId
    const deletePromises = selectedMerchants.value.map(async merchant => {
      console.log('正在处理商户:', merchant.merchantName, merchant.merchantId)
      const res = await getFavoriteByUserAndMerchant(userId, merchant.merchantId)
      if (res.data && res.data.records.length > 0) {
        console.log('找到收藏记录:', res.data.records[0].favoriteId)
        return deleteFavorite(res.data.records[0].favoriteId)
      }
      console.warn('未找到收藏记录:', merchant.merchantId)
      return Promise.resolve()
    })

    await Promise.all(deletePromises)
    ElMessage.success(`成功取消收藏 ${selectedMerchants.value.length} 个商户`)
    selectedMerchants.value = [] // 清空选择
    search() // 刷新列表
  } catch (error) {
    if (error !== 'cancel') {
      console.error('批量取消收藏失败:', error)
      ElMessage.error('批量取消收藏失败')
    }
  }
}

const pageNoChange = (value) => {
  searchForm.pageNum = value
  search()
}

const handleSizeChange = (value) => {
  searchForm.pageSize = value
  search()
}

const search = async () => {
  console.log('正在搜索商户列表...')
  const res = await getUserCollect(
      searchForm.value.userId,
      {
        pageNum: searchForm.value.pageNum,
        pageSize: searchForm.value.pageSize,
      }
  )
  console.log('获取到的商户列表:', res.data)
  merchants.value = res.data.records
  total.value = res.data.total
}

const removeFavoriteById = async (row) => {
  try {
    console.log('准备删除单个收藏:', row)
    // 1. 获取当前用户ID
    const userId = userInfoStore.userInfo.userId

    // 2. 查询收藏ID
    const res = await getFavoriteByUserAndMerchant(userId, row.merchantId)
    console.log('收藏查询结果:', res.data)

    if (!res.data || res.data.records.length === 0) {
      console.warn('未找到收藏记录')
      ElMessage.warning('未找到收藏记录')
      return
    }

    const favoriteId = res.data.records[0].favoriteId
    console.log('获取到的收藏ID:', favoriteId)

    // 3. 确认删除
    await ElMessageBox.confirm(
        '确定要取消收藏该商户吗？',
        '提示',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        }
    )

    // 4. 执行删除
    console.log('正在删除收藏:', favoriteId)
    await deleteFavorite(favoriteId)
    ElMessage.success('取消收藏成功')
    search()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('删除失败:', error)
      ElMessage.error('取消收藏失败')
    }
  }
}

const updateFavoriteTag = async (row) => {
  try {
    console.log('准备修改标签:', row)
    const userId = userInfoStore.userInfo.userId
    const res = await getFavoriteByUserAndMerchant(userId, row.merchantId)
    console.log('收藏查询结果:', res.data)

    const favoriteId = res.data.records[0].favoriteId
    console.log('获取到的收藏ID:', favoriteId)

    const { value: newTag } = await ElMessageBox.prompt(
        '请输入新的标签',
        '修改标签',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          inputValue: row.tag || '',
          inputPattern: /^[\u4e00-\u9fa5\w,]{1,8}$/,
          inputErrorMessage: '标签必须为1-8个字符且不能包含空格',
          inputPlaceholder: '请输入1-8个字符的标签'
        }
    )

    console.log('新标签:', newTag)
    await updateFavorite(favoriteId, newTag)
    ElMessage.success('标签已更新')
    search()
  } catch (error) {
    if (error !== 'cancel') {
      console.error('修改标签失败:', error)
      ElMessage.error('修改标签失败')
    }
  }
}

onMounted(() => {
  console.log('组件挂载，用户ID:', userInfoStore.userInfo.userId)
  search()
})

import { useRouter } from 'vue-router'

const router = useRouter()

// 查看商户详情
const viewMerchantDetails = (row) => {
  if (!row || !row.merchantId) {
    ElMessage.error('无效的商户信息')
    return
  }
  router.push({
    path: `/user/shop/${row.merchantId}`
  })
}
</script>

<style scoped>
.merchant-list-page { padding: 20px; }
.category-row { margin-bottom: 12px; }
</style>