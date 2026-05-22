import { useEffect, useState } from 'react'
import { Layout, Menu, Button, Space } from 'antd'
import {
  HomeOutlined,
  DatabaseOutlined,
  FileTextOutlined,
  CloudUploadOutlined,
  UserOutlined,
  BarChartOutlined,
  SettingOutlined,
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '@/store'
import GlobalSearch from '@/components/common/GlobalSearch'
import LanguageSwitch from '@/components/common/LanguageSwitch'
import { SITE_INFO } from '@/utils'

const { Header } = Layout

export default function AppHeader() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const openLoginModal = useAuthStore((s) => s.openLoginModal)
  const openRegisterModal = useAuthStore((s) => s.openRegisterModal)
  const isAdmin = useAuthStore((s) => s.isAdmin)
  const [overlayOpacity, setOverlayOpacity] = useState(0)

  const isHome = location.pathname === '/'

  useEffect(() => {
    if (!isHome) {
      setOverlayOpacity(1)
      return
    }

    const onScroll = () => {
      const scrollY = window.scrollY
      // Fade in gradient between 300px and 480px scroll
      if (scrollY < 300) setOverlayOpacity(0)
      else if (scrollY > 480) setOverlayOpacity(1)
      else setOverlayOpacity((scrollY - 300) / 180)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  const navItems = [
    { key: '/', label: t('nav.home'), icon: <HomeOutlined /> },
    { key: '/data-products', label: t('nav.dataProducts'), icon: <DatabaseOutlined /> },
    { key: '/news', label: t('nav.news'), icon: <FileTextOutlined /> },
    { key: '/dashboard', label: t('nav.dashboard'), icon: <BarChartOutlined /> },
    { key: '/data-submission', label: t('nav.submission'), icon: <CloudUploadOutlined /> },
    ...(isAdmin ? [{ key: '/admin', label: t('nav.admin'), icon: <SettingOutlined /> }] : []),
  ]

  const selectedKey = navItems.find((item) =>
    item.key === '/' ? location.pathname === '/' : location.pathname.startsWith(item.key),
  )?.key || '/'

  return (
    <Header
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: 'transparent',
        padding: '0 24px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        height: 64,
        isolation: 'isolate',
      }}
    >
      {/* Gradient background overlay — fades in on scroll */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          background: 'linear-gradient(135deg, #0d3b66 0%, #1a5f8a 100%)',
          opacity: overlayOpacity,
          transition: 'opacity 0.2s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Logo & Site Name */}
      <div
        style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', flexShrink: 0 }}
        onClick={() => navigate('/')}
      >
        <DatabaseOutlined style={{ fontSize: 28, color: '#fff', marginRight: 10 }} />
        <span style={{ color: '#fff', fontSize: 18, fontWeight: 600, whiteSpace: 'nowrap' }}>
          {SITE_INFO.name}
        </span>
      </div>

      {/* Navigation */}
      <Menu
        mode="horizontal"
        selectedKeys={[selectedKey]}
        items={navItems}
        onClick={({ key }) => navigate(key)}
        style={{
          flex: 1,
          minWidth: 0,
          background: 'transparent',
          borderBottom: 'none',
          justifyContent: 'center',
        }}
        theme="dark"
      />

      {/* Right side actions */}
      <Space size={8} style={{ flexShrink: 0 }}>
        <GlobalSearch compact />
        <LanguageSwitch />
        {isAuthenticated ? (
          <Space size={4}>
            <Button type="text" icon={<UserOutlined />} style={{ color: '#fff' }}>
              {user?.username}
            </Button>
            <Button type="text" style={{ color: 'rgba(255,255,255,0.7)' }} onClick={logout}>
              {t('auth.logout')}
            </Button>
          </Space>
        ) : (
          <Space size={4}>
            <Button type="primary" size="small" onClick={openLoginModal} style={{ fontWeight: 500 }}>
              {t('auth.login')}
            </Button>
            <Button
              size="small"
              ghost
              onClick={openRegisterModal}
              style={{ color: '#fff', borderColor: '#fff', fontWeight: 500 }}
            >
              {t('auth.register')}
            </Button>
          </Space>
        )}
      </Space>
    </Header>
  )
}
