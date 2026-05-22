import { useState } from 'react'
import { Modal, Form, Input, Button, Checkbox, message } from 'antd'
import { UserOutlined, LockOutlined } from '@ant-design/icons'
import { useAuthStore } from '@/store'
import { api } from '@/api'
import { useTranslation } from 'react-i18next'
import type { LoginForm } from '@/types'

export default function LoginModal() {
  const { t } = useTranslation()
  const open = useAuthStore((s) => s.loginModalOpen)
  const closeLoginModal = useAuthStore((s) => s.closeLoginModal)
  const switchToRegister = useAuthStore((s) => s.switchToRegister)
  const login2 = useAuthStore((s) => s.login)
  const [form] = Form.useForm<LoginForm>()
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (values: LoginForm) => {
    setLoading(true)
    try {
      const res = await api.auth.login(values)
      login2(res.data.token, res.data.user)
      message.success(t('auth.loginSuccess'))
      closeLoginModal()
      form.resetFields()
    } catch {
      message.error('登录失败，请检查用户名和密码')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      title={t('auth.login')}
      open={open}
      onCancel={closeLoginModal}
      footer={null}
      width={400}
      destroyOnHidden
    >
      <Form form={form} onFinish={handleSubmit} layout="vertical" style={{ marginTop: 16 }}>
        <Form.Item name="username" rules={[{ required: true, message: t('submission.rules.required') }]}>
          <Input prefix={<UserOutlined />} placeholder={t('auth.usernamePlaceholder')} size="large" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true, message: t('submission.rules.required') }]}>
          <Input.Password prefix={<LockOutlined />} placeholder={t('auth.passwordPlaceholder')} size="large" />
        </Form.Item>
        <Form.Item>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>{t('auth.remember')}</Checkbox>
            </Form.Item>
            <a style={{ color: '#1677ff' }}>{t('auth.forgotPassword')}</a>
          </div>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block size="large">
            {t('auth.login')}
          </Button>
        </Form.Item>
        <div style={{ textAlign: 'center' }}>
          <Button type="link" onClick={switchToRegister}>
            {t('auth.noAccount')}
          </Button>
        </div>
      </Form>
    </Modal>
  )
}
