import { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, Select, DatePicker, Popconfirm, Space, message } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { api } from '@/api'
import dayjs from 'dayjs'

export default function NewsManage() {
  const [data, setData] = useState<unknown[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null)
  const [form] = Form.useForm()

  const fetchData = () => {
    setLoading(true)
    api.news.getList({ page: 1, pageSize: 50 }).then((res) => {
      setData((res.data as { list: unknown[] }).list)
      setLoading(false)
    })
  }

  useEffect(() => { fetchData() }, [])

  const openCreate = () => { setEditing(null); form.resetFields(); setModalOpen(true) }
  const openEdit = (r: Record<string, unknown>) => {
    setEditing(r); form.setFieldsValue({ ...r, publishDate: r.publishDate ? dayjs(r.publishDate as string) : null }); setModalOpen(true)
  }

  const handleSave = async () => {
    const v = await form.validateFields()
    const p = { ...v, publishDate: v.publishDate?.format('YYYY-MM-DD') }
    editing ? await api.admin.news.update(editing.id as number, p) : await api.admin.news.create(p)
    message.success(editing ? '已更新' : '已创建')
    setModalOpen(false); fetchData()
  }

  const handleDelete = async (id: number) => { await api.admin.news.remove(id); message.success('已删除'); fetchData() }

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '标题', dataIndex: 'title', ellipsis: true },
    { title: '分类', dataIndex: 'category', width: 90 },
    { title: '来源', dataIndex: 'source', width: 120 },
    { title: '日期', dataIndex: 'publishDate', width: 110 },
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
        <h2>新闻管理</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>新增</Button>
      </div>
      <Table columns={columns} dataSource={data as readonly Record<string, unknown>[]} rowKey="id" loading={loading} size="small" />
      <Modal title={editing ? '编辑新闻' : '新增新闻'} open={modalOpen} onCancel={() => setModalOpen(false)} onOk={handleSave} width={640}>
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="标题" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="category" label="分类" rules={[{ required: true }]}>
            <Select options={[{ label: '新闻动态', value: 'news' }, { label: '学术活动', value: 'academic' }, { label: '通知公告', value: 'notice' }]} />
          </Form.Item>
          <Form.Item name="summary" label="摘要"><Input.TextArea rows={2} /></Form.Item>
          <Form.Item name="content" label="正文"><Input.TextArea rows={5} /></Form.Item>
          <Form.Item name="source" label="来源"><Input /></Form.Item>
          <Form.Item name="publishDate" label="发布日期"><DatePicker /></Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
