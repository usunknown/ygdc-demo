import { useEffect, useState } from 'react'
import { Row, Col, Card, Statistic } from 'antd'
import { DatabaseOutlined, FileTextOutlined, InboxOutlined, TeamOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { api } from '@/api'

export default function AdminDashboard() {
  const [stats, setStats] = useState({ products: 0, news: 0, pending: 0, users: 0 })
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([
      api.dataProducts.getList({ page: 1, pageSize: 1 }),
      api.news.getList({ page: 1, pageSize: 1 }),
      api.admin.submissions.list('PENDING'),
      api.admin.users.list(),
    ]).then(([dp, news, subs, users]) => {
      setStats({
        products: (dp.data as { total: number }).total,
        news: (news.data as { total: number }).total,
        pending: (subs.data as unknown[]).length,
        users: (users.data as unknown[]).length,
      })
    })
  }, [])

  const cards = [
    { title: '数据产品', value: stats.products, icon: <DatabaseOutlined />, color: '#1677ff', path: '/admin/data-products' },
    { title: '新闻', value: stats.news, icon: <FileTextOutlined />, color: '#52c41a', path: '/admin/news' },
    { title: '待审核', value: stats.pending, icon: <InboxOutlined />, color: '#fa8c16', path: '/admin/submissions' },
    { title: '用户', value: stats.users, icon: <TeamOutlined />, color: '#722ed1', path: '/admin/users' },
  ]

  return (
    <div className="page-container">
      <h2 className="section-title">管理后台</h2>
      <Row gutter={[24, 24]}>
        {cards.map((c) => (
          <Col key={c.title} xs={12} sm={6}>
            <Card hoverable onClick={() => navigate(c.path)} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 32, color: c.color, marginBottom: 8 }}>{c.icon}</div>
              <Statistic title={c.title} value={c.value} />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  )
}
