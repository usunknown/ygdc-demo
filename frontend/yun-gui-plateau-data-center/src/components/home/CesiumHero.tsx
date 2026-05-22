import { useEffect, useRef } from 'react'
import * as Cesium from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'

export default function CesiumHero({ onReady }: { onReady?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mountedRef = useRef(true)

  useEffect(() => {
    mountedRef.current = true
    const container = containerRef.current
    if (!container || container.querySelector('.cesium-viewer')) return

    const token = import.meta.env.VITE_CESIUM_ION_TOKEN
    if (token) Cesium.Ion.defaultAccessToken = token

    const viewer = new Cesium.Viewer(container, {
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: false,
      geocoder: false,
      homeButton: false,
      infoBox: false,
      sceneModePicker: false,
      selectionIndicator: false,
      timeline: false,
      navigationHelpButton: false,
      navigationInstructionsInitiallyVisible: false,
      globe: false,
      skyBox: false,
      skyAtmosphere: false,
    })

    viewer.cesiumWidget.creditContainer.style.display = 'none'
    viewer.scene.backgroundColor = Cesium.Color.fromCssColorString('#0d1b2a')

    // Pass wheel events through to browser page scroll
    viewer.scene.screenSpaceCameraController.enableZoom = false
    const wheelHandler = (e: WheelEvent) => {
      e.preventDefault()
      e.stopImmediatePropagation()
      // deltaMode: 0=pixels, 1=lines, 2=pages — normalize to pixels
      const lineHeight = 20
      let px = e.deltaY
      if (e.deltaMode === WheelEvent.DOM_DELTA_LINE) px *= lineHeight
      else if (e.deltaMode === WheelEvent.DOM_DELTA_PAGE) px *= window.innerHeight
      window.scrollBy({ top: px, behavior: 'auto' })
    }
    viewer.canvas.addEventListener('wheel', wheelHandler, { passive: false, capture: true })

    // Camera: Yunnan-Guizhou Plateau
    const setCamera = () => {
      viewer.camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(103, 25.5, 800000),
        orientation: {
          heading: Cesium.Math.toRadians(340),
          pitch: Cesium.Math.toRadians(-55),
          roll: 0,
        },
      })
    }

    // Init globe with imagery + terrain
    Promise.all([
      Cesium.IonImageryProvider.fromAssetId(2).catch(() => null),
      Cesium.CesiumTerrainProvider.fromIonAssetId(1).catch(() => null),
    ]).then(([imagery, terrain]) => {
      if (!mountedRef.current || viewer.isDestroyed()) return

      const globe = new Cesium.Globe()
      globe.enableLighting = true
      globe.showGroundAtmosphere = true
      viewer.scene.globe = globe

      if (imagery) viewer.imageryLayers.addImageryProvider(imagery)
      if (terrain) viewer.scene.setTerrain(new Cesium.Terrain(terrain))

      setCamera()
      addLabels(viewer)
      onReady?.()

      // Gentle auto-rotation
      viewer.clock.onTick.addEventListener(() => {
        if (!mountedRef.current || viewer.isDestroyed()) return
        const h = viewer.camera.heading + Cesium.Math.toRadians(0.015)
        viewer.camera.setView({
          destination: Cesium.Cartesian3.fromDegrees(103, 25.5, 800000),
          orientation: { heading: h, pitch: Cesium.Math.toRadians(-55), roll: 0 },
        })
      })
    })

    return () => {
      viewer.canvas.removeEventListener('wheel', wheelHandler, true)
      mountedRef.current = false
      if (!viewer.isDestroyed()) viewer.destroy()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: -64,
        left: 0,
        width: '100%',
        height: '584px',
        zIndex: 0,
        background: '#0d1b2a',
      }}
    />
  )
}

// Geographic labels for Yunnan-Guizhou Plateau
interface LabelPoint { name: string; lon: number; lat: number; elev: number; type: 'city' | 'lake' | 'mountain' | 'river' }

function addLabels(viewer: Cesium.Viewer) {
  const points: LabelPoint[] = [
    // Cities
    { name: '昆明', lon: 102.72, lat: 25.04, elev: 1891, type: 'city' },
    { name: '贵阳', lon: 106.63, lat: 26.65, elev: 1071, type: 'city' },
    { name: '丽江', lon: 100.23, lat: 26.87, elev: 2418, type: 'city' },
    { name: '大理', lon: 100.23, lat: 25.61, elev: 1974, type: 'city' },
    { name: '景洪', lon: 100.80, lat: 21.98, elev: 553, type: 'city' },
    { name: '昭通', lon: 103.72, lat: 27.34, elev: 1940, type: 'city' },
    { name: '兴义', lon: 104.90, lat: 25.09, elev: 1300, type: 'city' },
    { name: '遵义', lon: 106.93, lat: 27.73, elev: 844, type: 'city' },
    // Lakes
    { name: '滇池', lon: 102.68, lat: 24.81, elev: 1886, type: 'lake' },
    { name: '洱海', lon: 100.19, lat: 25.77, elev: 1972, type: 'lake' },
    { name: '抚仙湖', lon: 102.89, lat: 24.50, elev: 1721, type: 'lake' },
    // Mountains
    { name: '玉龙雪山', lon: 100.18, lat: 27.10, elev: 5596, type: 'mountain' },
    { name: '苍山', lon: 100.10, lat: 25.65, elev: 4122, type: 'mountain' },
    { name: '横断山脉', lon: 99.50, lat: 27.50, elev: 4500, type: 'mountain' },
    // Rivers
    { name: '金沙江', lon: 100.40, lat: 26.80, elev: 1800, type: 'river' },
    { name: '澜沧江', lon: 100.80, lat: 25.50, elev: 1500, type: 'river' },
  ]

  const colors: Record<string, string> = {
    city: 'rgba(255,255,255,0.95)',
    lake: 'rgba(100,200,255,0.9)',
    mountain: 'rgba(255,200,150,0.9)',
    river: 'rgba(130,200,255,0.9)',
  }

  points.forEach((p) => {
    viewer.entities.add({
      position: Cesium.Cartesian3.fromDegrees(p.lon, p.lat, p.elev),
      point: {
        pixelSize: p.type === 'city' ? 8 : 5,
        color: Cesium.Color.fromCssColorString(colors[p.type]),
        outlineColor: Cesium.Color.fromCssColorString('rgba(0,0,0,0.5)'),
        outlineWidth: 1,
      },
      label: {
        text: `${p.name}\n${p.elev}m`,
        font: p.type === 'city' ? '22px sans-serif' : '16px sans-serif',
        fillColor: Cesium.Color.fromCssColorString(colors[p.type]),
        outlineColor: Cesium.Color.fromCssColorString('rgba(0,0,0,0.6)'),
        outlineWidth: 4,
        style: Cesium.LabelStyle.FILL_AND_OUTLINE,
        verticalOrigin: Cesium.VerticalOrigin.BOTTOM,
        pixelOffset: new Cesium.Cartesian2(0, -16),
        scaleByDistance: new Cesium.NearFarScalar(500000, 0.6, 800000, 1),
        disableDepthTestDistance: Number.POSITIVE_INFINITY,
      },
    })
  })
}
