import { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { Card, Skeleton } from 'antd'
import { useTranslation } from 'react-i18next'
import { api } from '@/api'

interface RankItem {
  name: string
  value: number
}

export default function DownloadsChart() {
  const { t } = useTranslation()
  const [data, setData] = useState<RankItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.dataProducts.getList({ page: 1, pageSize: 10, sortBy: 'downloads' }).then((res) => {
      const items = (res.data.list as Array<{ title: string; downloads: number }>).map((p) => ({
        name: p.title.length > 18 ? p.title.slice(0, 18) + '...' : p.title,
        value: p.downloads,
      }))
      setData(items.reverse())
      setLoading(false)
    })
  }, [])

  const option = {
    tooltip: { trigger: 'axis' as const, axisPointer: { type: 'shadow' as const } },
    grid: { left: 10, right: 30, top: 10, bottom: 10, containLabel: true },
    xAxis: { type: 'value' as const },
    yAxis: { type: 'category' as const, data: data.map((d) => d.name), axisLabel: { fontSize: 11 } },
    series: [
      {
        type: 'bar' as const,
        data: data.map((d) => d.value),
        itemStyle: {
          color: { type: 'linear' as const, x: 1, y: 0, x2: 0, y2: 0,
            colorStops: [
              { offset: 0, color: '#722ed1' },
              { offset: 0.5, color: '#1677ff' },
              { offset: 1, color: '#13c2c2' },
            ],
          },
          borderRadius: [0, 4, 4, 0],
        },
      },
    ],
  }

  if (loading) return <Skeleton active paragraph={{ rows: 8 }} />

  return (
    <Card title={t('dashboard.downloadsTitle')} style={{ height: '100%' }}>
      <ReactECharts option={option} style={{ height: 320 }} />
    </Card>
  )
}
