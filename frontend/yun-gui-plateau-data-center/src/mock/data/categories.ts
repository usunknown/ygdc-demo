import type { Category } from '@/types'

export const mockCategories: Category[] = [
  { id: '1', name: '气象气候', icon: 'CloudOutlined', description: '温度、降水、辐射等气象观测与再分析数据', count: 856 },
  { id: '2', name: '水文水资源', icon: 'ThunderboltOutlined', description: '河流、湖泊、地下水等水文监测数据', count: 432 },
  { id: '3', name: '生态环境', icon: 'EnvironmentOutlined', description: '植被、土壤、生物多样性等生态调查数据', count: 671 },
  { id: '4', name: '地质地貌', icon: 'GlobalOutlined', description: '岩性、构造、地形、地质灾害等地质数据', count: 389 },
  { id: '5', name: '遥感观测', icon: 'CameraOutlined', description: '卫星遥感影像及反演产品数据', count: 523 },
  { id: '6', name: '古气候与湖泊', icon: 'HistoryOutlined', description: '湖泊沉积、树木年轮等古气候重建数据', count: 147 },
]
