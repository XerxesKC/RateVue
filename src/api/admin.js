import request from '@/utils/request'

//登录
export const adminLogin1 = admin =>  request.post('/api/admin/login', admin)

// 获取五星好评商户TOP20
export const getFiveStarMerchants = () => request.get('/api/admin/five-star-merchants')

// 获取评论数最多商户TOP20
export const getMostCommentedMerchants = () => request.get('/api/admin/most-commented-merchants')

// 获取评分最高商户TOP10
export const getHighestRatedMerchants = () => request.get('/api/admin/highest-rated-merchants')

// 获取商户评分分布
export const getRatingDistribution = () => request.get('/api/admin/rating-distribution')

// 获取用户增长数据
export const getUserGrowthData = () => request.get('/api/admin/user-growth')
