import { useEffect, useState } from 'react'
import { Table, Button, Tag, Space, message } from 'antd'
import { CheckOutlined, CloseOutlined } from '@ant-design/icons'
import { api } from '@/api'

const statusColors: Record<string, string> = { PENDING: 'orange', APPROVED: 'green', REJECTED: 'red' }
const statusLabels: Record<string, string> = { PENDING: '待审核', APPROVED: '已通过', REJECTED: '已驳回' }

export default function SubmissionReview() {
  const [data, setData] = useState<unknown[]>([])
  const [loading, setLoading] = useState(false)
  const [statusFilter, setStatusFilter] = useState<string>('PENDING')

  const fetchData = () => {
    setLoading(true)
    api.admin.submissions.list(statusFilter || undefined).then((res) => {
      setData((res.data as unknown[]) || [])
      setLoading(false)
    })
  }

  useEffect(() => { fetchData() }, [statusFilter])

  const handleStatus = async (id: number, status: string) => {
    await api.admin.submissions.updateStatus(id, status)
    message.success(status === 'APPROVED' ? '已通过' : '已驳回')
    fetchData()
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '标题', dataIndex: 'title', ellipsis: true },
    { title: '联系人', dataIndex: 'contactName', width: 100 },
    { title: '邮箱', dataIndex: 'contactEmail', width: 180 },
    {
      title: '状态', dataIndex: 'status', width: 90,
      render: (s: string) => <Tag color={statusColors[s]}>{statusLabels[s] || s}</Tag>,
    },
    { title: '提交时间', dataIndex: 'createdAt', width: 170 },
    {
      title: '操作', width: 160,
      render: (_: unknown, r: Record<string, unknown>) =>
        r.status === 'PENDING' ? (
          <Space>
            <Button size="small" type="primary" icon={<CheckOutlined />} onClick={() => handleStatus(r.id as number, 'APPROVED')}>通过</Button>
            <Button size="small" danger icon={<CloseOutlined />} onClick={() => handleStatus(r.id as number, 'REJECTED')}>驳回</Button>
          </Space>
        ) : null,
    },
  ]

  return (
    <div className="page-container">
      <h2>数据汇交审核</h2>
      <div style={{ marginBottom: 16 }}>
        <Button type={statusFilter === 'PENDING' ? 'primary' : 'default'} onClick={() => setStatusFilter('PENDING')}>待审核</Button>
        <Button type={statusFilter === 'APPROVED' ? 'primary' : 'default'} onClick={() => setStatusFilter('APPROVED')} style={{ marginLeft: 8 }}>已通过</Button>
        <Button type={statusFilter === 'REJECTED' ? 'primary' : 'default'} onClick={() => setStatusFilter('REJECTED')} style={{ marginLeft: 8 }}>已驳回</Button>
      </div>
      <Table columns={columns} dataSource={data as readonly Record<string, unknown>[]} rowKey="id" loading={loading} size="small" />
    </div>
  )
}
