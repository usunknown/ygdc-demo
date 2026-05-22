import { useState } from 'react'
import { Modal, Form, Input, Button, message } from 'antd'
import { UserOutlined, LockOutlined, MailOutlined, BankOutlined } from '@ant-design/icons'
import { useAuthStore } from '@/store'
import { api } from '@/api'
import { useTranslation } from 'react-i18next'
import type { RegisterForm } from '@/types'

export default function RegisterModal() {
  const { t } = useTranslation()
  const open = useAuthStore((s) => s.registerModalOpen)
  const closeRegisterModal = useAuthStore((s) => s.closeRegisterModal)
  const switchToLogin = useAuthStore((s) => s.switchToLogin)
  const [form] = Form.useForm<RegisterForm>()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (values: RegisterForm) => {
    if (values.password !== values.confirmPassword) {
      message.error(t('auth.passwordMismatch'))
      return
    }
    setLoading(true)
    try {
      await api.auth.register(values)
      message.success(t('auth.registerSuccess'))
      closeRegisterModal()
      form.resetFields()
      switchToLogin()
    } catch {
      message.error('注册失败，请稍后重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      title={t('auth.register')}
      open={open}
      onCancel={closeRegisterModal}
      footer={null}
      width={420}
      destroyOnHidden
    >
      <Form form={form} onFinish={handleSubmit} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item name="username" rules={[{ required: true, message: t('submission.rules.required') }]}>
          <Input prefix={<UserOutlined />} placeholder={t('auth.usernamePlaceholder')} size="large" />
        </Form.Item>
        <Form.Item
          name="email"
          rules={[
            { required: true, message: t('submission.rules.required') },
            { type: 'email', message: t('submission.rules.email') },
          ]}
        >
          <Input prefix={<MailOutlined />} placeholder={t('auth.emailPlaceholder')} size="large" />
        </Form.Item>
        <Form.Item name="institution" rules={[{ required: true, message: t('submission.rules.required') }]}>
          <Input prefix={<BankOutlined />} placeholder={t('auth.institutionPlaceholder')} size="large" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true, message: t('submission.rules.required') }]}>
          <Input.Password prefix={<LockOutlined />} placeholder={t('auth.passwordPlaceholder')} size="large" />
        </Form.Item>
        <Form.Item
          name="confirmPassword"
          rules={[{ required: true, message: t('submission.rules.required') }]}
        >
          <Input.Password prefix={<LockOutlined />} placeholder={t('auth.confirmPasswordPlaceholder')} size="large" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block size="large">
            {t('auth.register')}
          </Button>
        </Form.Item>
        <div style={{ textAlign: 'center' }}>
          <Button type="link" onClick={switchToLogin}>
            {t('auth.hasAccount')}
          </Button>
        </div>
      </Form>
    </Modal>
  )
}
