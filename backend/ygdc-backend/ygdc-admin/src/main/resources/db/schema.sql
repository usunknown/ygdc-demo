-- YGDC Database Schema
-- Requires: PostgreSQL 16 + PostGIS extension

CREATE EXTENSION IF NOT EXISTS postgis;

-- Users
CREATE TABLE IF NOT EXISTS users (
    id            BIGSERIAL PRIMARY KEY,
    username      VARCHAR(50)  NOT NULL UNIQUE,
    password      VARCHAR(255) NOT NULL,
    email         VARCHAR(100) NOT NULL,
    institution   VARCHAR(200),
    role          VARCHAR(20)  DEFAULT 'USER',
    enabled       BOOLEAN      DEFAULT TRUE,
    created_at    TIMESTAMP    DEFAULT NOW(),
    updated_at    TIMESTAMP    DEFAULT NOW()
);

-- Categories
CREATE TABLE IF NOT EXISTS categories (
    id            BIGSERIAL PRIMARY KEY,
    name          VARCHAR(50)  NOT NULL,
    icon          VARCHAR(50),
    description   TEXT,
    sort_order    INT          DEFAULT 0
);

-- Data Products
CREATE TABLE IF NOT EXISTS data_products (
    id                BIGSERIAL PRIMARY KEY,
    title             VARCHAR(300) NOT NULL,
    abstract_text     TEXT,
    category_id       BIGINT REFERENCES categories(id),
    tags              TEXT,
    author            VARCHAR(100),
    doi               VARCHAR(100),
    publish_date      DATE,
    file_size         VARCHAR(50),
    file_format       VARCHAR(50),
    downloads         INT          DEFAULT 0,
    spatial_coverage  VARCHAR(300),
    temporal_coverage VARCHAR(100),
    geometry          GEOMETRY(Geometry, 4326),
    created_at        TIMESTAMP    DEFAULT NOW(),
    updated_at        TIMESTAMP    DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_dp_category ON data_products(category_id);
CREATE INDEX IF NOT EXISTS idx_dp_geometry ON data_products USING GIST(geometry);
CREATE INDEX IF NOT EXISTS idx_dp_fts ON data_products USING GIN(
    to_tsvector('chinese', coalesce(title,'') || ' ' || coalesce(abstract_text,''))
);

-- Data Files
CREATE TABLE IF NOT EXISTS data_files (
    id            BIGSERIAL PRIMARY KEY,
    product_id    BIGINT REFERENCES data_products(id),
    file_name     VARCHAR(300),
    file_size     BIGINT,
    content_type  VARCHAR(100),
    minio_path    VARCHAR(500),
    created_at    TIMESTAMP DEFAULT NOW()
);

-- News
CREATE TABLE IF NOT EXISTS news (
    id            BIGSERIAL PRIMARY KEY,
    title         VARCHAR(300) NOT NULL,
    summary       TEXT,
    content       TEXT,
    category      VARCHAR(20) NOT NULL,
    publish_date  DATE,
    source        VARCHAR(100),
    cover_image   VARCHAR(500),
    created_at    TIMESTAMP DEFAULT NOW(),
    updated_at    TIMESTAMP DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_news_category ON news(category);

-- Submissions
CREATE TABLE IF NOT EXISTS submissions (
    id                BIGSERIAL PRIMARY KEY,
    user_id           BIGINT REFERENCES users(id),
    title             VARCHAR(300),
    category_id       BIGINT REFERENCES categories(id),
    abstract_text     TEXT,
    keywords          TEXT,
    spatial_coverage  VARCHAR(300),
    temporal_start    DATE,
    temporal_end      DATE,
    contact_name      VARCHAR(100),
    contact_email     VARCHAR(100),
    status            VARCHAR(20) DEFAULT 'PENDING',
    created_at        TIMESTAMP DEFAULT NOW(),
    updated_at        TIMESTAMP DEFAULT NOW()
);

-- Download Logs
CREATE TABLE IF NOT EXISTS download_logs (
    id            BIGSERIAL PRIMARY KEY,
    product_id    BIGINT REFERENCES data_products(id),
    user_id       BIGINT REFERENCES users(id),
    ip_address    VARCHAR(50),
    downloaded_at TIMESTAMP DEFAULT NOW()
);
