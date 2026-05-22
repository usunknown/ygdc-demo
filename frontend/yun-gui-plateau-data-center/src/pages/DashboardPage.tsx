import { Row, Col } from 'antd'
import { useTranslation } from 'react-i18next'
import ClimateChart from '@/components/dashboard/ClimateChart'
import CategoryChart from '@/components/dashboard/CategoryChart'
import DownloadsChart from '@/components/dashboard/DownloadsChart'
import UserChart from '@/components/dashboard/UserChart'

export default function DashboardPage() {
  const { t } = useTranslation()

  return (
    <div className="page-container">
      <h2 className="section-title">{t('dashboard.title')}</h2>
      <p className="section-subtitle">{t('dashboard.subtitle')}</p>

      <Row gutter={[16, 16]}>
        {/* Climate: 2/3 width */}
        <Col xs={24} lg={16}>
          <ClimateChart />
        </Col>

        {/* Categories: 1/3 width */}
        <Col xs={24} lg={8}>
          <CategoryChart />
        </Col>

        {/* Downloads: full width */}
        <Col xs={24}>
          <DownloadsChart />
        </Col>

        {/* User Growth: full width */}
        <Col xs={24}>
          <UserChart />
        </Col>
      </Row>
    </div>
  )
}
