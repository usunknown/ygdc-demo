import { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { Card, Skeleton } from 'antd'
import { useTranslation } from 'react-i18next'
import { api } from '@/api'

interface CategoryItem {
  name: string
  value: number
}

export default function CategoryChart() {
  const { t } = useTranslation()
  const [data, setData] = useState<CategoryItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.dataProducts.getCategories().then((res) => {
      const items = (res.data as Array<{ name: string; count: number }>).map((c) => ({
        name: c.name,
        value: c.count || 0,
      }))
      setData(items)
      setLoading(false)
    })
  }, [])

  const option = {
    tooltip: { trigger: 'item' as const, formatter: '{b}: {c} ({d}%)' },
    legend: { orient: 'vertical' as const, right: 0, top: 'center' },
    series: [
      {
        type: 'pie' as const,
        radius: ['50%', '75%'],
        center: ['35%', '50%'],
        data,
        label: { show: false },
        emphasis: {
          label: { show: true, fontSize: 14, fontWeight: 'bold' },
        },
        itemStyle: { borderRadius: 4, borderColor: '#fff', borderWidth: 2 },
      },
    ],
    color: ['#1677ff', '#13c2c2', '#52c41a', '#fa8c16', '#722ed1', '#eb2f96'],
  }

  if (loading) return <Skeleton active paragraph={{ rows: 6 }} />

  return (
    <Card title={t('dashboard.categoryTitle')} style={{ height: '100%' }}>
      <ReactECharts option={option} style={{ height: 300 }} />
    </Card>
  )
}
