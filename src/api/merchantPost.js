import request from '@/utils/request'

//添加动态
export const merchantInsert= content => request.post('/api/merchantpost/postInsert', content)

//获得所有动态
export const getContents1 = merchantId => request.get('/api/merchantpost/getContents', {params: {merchantId}})

//删除动态
export const removeContentById= merchantPost => request.post('/api/merchantpost/deleteContent', merchantPost)

//增加点赞量
export const addLikeCount= merchantPost => request.post('/api/merchantpost/addLikeCount', merchantPost)