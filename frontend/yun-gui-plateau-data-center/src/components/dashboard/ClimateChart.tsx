import { useEffect, useState, useCallback } from 'react'
import ReactECharts from 'echarts-for-react'
import { Card, Select, Skeleton, Space, Tag } from 'antd'
import { EnvironmentOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import axios from 'axios'

interface ClimatePoint {
  year: number
  temp: number
  precip: number
}

interface StationInfo {
  name: string
  lat: number
  lon: number
  elevation: number
}

const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export default function ClimateChart() {
  const { t } = useTranslation()
  const [data, setData] = useState<ClimatePoint[]>([])
  const [stations, setStations] = useState<StationInfo[]>([])
  const [station, setStation] = useState('昆明')
  const [loading, setLoading] = useState(true)
  const [stationInfo, setStationInfo] = useState<StationInfo | null>(null)

  useEffect(() => {
    axios.get(`${BASE}/statistics/climate/stations`).then((res) => {
      if (res.data.code === 200) {
        const list = res.data.data as StationInfo[]
        setStations(list)
        if (list.length > 0) setStationInfo(list[0])
      }
    }).catch(() => {
      // Fallback: hardcoded station list
      setStations([
        { name: '昆明', lat: 25.04, lon: 102.72, elevation: 1891 },
        { name: '贵阳', lat: 26.65, lon: 106.63, elevation: 1071 },
      ])
    })
  }, [])

  const fetchData = useCallback((st: string) => {
    setLoading(true)
    axios.get(`${BASE}/statistics/climate`, { params: { station: st } }).then((res) => {
      if (res.data.code === 200) {
        const list = (res.data.data as ClimatePoint[]).map((d) => ({
          ...d,
          temp: Number(d.temp),
          precip: Number(d.precip),
        }))
        setData(list)
        const info = stations.find((s) => s.name === st)
        if (info) setStationInfo(info)
      }
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [stations])

  useEffect(() => {
    if (station) fetchData(station)
  }, [station, fetchData])

  const tempRange = data.length > 0
    ? [Math.floor(Math.min(...data.map((d) => d.temp)) - 1), Math.ceil(Math.max(...data.map((d) => d.temp)) + 1)]
    : [10, 24]
  const precipRange = data.length > 0
    ? [Math.floor(Math.min(...data.map((d) => d.precip)) * 0.7), Math.ceil(Math.max(...data.map((d) => d.precip)) * 1.1)]
    : [500, 1500]

  const option = {
    tooltip: { trigger: 'axis' as const },
    legend: { data: [t('dashboard.temp'), t('dashboard.precip')], bottom: 0 },
    grid: { left: 55, right: 55, top: 20, bottom: 40 },
    xAxis: { type: 'category' as const, data: data.map((d) => String(d.year)), axisLabel: { fontSize: 11 } },
    yAxis: [
      { type: 'value' as const, name: '°C', min: tempRange[0], max: tempRange[1], splitNumber: 5 },
      { type: 'value' as const, name: 'mm', min: precipRange[0], max: precipRange[1], splitNumber: 5, splitLine: { show: false } },
    ],
    series: [
      {
        name: t('dashboard.temp'),
        type: 'line' as const,
        data: data.map((d) => d.temp),
        smooth: true,
        itemStyle: { color: '#ff6b6b' },
        areaStyle: { color: 'rgba(255,107,107,0.1)' },
      },
      {
        name: t('dashboard.precip'),
        type: 'line' as const,
        yAxisIndex: 1,
        data: data.map((d) => d.precip),
        smooth: true,
        itemStyle: { color: '#4ecdc4' },
        areaStyle: { color: 'rgba(78,205,196,0.1)' },
      },
    ],
  }

  if (loading && data.length === 0) return <Skeleton active paragraph={{ rows: 8 }} />

  return (
    <Card
      title={t('dashboard.climateTitle')}
      extra={
        <Space>
          {stationInfo && (
            <Tag icon={<EnvironmentOutlined />} color="blue">
              {stationInfo.name} {stationInfo.elevation}m
            </Tag>
          )}
          <Select
            value={station}
            onChange={setStation}
            style={{ width: 100 }}
            options={stations.map((s) => ({ label: s.name, value: s.name }))}
          />
        </Space>
      }
      style={{ height: '100%' }}
    >
      <ReactECharts option={option} style={{ height: 320 }} />
    </Card>
  )
}
