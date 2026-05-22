import { useEffect, useState } from 'react'
import { Tabs, Tag, Skeleton, Empty } from 'antd'
import { FileTextOutlined, SoundOutlined } from '@ant-design/icons'
import { api } from '@/api'
import { useTranslation } from 'react-i18next'
import type { DataProduct, NewsItem } from '@/types'

export default function LatestNewsList() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState('datasets')
  const [datasets, setDatasets] = useState<DataProduct[]>([])
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    if (activeTab === 'datasets') {
      api.dataProducts.getList({ page: 1, pageSize: 5, sortBy: 'latest' }).then((res) => {
        setDatasets(res.data.list)
        setLoading(false)
      })
    } else {
      api.news.getList({ page: 1, pageSize: 5 }).then((res) => {
        setNews(res.data.list)
        setLoading(false)
      })
    }
  }, [activeTab])

  const tabItems = [
    { key: 'datasets', label: t('home.latestData'), icon: <FileTextOutlined /> },
    { key: 'news', label: t('home.latestNews'), icon: <SoundOutlined /> },
  ]

  return (
    <div style={{ background: '#f5f7fa', padding: '64px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          centered
          size="large"
          tabBarStyle={{ marginBottom: 24 }}
        />

        {loading ? (
          <Skeleton active paragraph={{ rows: 5 }} />
        ) : activeTab === 'datasets' ? (
          datasets.length === 0 ? (
            <Empty description={t('dataProducts.noData')} />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {datasets.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '16px 0',
                    borderBottom: '1px solid #f0f0f0',
                    cursor: 'pointer',
                  }}
                  onClick={() =>
                    window.open(`/data-products?keyword=${encodeURIComponent(item.title)}`, '_self')
                  }
                >
                  <div>
                    <a style={{ fontSize: 15, fontWeight: 500 }}>{item.title}</a>
                    <div style={{ color: '#999', fontSize: 13, marginTop: 4 }}>
                      {item.author} | {item.publishDate} | 下载 {item.downloads} 次
                    </div>
                  </div>
                  <Tag color="blue">{item.category}</Tag>
                </div>
              ))}
            </div>
          )
        ) : news.length === 0 ? (
          <Empty description={t('news.noNews')} />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {news.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '16px 0',
                  borderBottom: '1px solid #f0f0f0',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <a style={{ fontSize: 15, fontWeight: 500 }}>{item.title}</a>
                  <div style={{ color: '#999', fontSize: 13, marginTop: 4 }}>
                    {item.source} | {item.publishDate}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
