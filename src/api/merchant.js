import request from '@/utils/request'
import merchant from "@/router/routes/merchant";
import {List} from "@element-plus/icons-vue";

// 获取商家多条件搜索结果
export const merchantSearchService = (query) => request.post('/api/merchant/search', query);

// 获取所有商家，支持分页参数
export const merchantList = (params) => request.post('/api/merchant/list', { params });

// 获取部分商家列表（分页+搜索）
export const getMerchantList = (params) => request.get('/api/merchant/getList', { params })

//登录
export const merchantLogin1 = merchant =>  request.post('/api/merchant/login', merchant)

//注册
export const merchantRegister1 = merchant =>  request.post('/api/merchant/insert', merchant)

//获得所有父类别
export const getParentList1 = () =>  request.get('/api/category/getParentList')

//获取当前商家
export const getCurrentMerchant = () => request.get('/api/merchant/getInfo');

//修改商家信息
export const updateMerchant = merchant => request.post('/api/merchant/update', merchant);

//根据id获取商家
export const selectById = id => request.get('/api/merchant/selectById', { params: { id } });

// 审核商家
export const verifyMerchant = (data) => request({
    url: '/api/merchant/verify',
    method: 'post',
    params: {  // 使用params会转换为URL查询参数
        merchantId: data.merchantId,
        verificationStatus: data.status,
        review: data.review || ''
    },
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded' // 适合表单格式
    }
})

// 冻结/解冻商家
export const toggleMerchantStatus = (data) => request.post('/api/merchant/status',
    new URLSearchParams({
        merchantId: data.merchantId,
        status: data.status
    }), {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    }
)

// 删除商家
export const deleteMerchant = (merchantId) => request.post('/api/merchant/deleteById', null, {
    params: { merchantId }
})

// 上传商家图片
export const uploadMerchantImage = (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return request.post('/api/file/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    })
}

