import { useEffect, useState } from 'react'
import ReactECharts from 'echarts-for-react'
import { Card, Skeleton } from 'antd'
import { useTranslation } from 'react-i18next'

interface TrendPoint {
  month: string
  total: number
}

export default function UserChart() {
  const { t } = useTranslation()
  const [data, setData] = useState<TrendPoint[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Mock user growth — real API: GET /api/statistics/users-trend
    const mockData: TrendPoint[] = [
      { month: '2023-01', total: 8500 },
      { month: '2023-03', total: 10200 },
      { month: '2023-05', total: 11800 },
      { month: '2023-07', total: 14100 },
      { month: '2023-09', total: 16800 },
      { month: '2023-11', total: 19500 },
      { month: '2024-01', total: 22300 },
      { month: '2024-03', total: 25800 },
      { month: '2024-05', total: 29200 },
      { month: '2024-07', total: 31842 },
    ]
    setData(mockData)
    setLoading(false)
  }, [])

  const option = {
    tooltip: { trigger: 'axis' as const },
    grid: { left: 50, right: 20, top: 20, bottom: 30 },
    xAxis: { type: 'category' as const, data: data.map((d) => d.month), axisLabel: { rotate: 30, fontSize: 11 } },
    yAxis: { type: 'value' as const, name: t('dashboard.users') },
    series: [
      {
        name: t('dashboard.users'),
        type: 'line' as const,
        data: data.map((d) => d.total),
        smooth: true,
        areaStyle: { color: 'rgba(22,119,255,0.15)' },
        itemStyle: { color: '#1677ff' },
      },
    ],
  }

  if (loading) return <Skeleton active paragraph={{ rows: 6 }} />

  return (
    <Card title={t('dashboard.userTitle')} style={{ height: '100%' }}>
      <ReactECharts option={option} style={{ height: 280 }} />
    </Card>
  )
}
