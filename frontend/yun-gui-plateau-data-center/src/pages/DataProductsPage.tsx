import { useEffect, useState, useCallback } from 'react'
import { Row, Col, Pagination, Empty, Skeleton } from 'antd'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { api } from '@/api'
import { PAGE_SIZE } from '@/utils'
import FilterPanel from '@/components/data-products/FilterPanel'
import DataProductCard from '@/components/data-products/DataProductCard'
import DataProductDetail from '@/components/data-products/DataProductDetail'
import type { FilterValues } from '@/components/data-products/FilterPanel'
import type { DataProduct } from '@/types'

export default function DataProductsPage() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const [products, setProducts] = useState<DataProduct[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<DataProduct | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [filters, setFilters] = useState<FilterValues>({
    keyword: searchParams.get('keyword') || '',
    category: searchParams.get('category') || '',
    sortBy: 'latest',
  })

  const fetchData = useCallback(async () => {
    setLoading(true)
    const res = await api.dataProducts.getList({
      page,
      pageSize: PAGE_SIZE,
      keyword: filters.keyword,
      category: filters.category,
      sortBy: filters.sortBy,
    })
    setProducts(res.data.list)
    setTotal(res.data.total)
    setLoading(false)
  }, [page, filters])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleFilter = (newFilters: FilterValues) => {
    setFilters(newFilters)
    setPage(1)
  }

  const handleClick = (product: DataProduct) => {
    setSelected(product)
    setDrawerOpen(true)
  }

  return (
    <div className="page-container">
      <h2 className="section-title">{t('dataProducts.title')}</h2>

      <FilterPanel onFilter={handleFilter} />

      {loading ? (
        <Row gutter={[16, 16]}>
          {Array.from({ length: 6 }).map((_, i) => (
            <Col key={i} xs={24} sm={12} md={8}>
              <Skeleton active paragraph={{ rows: 4 }} />
            </Col>
          ))}
        </Row>
      ) : products.length === 0 ? (
        <Empty description={t('dataProducts.noData')} style={{ padding: 80 }} />
      ) : (
        <>
          <Row gutter={[16, 16]}>
            {products.map((product) => (
              <Col key={product.id} xs={24} sm={12} md={8} lg={6}>
                <DataProductCard product={product} onClick={() => handleClick(product)} />
              </Col>
            ))}
          </Row>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Pagination
              current={page}
              total={total}
              pageSize={PAGE_SIZE}
              onChange={setPage}
              showTotal={(t2) => `共 ${t2} 个数据集`}
              showSizeChanger={false}
            />
          </div>
        </>
      )}

      <DataProductDetail
        open={drawerOpen}
        product={selected}
        onClose={() => setDrawerOpen(false)}
      />
    </div>
  )
}
