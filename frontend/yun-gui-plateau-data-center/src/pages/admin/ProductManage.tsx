import { useEffect, useState } from 'react'
import { Table, Button, Modal, Form, Input, Select, DatePicker, Popconfirm, Space, message, Tag } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { api } from '@/api'
import dayjs from 'dayjs'

export default function ProductManage() {
  const [data, setData] = useState<unknown[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Record<string, unknown> | null>(null)
  const [form] = Form.useForm()
  const [categories, setCategories] = useState<{ id: number; name: string }[]>([])

  const fetchData = () => {
    setLoading(true)
    api.dataProducts.getList({ page: 1, pageSize: 50 }).then((res) => {
      setData((res.data as { list: unknown[] }).list)
      setLoading(false)
    })
    api.dataProducts.getCategories().then((res) => {
      setCategories((res.data as { id: number; name: string }[]) || [])
    })
  }

  useEffect(() => { fetchData() }, [])

  const openCreate = () => {
    setEditing(null)
    form.resetFields()
    setModalOpen(true)
  }

  const openEdit = (record: Record<string, unknown>) => {
    setEditing(record)
    form.setFieldsValue({ ...record, publishDate: record.publishDate ? dayjs(record.publishDate as string) : null })
    setModalOpen(true)
  }

  const handleSave = async () => {
    const values = await form.validateFields()
    const payload = { ...values, publishDate: values.publishDate?.format('YYYY-MM-DD') }
    if (editing) {
      await api.admin.dataProducts.update(editing.id as number, payload)
      message.success('已更新')
    } else {
      await api.admin.dataProducts.create(payload)
      message.success('已创建')
    }
    setModalOpen(false)
    fetchData()
  }

  const handleDelete = async (id: number) => {
    await api.admin.dataProducts.remove(id)
    message.success('已删除')
    fetchData()
  }

  const columns = [
    { title: 'ID', dataIndex: 'id', width: 60 },
    { title: '标题', dataIndex: 'title', ellipsis: true },
    { title: '分类', dataIndex: 'categoryName', width: 100 },
    { title: '作者', dataIndex: 'author', width: 100 },
    { title: '下载', dataIndex: 'downloads', width: 70 },
    { title: '发布日期', dataIndex: 'publishDate', width: 110 },
    {
      title: '操作', width: 140,
      render: (_: unknown, record: Record<string, unknown>) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(record)} />
          <Popconfirm title="确定删除?" onConfirm={() => handleDelete(record.id as number)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div className="page-container">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2>数据产品管理</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>新增</Button>
      </div>
      <Table columns={columns} dataSource={data as readonly Record<string, unknown>[]} rowKey="id" loading={loading} size="small" />
      <Modal title={editing ? '编辑产品' : '新增产品'} open={modalOpen} onCancel={() => setModalOpen(false)} onOk={handleSave} width={640}>
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="标题" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="categoryId" label="分类" rules={[{ required: true }]}>
            <Select options={categories.map((c) => ({ label: c.name, value: c.id }))} />
          </Form.Item>
          <Form.Item name="abstractText" label="摘要"><Input.TextArea rows={3} /></Form.Item>
          <Form.Item name="author" label="作者"><Input /></Form.Item>
          <Form.Item name="tags" label="标签"><Input placeholder="逗号分隔" /></Form.Item>
          <Form.Item name="publishDate" label="发布日期"><DatePicker /></Form.Item>
          <Form.Item name="fileSize" label="文件大小"><Input placeholder="如 2.3 GB" /></Form.Item>
          <Form.Item name="fileFormat" label="文件格式"><Input /></Form.Item>
          <Form.Item name="doi" label="DOI"><Input /></Form.Item>
          <Form.Item name="spatialCoverage" label="空间范围"><Input /></Form.Item>
          <Form.Item name="temporalCoverage" label="时间范围"><Input /></Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
