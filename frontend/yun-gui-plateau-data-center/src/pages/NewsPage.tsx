import { useEffect, useState, useCallback } from 'react'
import { Tabs, Pagination, Empty, Skeleton } from 'antd'
import { useTranslation } from 'react-i18next'
import { api } from '@/api'
import { PAGE_SIZE } from '@/utils'
import NewsCard from '@/components/news/NewsCard'
import NewsDetailDrawer from '@/components/news/NewsDetailDrawer'
import type { NewsItem } from '@/types'

export default function NewsPage() {
  const { t } = useTranslation()
  const [newsList, setNewsList] = useState<NewsItem[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [activeTab, setActiveTab] = useState('all')
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<NewsItem | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const fetchNews = useCallback(async () => {
    setLoading(true)
    const category = activeTab === 'all' ? undefined : activeTab
    const res = await api.news.getList({ page, pageSize: PAGE_SIZE, category })
    setNewsList(res.data.list)
    setTotal(res.data.total)
    setLoading(false)
  }, [page, activeTab])

  useEffect(() => {
    fetchNews()
  }, [fetchNews])

  const handleTabChange = (key: string) => {
    setActiveTab(key)
    setPage(1)
  }

  const handleClick = (news: NewsItem) => {
    setSelected(news)
    setDrawerOpen(true)
  }

  const tabItems = [
    { key: 'all', label: '全部' },
    { key: 'news', label: t('news.newsTab') },
    { key: 'academic', label: t('news.academicTab') },
    { key: 'notice', label: t('news.noticeTab') },
  ]

  return (
    <div className="page-container">
      <h2 className="section-title">{t('news.title')}</h2>

      <Tabs
        activeKey={activeTab}
        onChange={handleTabChange}
        items={tabItems}
        size="large"
        tabBarStyle={{ marginBottom: 24 }}
      />

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} active paragraph={{ rows: 3 }} />
          ))}
        </div>
      ) : newsList.length === 0 ? (
        <Empty description={t('news.noNews')} style={{ padding: 80 }} />
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {newsList.map((item) => (
              <NewsCard key={item.id} news={item} onClick={() => handleClick(item)} />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Pagination
              current={page}
              total={total}
              pageSize={PAGE_SIZE}
              onChange={setPage}
              showTotal={(t2) => `共 ${t2} 条新闻`}
              showSizeChanger={false}
            />
          </div>
        </>
      )}

      <NewsDetailDrawer
        open={drawerOpen}
        news={selected}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  )
}
