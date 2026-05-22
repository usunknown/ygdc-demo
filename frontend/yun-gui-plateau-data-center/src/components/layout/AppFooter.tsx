import { Layout, Row, Col, Typography, Divider } from 'antd'
import {
  EnvironmentOutlined,
  PhoneOutlined,
  MailOutlined,
} from '@ant-design/icons'
import { SITE_INFO } from '@/utils'

const { Footer } = Layout
const { Text, Title } = Typography

export default function AppFooter() {
  return (
    <Footer style={{ background: '#0a2647', color: 'rgba(255,255,255,0.7)', padding: '48px 24px 24px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <Row gutter={[48, 32]}>
          <Col xs={24} md={8}>
            <Title level={4} style={{ color: '#fff', marginBottom: 16 }}>
              {SITE_INFO.name}
            </Title>
            <Text style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8 }}>
              {SITE_INFO.nameEn}
              <br />
              全面汇集云贵高原地区科学数据
              <br />
              支撑区域可持续发展研究
            </Text>
          </Col>

          <Col xs={24} md={8}>
            <Title level={5} style={{ color: '#fff', marginBottom: 16 }}>
              快速链接
            </Title>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <a href="/" style={{ color: 'rgba(255,255,255,0.6)' }}>首页</a>
              <a href="/data-products" style={{ color: 'rgba(255,255,255,0.6)' }}>数据产品</a>
              <a href="/news" style={{ color: 'rgba(255,255,255,0.6)' }}>相关新闻</a>
              <a href="/dashboard" style={{ color: 'rgba(255,255,255,0.6)' }}>数据大屏</a>
              <a href="/data-submission" style={{ color: 'rgba(255,255,255,0.6)' }}>数据汇交</a>
            </div>
          </Col>

          <Col xs={24} md={8}>
            <Title level={5} style={{ color: '#fff', marginBottom: 16 }}>
              联系我们
            </Title>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, color: 'rgba(255,255,255,0.6)' }}>
              <span><EnvironmentOutlined /> 云南省昆明市呈贡区云南大学</span>
              <span><PhoneOutlined /> 0871-6593XXXX</span>
              <span><MailOutlined /> contact@ygdc.ac.cn</span>
            </div>
          </Col>
        </Row>

        <Divider style={{ borderColor: 'rgba(255,255,255,0.1)', margin: '32px 0 16px' }} />

        <div style={{ textAlign: 'center' }}>
          <Text style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
            © 2024 {SITE_INFO.name} 版权所有 | 滇ICP备XXXXXXXX号
          </Text>
        </div>
      </div>
    </Footer>
  )
}
