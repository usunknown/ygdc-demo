import { createBrowserRouter, Navigate } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Spin } from 'antd'
import AppLayout from '@/components/layout/AppLayout'

const HomePage = lazy(() => import('@/pages/HomePage'))
const DataProductsPage = lazy(() => import('@/pages/DataProductsPage'))
const NewsPage = lazy(() => import('@/pages/NewsPage'))
const DataSubmissionPage = lazy(() => import('@/pages/DataSubmissionPage'))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'))
const AdminGuard = lazy(() => import('@/pages/admin/AdminGuard'))
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'))
const ProductManage = lazy(() => import('@/pages/admin/ProductManage'))
const NewsManage = lazy(() => import('@/pages/admin/NewsManage'))
const CategoryManage = lazy(() => import('@/pages/admin/CategoryManage'))
const UserManage = lazy(() => import('@/pages/admin/UserManage'))
const SubmissionReview = lazy(() => import('@/pages/admin/SubmissionReview'))

const LazyLoad = ({ children }: { children: React.ReactNode }) => (
  <Suspense
    fallback={
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 400 }}>
        <Spin size="large" />
      </div>
    }
  >
    {children}
  </Suspense>
)

const LazyGuard = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<Spin size="large" />}>
    <AdminGuard>{children}</AdminGuard>
  </Suspense>
)

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <LazyLoad><HomePage /></LazyLoad> },
      { path: 'data-products', element: <LazyLoad><DataProductsPage /></LazyLoad> },
      { path: 'news', element: <LazyLoad><NewsPage /></LazyLoad> },
      { path: 'dashboard', element: <LazyLoad><DashboardPage /></LazyLoad> },
      { path: 'data-submission', element: <LazyLoad><DataSubmissionPage /></LazyLoad> },
      {
        path: 'admin',
        element: <LazyGuard><LazyLoad><AdminDashboard /></LazyLoad></LazyGuard>,
      },
      {
        path: 'admin/data-products',
        element: <LazyGuard><LazyLoad><ProductManage /></LazyLoad></LazyGuard>,
      },
      {
        path: 'admin/news',
        element: <LazyGuard><LazyLoad><NewsManage /></LazyLoad></LazyGuard>,
      },
      {
        path: 'admin/categories',
        element: <LazyGuard><LazyLoad><CategoryManage /></LazyLoad></LazyGuard>,
      },
      {
        path: 'admin/submissions',
        element: <LazyGuard><LazyLoad><SubmissionReview /></LazyLoad></LazyGuard>,
      },
      {
        path: 'admin/users',
        element: <LazyGuard><LazyLoad><UserManage /></LazyLoad></LazyGuard>,
      },
      { path: '404', element: <LazyLoad><NotFoundPage /></LazyLoad> },
      { path: '*', element: <Navigate to="/404" replace /> },
    ],
  },
])
