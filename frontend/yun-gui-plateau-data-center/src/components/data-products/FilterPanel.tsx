import { Space, Input, Select } from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { useEffect, useState } from 'react'
import { api } from '@/api'
import { useTranslation } from 'react-i18next'
import type { Category } from '@/types'

interface Props {
  onFilter: (filters: FilterValues) => void
}

export interface FilterValues {
  keyword: string
  category: string
  sortBy: string
}

export default function FilterPanel({ onFilter }: Props) {
  const { t } = useTranslation()
  const [categories, setCategories] = useState<Category[]>([])
  const [keyword, setKeyword] = useState('')
  const [category, setCategory] = useState('')
  const [sortBy, setSortBy] = useState('latest')

  useEffect(() => {
    api.dataProducts.getCategories().then((res) => setCategories(res.data))
  }, [])

  const triggerFilter = (overrides: Partial<FilterValues> = {}) => {
    const values = { keyword, category, sortBy, ...overrides }
    onFilter(values)
  }

  return (
    <div style={{ background: '#fff', padding: '20px 24px', borderRadius: 8, marginBottom: 24 }}>
      <Space wrap size={12}>
        <Input.Search
          placeholder={t('dataProducts.searchPlaceholder')}
          allowClear
          prefix={<SearchOutlined />}
          style={{ width: 320 }}
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onSearch={() => triggerFilter()}
        />
        <Select
          placeholder={t('dataProducts.allCategories')}
          allowClear
          style={{ width: 160 }}
          value={category || undefined}
          onChange={(val) => {
            setCategory(val || '')
            triggerFilter({ category: val || '' })
          }}
          options={categories.map((c) => ({ label: c.name, value: c.name }))}
        />
        <Select
          style={{ width: 140 }}
          value={sortBy}
          onChange={(val) => {
            setSortBy(val)
            triggerFilter({ sortBy: val })
          }}
          options={[
            { label: t('dataProducts.sortLatest'), value: 'latest' },
            { label: t('dataProducts.sortDownloads'), value: 'downloads' },
          ]}
        />
      </Space>
    </div>
  )
}
