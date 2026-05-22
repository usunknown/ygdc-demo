import { Input } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAppStore } from '@/store'
import { useTranslation } from 'react-i18next'

export default function GlobalSearch({ compact = false }: { compact?: boolean }) {
  const { t } = useTranslation()
  const setSearchKeyword = useAppStore((s) => s.setSearchKeyword)
  const navigate = useNavigate()

  const handleSearch = (value: string) => {
    if (!value.trim()) return
    setSearchKeyword(value.trim())
    navigate(`/data-products?keyword=${encodeURIComponent(value.trim())}`)
  }

  if (compact) {
    return (
      <Input.Search
        placeholder={t('search.placeholder')}
        allowClear
        onSearch={handleSearch}
        size="small"
        style={{ width: 200 }}
        prefix={<SearchOutlined />}
      />
    )
  }

  return (
    <Input.Search
      placeholder={t('search.placeholder')}
      allowClear
      enterButton={<><SearchOutlined /> {t('search.placeholder')}</>}
      size="large"
      onSearch={handleSearch}
    />
  )
}
