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
