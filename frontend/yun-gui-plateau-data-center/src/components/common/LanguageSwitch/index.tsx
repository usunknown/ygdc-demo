import { Button, Dropdown } from 'antd'
import { GlobalOutlined } from '@ant-design/icons'
import { useAppStore } from '@/store'
import { useTranslation } from 'react-i18next'

export default function LanguageSwitch() {
  const language = useAppStore((s) => s.language)
  const setLanguage = useAppStore((s) => s.setLanguage)
  const { i18n } = useTranslation()

  const items = [
    { key: 'zh-CN', label: '中文' },
    { key: 'en-US', label: 'English' },
  ]

  const handleClick = (lang: 'zh-CN' | 'en-US') => {
    setLanguage(lang)
    i18n.changeLanguage(lang)
  }

  return (
    <Dropdown
      menu={{
        items,
        onClick: ({ key }) => handleClick(key as 'zh-CN' | 'en-US'),
        selectedKeys: [language],
      }}
      placement="bottomRight"
    >
      <Button type="text" icon={<GlobalOutlined />} style={{ color: '#fff' }}>
        {language === 'zh-CN' ? '中文' : 'EN'}
      </Button>
    </Dropdown>
  )
}
