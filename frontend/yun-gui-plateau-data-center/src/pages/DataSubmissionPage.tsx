import { useState } from 'react'
import {
  Steps,
  Form,
  Input,
  Select,
  DatePicker,
  Button,
  Upload,
  Alert,
  Checkbox,
  message,
  Row,
  Col,
  Card,
  Space,
  Tag,
} from 'antd'
import { InboxOutlined, CheckCircleOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { api } from '@/api'

const { TextArea } = Input
const { Dragger } = Upload

export default function DataSubmissionPage() {
  const { t } = useTranslation()
  const [currentStep, setCurrentStep] = useState(0)
  const [form] = Form.useForm()
  const [fileList, setFileList] = useState<Array<{ name: string; size: number }>>([])
  const [agreed, setAgreed] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const categoryOptions = [
    { label: '气象气候', value: '气象气候' },
    { label: '水文水资源', value: '水文水资源' },
    { label: '生态环境', value: '生态环境' },
    { label: '地质地貌', value: '地质地貌' },
    { label: '遥感观测', value: '遥感观测' },
    { label: '古气候与湖泊', value: '古气候与湖泊' },
  ]

  const handleNext = () => {
    if (currentStep === 0) {
      form.validateFields(['title', 'category', 'abstract']).then(() => {
        setCurrentStep(1)
      }).catch(() => {})
    } else if (currentStep === 1) {
      if (fileList.length === 0) {
        message.warning('请至少上传一个数据文件')
        return
      }
      setCurrentStep(2)
    }
  }

  const handleSubmit = async () => {
    if (!agreed) {
      message.warning(t('submission.rules.agreement'))
      return
    }
    setSubmitting(true)
    try {
      const values = form.getFieldsValue()
      await api.submission.submit({
        ...values,
        temporalStart: values.temporalStart?.format?.('YYYY-MM-DD') || '',
        temporalEnd: values.temporalEnd?.format?.('YYYY-MM-DD') || '',
        keywords: values.keywords || [],
        files: fileList as unknown as File[],
      })
      setSubmitted(true)
    } catch {
      message.error('提交失败，请稍后重试')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="page-container" style={{ textAlign: 'center', paddingTop: 80 }}>
        <CheckCircleOutlined style={{ fontSize: 72, color: '#52c41a', marginBottom: 24 }} />
        <h2 style={{ color: '#333', marginBottom: 8 }}>提交成功</h2>
        <p style={{ color: '#666', marginBottom: 32 }}>{t('submission.success')}</p>
        <Button type="primary" onClick={() => window.location.reload()}>
          继续提交
        </Button>
      </div>
    )
  }

  return (
    <div className="page-container">
      <h2 className="section-title">{t('submission.title')}</h2>

      <Steps
        current={currentStep}
        style={{ maxWidth: 600, margin: '0 auto 40px' }}
        items={[
          { title: t('submission.steps.info') },
          { title: t('submission.steps.upload') },
          { title: t('submission.steps.submit') },
        ]}
      />

      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Step 1: Form */}
        {currentStep === 0 && (
          <Card>
            <Form form={form} layout="vertical">
              <Form.Item
                name="title"
                label={t('submission.form.title')}
                rules={[{ required: true, message: t('submission.rules.required') }]}
              >
                <Input placeholder={t('submission.form.titlePlaceholder')} size="large" />
              </Form.Item>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="category"
                    label={t('submission.form.category')}
                    rules={[{ required: true, message: t('submission.rules.required') }]}
                  >
                    <Select
                      placeholder={t('submission.form.categoryPlaceholder')}
                      options={categoryOptions}
                      size="large"
                    />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="spatialCoverage"
                    label={t('submission.form.spatialCoverage')}
                  >
                    <Input placeholder={t('submission.form.spatialPlaceholder')} size="large" />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item
                name="abstract"
                label={t('submission.form.abstract')}
                rules={[{ required: true, message: t('submission.rules.required') }]}
              >
                <TextArea
                  placeholder={t('submission.form.abstractPlaceholder')}
                  rows={4}
                  showCount
                  maxLength={500}
                />
              </Form.Item>

              <Form.Item name="keywords" label={t('submission.form.keywords')}>
                <Select
                  mode="tags"
                  placeholder={t('submission.form.keywordsPlaceholder')}
                  size="large"
                />
              </Form.Item>

              <Form.Item label={t('submission.form.temporalCoverage')}>
                <Space size={12}>
                  <Form.Item name="temporalStart" noStyle>
                    <DatePicker placeholder={t('submission.form.temporalStart')} style={{ width: 200 }} />
                  </Form.Item>
                  <span>—</span>
                  <Form.Item name="temporalEnd" noStyle>
                    <DatePicker placeholder={t('submission.form.temporalEnd')} style={{ width: 200 }} />
                  </Form.Item>
                </Space>
              </Form.Item>

              <Row gutter={16}>
                <Col xs={24} sm={12}>
                  <Form.Item name="contactName" label={t('submission.form.contactName')}>
                    <Input placeholder={t('submission.form.contactPlaceholder')} size="large" />
                  </Form.Item>
                </Col>
                <Col xs={24} sm={12}>
                  <Form.Item
                    name="contactEmail"
                    label={t('submission.form.contactEmail')}
                    rules={[{ type: 'email', message: t('submission.rules.email') }]}
                  >
                    <Input placeholder={t('submission.form.emailPlaceholder')} size="large" />
                  </Form.Item>
                </Col>
              </Row>
            </Form>

            <div style={{ textAlign: 'right', marginTop: 16 }}>
              <Button type="primary" size="large" onClick={handleNext}>
                下一步
              </Button>
            </div>
          </Card>
        )}

        {/* Step 2: Upload */}
        {currentStep === 1 && (
          <Card>
            <Alert
              message={t('submission.upload.hint')}
              type="info"
              showIcon
              style={{ marginBottom: 24 }}
            />

            <Dragger
              multiple
              beforeUpload={(file) => {
                setFileList((prev) => [...prev, { name: file.name, size: file.size }])
                return false
              }}
              onRemove={(file) => {
                setFileList((prev) => prev.filter((f) => f.name !== file.name))
              }}
              fileList={fileList.map((f, i) => ({
                uid: String(i),
                name: f.name,
                size: f.size,
                status: 'done' as const,
              }))}
            >
              <p className="ant-upload-drag-icon">
                <InboxOutlined />
              </p>
              <p className="ant-upload-text">{t('submission.upload.dragging')}</p>
              <p className="ant-upload-hint">{t('submission.upload.tip')}</p>
            </Dragger>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
              <Button size="large" onClick={() => setCurrentStep(0)}>
                上一步
              </Button>
              <Button type="primary" size="large" onClick={handleNext}>
                下一步
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Confirm */}
        {currentStep === 2 && (
          <Card>
            <h3 style={{ marginBottom: 16 }}>{t('submission.confirm.title')}</h3>

            <div style={{ background: '#f5f7fa', padding: 20, borderRadius: 8, marginBottom: 24 }}>
              <p><strong>数据集名称：</strong>{form.getFieldValue('title')}</p>
              <p><strong>分类：</strong><Tag color="blue">{form.getFieldValue('category')}</Tag></p>
              <p><strong>摘要：</strong>{form.getFieldValue('abstract')}</p>
              <p><strong>空间范围：</strong>{form.getFieldValue('spatialCoverage') || '未填写'}</p>
              <p>
                <strong>已上传文件：</strong>
                {fileList.map((f, i) => (
                  <Tag key={i}>{f.name} ({(f.size / 1024 / 1024).toFixed(1)} MB)</Tag>
                ))}
              </p>
            </div>

            <Checkbox
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              style={{ marginBottom: 24 }}
            >
              {t('submission.confirm.agreement')}
            </Checkbox>

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Button size="large" onClick={() => setCurrentStep(1)}>
                上一步
              </Button>
              <Space>
                <Button size="large" onClick={() => { form.resetFields(); setFileList([]); setCurrentStep(0); }}>
                  {t('submission.confirm.resetBtn')}
                </Button>
                <Button type="primary" size="large" loading={submitting} onClick={handleSubmit}>
                  {t('submission.confirm.submitBtn')}
                </Button>
              </Space>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
