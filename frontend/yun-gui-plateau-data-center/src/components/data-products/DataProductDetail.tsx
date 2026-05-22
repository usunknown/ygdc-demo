import { Drawer, Descriptions, Tag, Space, Button, Divider, Typography } from 'antd'
import { DownloadOutlined, LinkOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import type { DataProduct } from '@/types'

interface Props {
  open: boolean
  product: DataProduct | null
  onClose: () => void
}

export default function DataProductDetail({ open, product, onClose }: Props) {
  const { t } = useTranslation()

  if (!product) return null

  return (
    <Drawer
      title={t('dataProducts.detail')}
      open={open}
      onClose={onClose}
      width={640}
      footer={
        <Space>
          <Button type="primary" icon={<DownloadOutlined />} size="large">
            {t('dataProducts.download')}
          </Button>
          <Button icon={<LinkOutlined />} size="large">
            {t('dataProducts.cite')}
          </Button>
        </Space>
      }
    >
      <Typography.Title level={4}>{product.title}</Typography.Title>

      <Descriptions column={2} size="small" bordered style={{ marginTop: 16 }} title={t('dataProducts.basicInfo')}>
        <Descriptions.Item label={t('dataProducts.category')}>
          <Tag color="blue">{product.category}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label={t('dataProducts.author')}>{product.author}</Descriptions.Item>
        <Descriptions.Item label={t('dataProducts.publishDate')}>{product.publishDate}</Descriptions.Item>
        <Descriptions.Item label={t('dataProducts.fileSize')}>{product.fileSize}</Descriptions.Item>
        <Descriptions.Item label={t('dataProducts.fileFormat')}>{product.fileFormat}</Descriptions.Item>
        <Descriptions.Item label={t('dataProducts.downloads')}>{product.downloads} 次</Descriptions.Item>
        <Descriptions.Item label={t('dataProducts.spatialCoverage')} span={2}>
          {product.spatialCoverage}
        </Descriptions.Item>
        <Descriptions.Item label={t('dataProducts.temporalCoverage')} span={2}>
          {product.temporalCoverage}
        </Descriptions.Item>
        <Descriptions.Item label="DOI">{product.doi}</Descriptions.Item>
        <Descriptions.Item label={t('dataProducts.tags')}>
          <Space wrap>
            {(Array.isArray(product.tags) ? product.tags : String(product.tags || '').split(',').map(t => t.trim()).filter(Boolean)).map((tag) => (<Tag key={tag}>{tag}</Tag>))}
          </Space>
        </Descriptions.Item>
      </Descriptions>

      <Divider />
      <Typography.Title level={5}>{t('dataProducts.abstract')}</Typography.Title>
      <Typography.Paragraph style={{ lineHeight: 1.8, color: '#555' }}>
        {product.abstract}
      </Typography.Paragraph>
    </Drawer>
  )
}
