import request from '@/utils/request';

export const userInfoService = (id) => request.get(`/api/user/getById/${id}`);

//查询用户
export const userSearch = (searchParams) => request.get('/api/user/search', { params: searchParams });  // 确保使用get方法

//登录
export const userLogin1 = user =>  request.post('/api/user/login', user);

//注册
export const userRegister = userData => request.post('/api/user/register', userData);

//获取当前用户
export const getCurrentUser = () => request.get('/api/user/getInfo');

// 更新当前用户信息
export const updateCurrentUser = (userData) => request.post('/api/user/updateCurrentUser', userData);

// 获取用户列表
export const getUserList = (params) => request.get('/api/user/list', { params });

// 更新用户信息
export const updateUser = (userData) => request.post('/api/user/update', userData);

// 更新用户状态(冻结/解冻)
export const updateUserStatus = (userId, status) => request.post('/api/user/updateStatus', { userId, status });

// 删除用户
export const deleteUser = (userId) => request.post(`/api/user/deleteById`, null, {
    params: { userId }  // axios 会自动转为 /delete?userId=xxx
});

// 获取用户登录记录
export const getUserLoginRecords = (userId, params) => request.get(`/api/user/${userId}/loginRecords`, { params });

// 获取用户消费记录
export const getUserPaymentRecords = (userId, params) => request.get(`/api/user/${userId}/paymentRecords`, { params });

// 获取用户收藏记录
export const getUserFavoriteRecords = (userId, params) => request.get(`/api/user/${userId}/favoriteRecords`, { params });

//查询收藏
// 获取用户收藏列表
export const getUserCollect = (userId, params = {}) => {
    return request({
        url: '/api/favorite/search',
        method: 'get',
        params: {
            userId,
            pageNum: params.pageNum || 1,
            pageSize: params.pageSize || 10,
            ...params
        }
    })
}

// 根据用户和商户查询收藏ID
export const getFavoriteByUserAndMerchant = (userId, merchantId) => {
  return request({
    url: '/api/favorite/search',
    method: 'get',
    params: {
      userId,
      merchantId,
      pageNum: 1,
      pageSize: 1
    }
  })
}

// 添加收藏
export const addFavorite = (data) => {
  return request({
    url: '/api/favorite/insert',
    method: 'post',
    data
  })
}

// 删除收藏
export const deleteFavorite = (favoriteId) => {
    return request({
        url: '/api/favorite/delete',
        method: 'post',
        params: { favoriteId }
    })
}

// 更新收藏标签
// 更新收藏标签
export const updateFavorite = (favoriteId, tag) => {
    return request({
        url: '/api/favorite/update',
        method: 'post',
        data: {
            favoriteId,
            tag
        }
    })
}

//获得所有用户
export const getUsers1 = () => request.get('/api/user/getUsers', )
