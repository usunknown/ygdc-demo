import { useEffect, useState } from 'react'
import { Row, Col, Statistic } from 'antd'
import {
  DatabaseOutlined,
  CloudDownloadOutlined,
  TeamOutlined,
  BankOutlined,
} from '@ant-design/icons'
import { api } from '@/api'
import { useTranslation } from 'react-i18next'

export default function StatisticsBar() {
  const { t } = useTranslation()
  const [stats, setStats] = useState({ datasets: 0, downloads: '', users: 0, partners: 0 })

  useEffect(() => {
    api.statistics.getOverview().then((res) => setStats(res.data))
  }, [])

  const items = [
    { key: 'datasets', icon: <DatabaseOutlined />, color: '#1677ff' },
    { key: 'downloads', icon: <CloudDownloadOutlined />, color: '#52c41a' },
    { key: 'users', icon: <TeamOutlined />, color: '#fa8c16' },
    { key: 'partners', icon: <BankOutlined />, color: '#722ed1' },
  ]

  return (
    <div style={{ background: '#fff', padding: '48px 24px', borderBottom: '1px solid #f0f0f0' }}>
      <Row gutter={[32, 24]} justify="center" style={{ maxWidth: 1000, margin: '0 auto' }}>
        {items.map((item) => (
          <Col key={item.key} xs={12} sm={6}>
            <div style={{ textAlign: 'center' }}>
              <div
                style={{
                  fontSize: 40,
                  color: item.color,
                  marginBottom: 8,
                }}
              >
                {item.icon}
              </div>
              <Statistic
                value={stats[item.key as keyof typeof stats]}
                title={String(t(`home.stats.${item.key}`))}
                styles={{ content: { fontSize: 28, fontWeight: 700 } }}
              />
            </div>
          </Col>
        ))}
      </Row>
    </div>
  )
}
