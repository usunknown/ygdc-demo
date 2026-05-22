import { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, Popconfirm, Space, message } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { api } from '@/api'

export default function CategoryManage() {
  const [data, setData] = useState<unknown[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null)
  const [form] = Form.useForm()

  const fetchData = () => {
    setLoading(true)
    api.dataProducts.getCategories().then((res) => {
      setData((res.data as unknown[]) || [])
      setLoading(false)
    })
  }

  useEffect(() => { fetchData() }, [])

  const openCreate = () => { setEditing(null); form.resetFields(); setModalOpen(true) }
  const openEdit = (r: Record<string, unknown>) => { setEditing(r); form.setFieldsValue(r); setModalOpen(true) }

  const handleSave = async () => {
    const v = await form.validateFields()
    editing ? await api.admin.categories.update(editing.id as number, v) : await api.admin.categories.create(v)
    message.success(editing ? '已更新' : '已创建')
    setModalOpen(false); fetchData()
  }

  const handleDelete = async (id: number) => { await api.admin.categories.remove(id); message.success('已删除'); fetchData() }

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '名称', dataIndex: 'name', width: 120 },
    { title: '图标', dataIndex: 'icon', width: 140 },
    { title: '描述', dataIndex: 'description', ellipsis: true },
    { title: '排序', dataIndex: 'sortOrder', width: 70 },
    { title: '数据集数', dataIndex: 'count', width: 80 },
    { title: '操作', width: 140,
      render: (_: unknown, r: Record<string, unknown>) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(r)} />
          <Popconfirm title="确定删除?" onConfirm={() => handleDelete(r.id as number)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>分类管理</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>新增</Button>
      </div>
      <Table columns={columns} dataSource={data as readonly Record<string, unknown>[]} rowKey="id" loading={loading} size="small" />
      <Modal title={editing ? '编辑分类' : '新增分类'} open={modalOpen} onCancel={() => setModalOpen(false)} onOk={handleSave}>
        <Form form={form} layout="vertical">
          <Form.Item name="name" label="名称" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="icon" label="图标 (Ant Design icon 名)"><Input placeholder="如 CloudOutlined" /></Form.Item>
          <Form.Item name="description" label="描述"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="sortOrder" label="排序"><Input type="number" /></Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
