import { Layout, FloatButton } from 'antd'
import { Outlet } from 'react-router-dom'
import AppHeader from './AppHeader'
import AppFooter from './AppFooter'

const { Content } = Layout

export default function AppLayout() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <AppHeader />
      <Content style={{ background: '#f5f7fa' }}>
        <Outlet />
      </Content>
      <AppFooter />
      <FloatButton.BackTop />
    </Layout>
  )
}
