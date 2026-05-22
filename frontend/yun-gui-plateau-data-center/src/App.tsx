import { RouterProvider } from 'react-router-dom'
import { ConfigProvider, type ThemeConfig } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import enUS from 'antd/locale/en_US'
import { router } from '@/router'
import { useAppStore } from '@/store'
import ErrorBoundary from '@/components/common/ErrorBoundary'
import LoginModal from '@/components/auth/LoginModal'
import RegisterModal from '@/components/auth/RegisterModal'

const antdLocales = {
  'zh-CN': zhCN,
  'en-US': enUS,
}

const theme: ThemeConfig = {
  token: {
    colorPrimary: '#1a5f8a',
    borderRadius: 6,
    fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`,
  },
  components: {
    Layout: {
      headerBg: '#0d3b66',
    },
    Menu: {
      darkItemBg: 'transparent',
      darkItemSelectedBg: 'rgba(255,255,255,0.15)',
    },
  },
}

export default function App() {
  const language = useAppStore((s) => s.language)

  return (
    <ErrorBoundary>
      <ConfigProvider locale={antdLocales[language]} theme={theme}>
        <RouterProvider router={router} />
        <LoginModal />
        <RegisterModal />
      </ConfigProvider>
    </ErrorBoundary>
  )
}
