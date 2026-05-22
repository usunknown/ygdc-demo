-- Seed Data (dev only)

-- Admin user (password: admin123)
INSERT INTO users (username, password, email, institution, role) VALUES
('admin', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'admin@ygdc.ac.cn', '云贵高原科学数据中心', 'ADMIN')
ON CONFLICT (username) DO NOTHING;

-- Test user (password: test123)
INSERT INTO users (username, password, email, institution, role) VALUES
('test', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'test@example.com', '云南大学', 'USER')
ON CONFLICT (username) DO NOTHING;

-- Categories
INSERT INTO categories (id, name, icon, description, sort_order) VALUES
(1, '气象气候', 'CloudOutlined', '温度、降水、辐射等气象观测与再分析数据', 1),
(2, '水文水资源', 'ThunderboltOutlined', '河流、湖泊、地下水等水文监测数据', 2),
(3, '生态环境', 'EnvironmentOutlined', '植被、土壤、生物多样性等生态调查数据', 3),
(4, '地质地貌', 'GlobalOutlined', '岩性、构造、地形、地质灾害等地质数据', 4),
(5, '遥感观测', 'CameraOutlined', '卫星遥感影像及反演产品数据', 5),
(6, '古气候与湖泊', 'HistoryOutlined', '湖泊沉积、树木年轮等古气候重建数据', 6)
ON CONFLICT (id) DO NOTHING;

-- Sample Data Products
INSERT INTO data_products (title, abstract_text, category_id, tags, author, doi, publish_date, file_size, file_format, downloads, spatial_coverage, temporal_coverage) VALUES
('云贵高原1km分辨率逐月降水量数据集 (1980-2020)', '基于地面气象站观测数据和ANUSPLIN空间插值方法，生成云贵高原地区1980-2020年逐月降水量1km分辨率栅格数据集。', 1, '降水,气象,栅格数据,月值', '张明远', '10.12345/ygdc.2024.001', '2024-03-15', '2.3 GB', 'GeoTIFF', 1523, '云贵高原 (97°-112°E, 21°-30°N)', '1980-2020'),
('云南省主要湖泊水位观测数据集 (2000-2023)', '本数据集汇集了云南省滇池、洱海、抚仙湖、程海、泸沽湖等主要湖泊2000-2023年的逐月水位观测数据。', 2, '湖泊,水位,水文观测,云南', '李红梅', '10.12345/ygdc.2024.002', '2024-02-20', '156 MB', 'CSV', 892, '云南省 (97°-106°E, 21°-29°N)', '2000-2023'),
('云贵高原植被类型分布图 (2020年)', '基于Sentinel-2和Landsat 8卫星影像，结合野外样方调查数据，采用随机森林分类方法制作了2020年云贵高原30m分辨率植被类型分布图。', 3, '植被类型,土地利用,遥感分类,30m', '王建华', '10.12345/ygdc.2024.003', '2024-01-10', '4.7 GB', 'GeoTIFF', 2156, '云贵高原 (97°-112°E, 21°-30°N)', '2020'),
('贵州省喀斯特地貌分布与石漠化程度数据集', '基于高分辨率遥感影像解译和野外调查，编制了贵州省喀斯特地貌分布图和石漠化程度分级图。', 4, '喀斯特,石漠化,贵州,地貌', '陈志强', '10.12345/ygdc.2024.004', '2023-12-05', '1.8 GB', 'Shapefile', 671, '贵州省 (103°-110°E, 24°-29°N)', '2018-2020');

-- Sample News
INSERT INTO news (title, summary, content, category, publish_date, source) VALUES
('云贵高原科学数据中心正式上线运行', '经过两年筹备，云贵高原科学数据中心于2024年3月正式上线运行，首批开放12个数据集。', '云贵高原科学数据中心（YGDC）在国家科技基础条件平台中心支持下正式上线运行。中心致力于汇集、整理和共享云贵高原地区的科学数据资源。', 'news', '2024-03-20', '数据中心办公室'),
('关于举办"云贵高原生态环境遥感监测技术培训班"的通知', '中心将于2024年5月15-17日在昆明举办生态环境遥感监测技术培训班。', '为提升云贵高原地区遥感技术应用水平，数据中中心定于2024年5月15-17日在云南昆明举办培训班。', 'academic', '2024-03-15', '数据中心培训部');
