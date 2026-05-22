import { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Select, Switch, Space, message, Tag } from 'antd'
import { EditOutlined } from '@ant-design/icons'
import { api } from '@/api'

export default function UserManage() {
  const [data, setData] = useState<unknown[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null)
  const [form] = Form.useForm()

  const fetchData = () => {
    setLoading(true)
    api.admin.users.list().then((res) => { setData((res.data as unknown[]) || []); setLoading(false) })
  }

  useEffect(() => { fetchData() }, [])

  const openEdit = (r: Record<string, unknown>) => {
    setEditing(r)
    form.setFieldsValue({ role: r.role, enabled: r.enabled, institution: r.institution })
    setModalOpen(true)
  }

  const handleSave = async () => {
    const v = await form.validateFields()
    await api.admin.users.update(editing!.id as number, v)
    message.success('已更新')
    setModalOpen(false); fetchData()
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '用户名', dataIndex: 'username', width: 120 },
    { title: '邮箱', dataIndex: 'email', width: 180 },
    { title: '机构', dataIndex: 'institution', width: 160 },
    {
      title: '角色', dataIndex: 'role', width: 80,
      render: (role: string) => <Tag color={role === 'ADMIN' ? 'red' : 'blue'}>{role}</Tag>,
    },
    {
      title: '状态', dataIndex: 'enabled', width: 70,
      render: (v: boolean) => <Tag color={v ? 'green' : 'default'}>{v ? '启用' : '禁用'}</Tag>,
    },
    {
      title: '操作', width: 80,
      render: (_: unknown, r: Record<string, unknown>) => (
        <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(r)} />
      ),
    },
  ]

  return (
    <div className="page-container">
      <h2>用户管理</h2>
      <Table columns={columns} dataSource={data as readonly Record<string, unknown>[]} rowKey="id" loading={loading} size="small" />
      <Modal title="编辑用户" open={modalOpen} onCancel={() => setModalOpen(false)} onOk={handleSave}>
        <Form form={form} layout="vertical">
          <Form.Item name="role" label="角色">
            <Select options={[{ label: '管理员', value: 'ADMIN' }, { label: '普通用户', value: 'USER' }]} />
          </Form.Item>
          <Form.Item name="enabled" label="启用" valuePropName="checked"><Switch /></Form.Item>
          <Form.Item name="institution" label="机构"><Select options={[{ label: '云南大学', value: '云南大学' }, { label: '贵州大学', value: '贵州大学' }, { label: '云贵高原科学数据中心', value: '云贵高原科学数据中心' }]} /></Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
