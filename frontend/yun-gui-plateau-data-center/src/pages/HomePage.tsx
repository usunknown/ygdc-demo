import HeroBanner from '@/components/home/HeroBanner'
import StatisticsBar from '@/components/home/StatisticsBar'
import DataCategoryGrid from '@/components/home/DataCategoryGrid'
import LatestNewsList from '@/components/home/LatestNewsList'

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <StatisticsBar />
      <DataCategoryGrid />
      <LatestNewsList />
    </>
  )
}
