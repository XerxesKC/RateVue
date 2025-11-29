import request from '@/utils/request';
export const searchComment = (query) => request.get('/api/comment/selectByMerchantId', { params: query });
export const searchUserComment = (query) => request.get('/api/comment/getCommentsByUserId', { params: query });
export const searchPostComment = (query) => request.get('/api/comment/selectByMerchantIdAndPostId', { params: query });
//获得该商家动态的所有评论
export const getMerchantPostComments1 = merchantId => request.get('/api/comment/getMerchantPostComments', {params: {merchantId}})

//获得该商家的所有评论
export const getMerchantComments1 = merchantId => request.get('/api/comment/getMerchantComments', {params: {merchantId}})

//获得所有评论
export const getComments1 = () => request.get('/api/comment/getComments');

export const addComment = (comment) => request.post('/api/comment/add', comment)

//管理员删除评论
export const deleteComment1 = (comment) => request.post('/api/comment/deleteComment',  comment );

//管理员审核评论通过
export const changeCommentStatus1 = (comment) => request.post('/api/comment/changeCommentStatus',  comment );

//用户self删除评论
export const deleteComment = (commentId) => request.post('/api/comment/userDelete', { commentId });
// 添加回复
export const addReply = (reply) => {return request.post('/api/reply/add', reply)}

// 查询某评论下，回复给某人的所有回复
export const queryReplies = (commentId, replyTo) => {
    return request.get('/api/reply/queryByCommentAndUser', {
        params: { commentId, replyTo }
    })
}