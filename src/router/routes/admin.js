import AdminLayout from '@/layouts/AdminLayout.vue'

const UserManagement = () => import('@/views/admin/UserManagement.vue')
const commentManagement = () => import('@/views/Admin/CommentManagement.vue')
const MerchantManagement = () => import('@/views/admin/MerchantManagement.vue')
const DataAnalysis = () => import('@/views/admin/DataAnalysis.vue')

export default {
    path: '/admin',
    component: AdminLayout,
    meta: {
        requiresAuth: true,
        role: 'admin',
        breadcrumb: ['管理后台']
    },
    children: [
        {
            path: 'users',
            name: 'userManagement',
            component: UserManagement,
            meta: {
                title: '用户管理',
                keepAlive: true,
                breadcrumb: ['管理后台', '用户管理']
            }
        },
        {
            path: 'comment',
            name: 'commentManagement',
            component: commentManagement,
            meta: {
                title: '评论管理',
                keepAlive: true,
                breadcrumb: ['管理后台', '评论管理']
            }
        },
        {
            path: 'merchants',
            name: 'merchantManagement',
            component: MerchantManagement,
            meta: {
                title: '商家管理',
                keepAlive: true,
                breadcrumb: ['管理后台', '商家管理']
            }
        },
        {
            path: 'analytics',
            name: 'dataAnalysis',
            component: DataAnalysis,
            meta: {
                title: '系统分析',
                breadcrumb: ['管理后台', '数据分析']
            }
        },
        // 默认重定向
        { path: '', redirect: { name: 'userManagement' } }
    ]
}