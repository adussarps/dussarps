import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import L from "leaflet"
import { IGN_ATTRIBUTION, MAP_LAYERS, ignWmtsUrl } from "../data/maps.ts"
import type { MapLayerId } from "../data/types.ts"

export interface LeafletMarkerSpec {
  readonly key: string
  readonly lat: number
  readonly lon: number
  readonly label: string
  readonly shape: "circle" | "ring" | "diamond" | "pin"
  readonly radius: number
  readonly fillColor: string
  readonly fillOpacity: number
  readonly strokeColor: string
  readonly strokeWeight: number
  readonly countText?: string
  readonly stepText?: string
  readonly tooltip: string
  readonly muted?: boolean
  readonly selected?: boolean
  readonly permanentLabel?: boolean
  readonly minZoom?: number
}

export interface LeafletPathSpec {
  readonly fromLat: number
  readonly fromLon: number
  readonly toLat: number
  readonly toLon: number
  readonly curveSign: 1 | -1
}

export type LeafletViewTarget =
  | {
      readonly id: string
      readonly kind: "bounds"
      readonly bounds: readonly [
        readonly [number, number],
        readonly [number, number]
      ]
      readonly padding: number
      readonly maxZoom: number
    }
  | {
      readonly id: string
      readonly kind: "center"
      readonly lat: number
      readonly lon: number
      readonly zoom: number
    }

const escapeHtml = (raw: string): string =>
  raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")

const isMapLayerId = (value: string): value is MapLayerId =>
  Object.prototype.hasOwnProperty.call(MAP_LAYERS, value)

const createIgnTileLayer = (
  layerId: MapLayerId,
  opacity: number,
  zIndex: number
): L.TileLayer => {
  const cfg = MAP_LAYERS[layerId]
  return L.tileLayer(ignWmtsUrl(cfg), {
    minZoom: 5,
    maxZoom: 18,
    maxNativeZoom: cfg.maxNativeZoom,
    tileSize: 256,
    opacity,
    zIndex,
    attribution: IGN_ATTRIBUTION
  })
}

const buildCurvedBezier = (
  path: LeafletPathSpec
): {
  readonly points: Array<[number, number]>
  readonly arrowLat: number
  readonly arrowLon: number
  readonly arrowAngleDeg: number
} => {
  const midLat = (path.fromLat + path.toLat) / 2
  const cosLat = Math.max(0.2, Math.cos((midLat * Math.PI) / 180))
  const dx = (path.toLon - path.fromLon) * cosLat
  const dy = path.toLat - path.fromLat
  const dist = Math.hypot(dx, dy)
  if (dist < 1e-6) {
    return {
      points: [
        [path.fromLat, path.fromLon],
        [path.toLat, path.toLon]
      ],
      arrowLat: path.toLat,
      arrowLon: path.toLon,
      arrowAngleDeg: 0
    }
  }
  const nx = -dy / dist
  const ny = dx / dist
  const bend = Math.min(dist * 0.24, 0.045) * path.curveSign
  const ctrlLat = (path.fromLat + path.toLat) / 2 + ny * bend
  const ctrlLon = (path.fromLon + path.toLon) / 2 + (nx * bend) / cosLat

  const steps = 24
  const points: Array<[number, number]> = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const inv = 1 - t
    const lat =
      inv * inv * path.fromLat +
      2 * inv * t * ctrlLat +
      t * t * path.toLat
    const lon =
      inv * inv * path.fromLon +
      2 * inv * t * ctrlLon +
      t * t * path.toLon
    points.push([lat, lon])
  }

  // Place directional arrowhead slightly before the destination pin
  const tArrow = 0.78
  const invA = 1 - tArrow
  const arrowLat =
    invA * invA * path.fromLat +
    2 * invA * tArrow * ctrlLat +
    tArrow * tArrow * path.toLat
  const arrowLon =
    invA * invA * path.fromLon +
    2 * invA * tArrow * ctrlLon +
    tArrow * tArrow * path.toLon

  // Derivative in screen coordinates (x right = +lon*cosLat, y down = -lat)
  const dLatDt =
    2 * invA * (ctrlLat - path.fromLat) + 2 * tArrow * (path.toLat - ctrlLat)
  const dLonDt =
    (2 * invA * (ctrlLon - path.fromLon) +
      2 * tArrow * (path.toLon - ctrlLon)) *
    cosLat
  const arrowAngleDeg = (Math.atan2(-dLatDt, dLonDt) * 180) / Math.PI

  return { points, arrowLat, arrowLon, arrowAngleDeg }
}

const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

export class IgnLeafletMapElement extends HTMLElement {
  private _map: L.Map | null = null
  private _container: HTMLDivElement | null = null
  private _resizeObserver: ResizeObserver | null = null
  private _baseTileLayer: L.TileLayer | null = null
  private _overlayTileLayer: L.TileLayer | null = null
  private _pathsLayer: L.LayerGroup | null = null
  private _markersLayer: L.LayerGroup | null = null
  private _zoomGatedMarkers: Array<{
    readonly layer: L.Layer
    readonly minZoom: number
    readonly selected: boolean
  }> = []

  private _layerId: MapLayerId = "etatmajor"
  private _overlayLayerId: MapLayerId | "" = ""
  private _overlayOpacity = 65
  private _markersJson = "[]"
  private _pathsJson = "[]"
  private _viewTargetJson = ""
  private _showScale = true
  private _accentColor = "#8c3a2b"

  private _activeBaseId: MapLayerId | null = null
  private _activeOverlayId: MapLayerId | "" = ""
  private _lastMarkersJson = ""
  private _lastPathsJson = ""
  private _lastViewTargetId = ""
  private _hasInitialView = false
  private _sizedOnce = false

  set layer(value: string) {
    const next: MapLayerId = isMapLayerId(value) ? value : "etatmajor"
    if (next === this._layerId) return
    this._layerId = next
    this._syncTileLayers()
  }

  get layer(): string {
    return this._layerId
  }

  set overlayLayer(value: string) {
    const next: MapLayerId | "" = isMapLayerId(value) ? value : ""
    if (next === this._overlayLayerId) return
    this._overlayLayerId = next
    this._syncTileLayers()
  }

  get overlayLayer(): string {
    return this._overlayLayerId
  }

  set overlayOpacity(value: number) {
    const clamped = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 65))
    if (clamped === this._overlayOpacity) return
    this._overlayOpacity = clamped
    if (this._overlayTileLayer !== null) {
      this._overlayTileLayer.setOpacity(clamped / 100)
    }
  }

  get overlayOpacity(): number {
    return this._overlayOpacity
  }

  set markersJson(value: string) {
    if (value === this._markersJson) return
    this._markersJson = value
    this._syncMarkers()
  }

  get markersJson(): string {
    return this._markersJson
  }

  set pathsJson(value: string) {
    if (value === this._pathsJson) return
    this._pathsJson = value
    this._syncPaths()
  }

  get pathsJson(): string {
    return this._pathsJson
  }

  set viewTargetJson(value: string) {
    if (value === this._viewTargetJson) return
    this._viewTargetJson = value
    this._syncViewTarget()
  }

  get viewTargetJson(): string {
    return this._viewTargetJson
  }

  set showScale(value: boolean) {
    this._showScale = value
  }

  get showScale(): boolean {
    return this._showScale
  }

  set accentColor(value: string) {
    const next = value.trim() !== "" ? value.trim() : "#8c3a2b"
    if (next === this._accentColor) return
    this._accentColor = next
    this._lastMarkersJson = ""
    this._lastPathsJson = ""
    this._syncPaths()
    this._syncMarkers()
  }

  get accentColor(): string {
    return this._accentColor
  }

  get mapZoom(): number | null {
    return this._map !== null ? this._map.getZoom() : null
  }

  get mapCenter(): { readonly lat: number; readonly lon: number } | null {
    if (this._map === null) return null
    const c = this._map.getCenter()
    return { lat: c.lat, lon: c.lng }
  }

  connectedCallback(): void {
    if (this._map !== null) {
      this._map.invalidateSize({ animate: false })
      return
    }

    const container = document.createElement("div")
    container.className = "ign-map-canvas"
    this.appendChild(container)
    this._container = container

    const map = L.map(container, {
      center: [43.5753, -0.836],
      zoom: 11,
      minZoom: 5,
      maxZoom: 18,
      zoomControl: true,
      attributionControl: true,
      scrollWheelZoom: true
    })

    map.attributionControl.setPrefix(false)

    if (this._showScale) {
      L.control
        .scale({ imperial: false, maxWidth: 115, position: "bottomleft" })
        .addTo(map)
    }

    this._pathsLayer = L.layerGroup().addTo(map)
    this._markersLayer = L.layerGroup().addTo(map)
    this._map = map
    map.on("zoomend", () => this._syncZoomGatedMarkers())

    this._activeBaseId = null
    this._activeOverlayId = ""
    this._lastMarkersJson = ""
    this._lastPathsJson = ""
    this._lastViewTargetId = ""
    this._hasInitialView = false
    this._sizedOnce = false

    this._syncTileLayers()
    this._syncPaths()
    this._syncMarkers()
    this._syncViewTarget()

    if (typeof ResizeObserver !== "undefined") {
      this._resizeObserver = new ResizeObserver((entries) => {
        if (this._map === null) return
        const rect = entries[0]?.contentRect
        if (rect && rect.width > 0 && rect.height > 0) {
          this._map.invalidateSize({ animate: false })
          if (!this._sizedOnce) {
            this._sizedOnce = true
            this._applyViewTarget(false)
          }
        }
      })
      this._resizeObserver.observe(this)
    }

    requestAnimationFrame(() => {
      if (this._map !== null) {
        this._map.invalidateSize({ animate: false })
      }
    })
  }

  disconnectedCallback(): void {
    if (this._resizeObserver !== null) {
      this._resizeObserver.disconnect()
      this._resizeObserver = null
    }
    if (this._map !== null) {
      this._map.remove()
      this._map = null
    }
    this._baseTileLayer = null
    this._overlayTileLayer = null
    this._pathsLayer = null
    this._markersLayer = null
    this._zoomGatedMarkers = []
    if (this._container !== null && this._container.parentNode === this) {
      this.removeChild(this._container)
    }
    this._container = null
  }

  private _syncTileLayers(): void {
    if (this._map === null) return

    if (this._activeBaseId !== this._layerId) {
      if (this._baseTileLayer !== null) {
        this._map.removeLayer(this._baseTileLayer)
      }
      this._baseTileLayer = createIgnTileLayer(this._layerId, 1, 1)
      this._baseTileLayer.addTo(this._map)
      this._activeBaseId = this._layerId
    }

    if (this._activeOverlayId !== this._overlayLayerId) {
      if (this._overlayTileLayer !== null) {
        this._map.removeLayer(this._overlayTileLayer)
        this._overlayTileLayer = null
      }
      if (this._overlayLayerId !== "") {
        this._overlayTileLayer = createIgnTileLayer(
          this._overlayLayerId,
          this._overlayOpacity / 100,
          2
        )
        this._overlayTileLayer.addTo(this._map)
      }
      this._activeOverlayId = this._overlayLayerId
    } else if (this._overlayTileLayer !== null) {
      this._overlayTileLayer.setOpacity(this._overlayOpacity / 100)
    }
  }

  private _syncPaths(): void {
    if (this._map === null || this._pathsLayer === null) return
    if (this._lastPathsJson === this._pathsJson) return
    this._lastPathsJson = this._pathsJson
    this._pathsLayer.clearLayers()

    let specs: ReadonlyArray<LeafletPathSpec> = []
    try {
      specs = JSON.parse(this._pathsJson) as ReadonlyArray<LeafletPathSpec>
    } catch {
      return
    }

    const accent = escapeHtml(this._accentColor)
    for (const p of specs) {
      const { points, arrowLat, arrowLon, arrowAngleDeg } = buildCurvedBezier(p)
      L.polyline(points, {
        color: this._accentColor,
        weight: 2.5,
        opacity: 0.9,
        dashArray: "6 5",
        interactive: false
      }).addTo(this._pathsLayer)

      const arrowIcon = L.divIcon({
        className: "ign-arrow-head",
        html: `<svg width="14" height="14" viewBox="0 0 14 14" style="transform:rotate(${arrowAngleDeg.toFixed(1)}deg)" aria-hidden="true"><path d="M2 2 L12 7 L2 12 L4.5 7 Z" fill="${accent}" stroke="#fcf9f3" stroke-width="1.1"/></svg>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      })
      L.marker([arrowLat, arrowLon], {
        icon: arrowIcon,
        interactive: false,
        keyboard: false
      }).addTo(this._pathsLayer)
    }
  }

  private _emitPlaceSelect(key: string): void {
    this.dispatchEvent(
      new CustomEvent("place-select", {
        detail: { key },
        bubbles: true,
        composed: true
      })
    )
  }

  private _syncZoomGatedMarkers(): void {
    if (this._map === null || this._markersLayer === null) return
    const zoom = this._map.getZoom()
    for (const item of this._zoomGatedMarkers) {
      const shouldShow = item.selected || zoom >= item.minZoom
      const isShown = this._markersLayer.hasLayer(item.layer)
      if (shouldShow && !isShown) {
        this._markersLayer.addLayer(item.layer)
      } else if (!shouldShow && isShown) {
        this._markersLayer.removeLayer(item.layer)
      }
    }
  }

  private _syncMarkers(): void {
    if (this._map === null || this._markersLayer === null) return
    if (this._lastMarkersJson === this._markersJson) return
    this._lastMarkersJson = this._markersJson
    this._markersLayer.clearLayers()
    this._zoomGatedMarkers = []

    let specs: ReadonlyArray<LeafletMarkerSpec> = []
    try {
      specs = JSON.parse(this._markersJson) as ReadonlyArray<LeafletMarkerSpec>
    } catch {
      return
    }

    const currentZoom = this._map.getZoom()
    const accent = escapeHtml(this._accentColor)
    for (const m of specs) {
      const latLng: L.LatLngExpression = [m.lat, m.lon]

      if (m.shape === "circle" || m.shape === "ring") {
        if (m.selected) {
          L.circleMarker(latLng, {
            radius: m.radius + 6,
            fill: false,
            color: this._accentColor,
            weight: 2.4,
            dashArray: "5 4",
            interactive: false
          }).addTo(this._markersLayer)
        }

        const circle = L.circleMarker(latLng, {
          radius: m.radius,
          fillColor: m.fillColor,
          fillOpacity: m.muted ? 0.24 : m.fillOpacity,
          color: m.selected ? "#1a1714" : m.strokeColor,
          weight: m.selected ? 3 : m.strokeWeight,
          interactive: true,
          className: m.muted ? "ign-marker-muted" : "ign-marker-circle"
        })

        circle.bindTooltip(escapeHtml(m.tooltip), {
          direction: "top",
          offset: [0, -(m.radius + 3)],
          className: "ign-tooltip"
        })
        circle.on("click", () => this._emitPlaceSelect(m.key))
        circle.addTo(this._markersLayer)

        if (m.countText !== undefined && m.countText !== "" && !m.muted) {
          const countIcon = L.divIcon({
            className: "ign-count-label",
            html: `<span>${escapeHtml(m.countText)}</span>`,
            iconSize: [28, 16],
            iconAnchor: [14, 8]
          })
          L.marker(latLng, {
            icon: countIcon,
            interactive: false,
            keyboard: false
          }).addTo(this._markersLayer)
        }
        continue
      }

      if (m.shape === "diamond") {
        const size = m.selected ? 26 : 20
        const half = size / 2
        const r = m.selected ? 8 : 6.8
        const ringSvg = m.selected
          ? `<circle cx="${half}" cy="${half}" r="${half - 1.5}" fill="none" stroke="${accent}" stroke-width="2" stroke-dasharray="4 3"/>`
          : ""
        const diamondSvg = `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">${ringSvg}<polygon points="${half},${half - r} ${half + r},${half} ${half},${half + r} ${half - r},${half}" fill="${escapeHtml(m.fillColor)}" stroke="${escapeHtml(m.selected ? "#1a1714" : m.strokeColor)}" stroke-width="${m.strokeWeight}"/></svg>`

        const marker = L.marker(latLng, {
          icon: L.divIcon({
            className: `ign-diamond-icon${m.selected ? " is-selected" : ""}`,
            html: diamondSvg,
            iconSize: [size, size],
            iconAnchor: [half, half]
          }),
          title: m.label,
          keyboard: true,
          zIndexOffset: m.selected ? 450 : m.minZoom !== undefined ? 260 : 100
        })
        marker.bindTooltip(escapeHtml(m.permanentLabel ? m.label : m.tooltip), {
          permanent: m.permanentLabel === true,
          direction: "top",
          offset: [0, -half],
          className: m.permanentLabel
            ? `ign-pin-label${m.selected ? " is-active" : ""}`
            : "ign-tooltip"
        })
        marker.on("click", () => this._emitPlaceSelect(m.key))
        if (m.minZoom !== undefined) {
          const isSelected = m.selected === true
          this._zoomGatedMarkers.push({
            layer: marker,
            minZoom: m.minZoom,
            selected: isSelected
          })
          if (isSelected || currentZoom >= m.minZoom) {
            marker.addTo(this._markersLayer)
          }
        } else {
          marker.addTo(this._markersLayer)
        }
        continue
      }

      // shape === "pin" (mini-map numbered pins)
      const pinSize = 26
      const pinHalf = pinSize / 2
      const haloColor = m.selected
        ? "rgba(36, 76, 110, 0.22)"
        : "rgba(252, 249, 243, 0.9)"
      const haloStroke = m.selected ? accent : accent
      const haloStrokeOpacity = m.selected ? "1" : "0.45"
      const stepMarkup =
        m.stepText !== undefined && m.stepText !== ""
          ? `<text x="${pinHalf}" y="${pinHalf + 3.5}" text-anchor="middle" font-size="10" font-weight="700" fill="#fcf9f3" font-family="-apple-system,BlinkMacSystemFont,sans-serif">${escapeHtml(m.stepText)}</text>`
          : ""
      const pinSvg = `<svg width="${pinSize}" height="${pinSize}" viewBox="0 0 ${pinSize} ${pinSize}" aria-hidden="true"><circle cx="${pinHalf}" cy="${pinHalf}" r="11.5" fill="${haloColor}" stroke="${haloStroke}" stroke-opacity="${haloStrokeOpacity}" stroke-width="1.5"/><circle cx="${pinHalf}" cy="${pinHalf}" r="8.2" fill="${escapeHtml(m.fillColor)}" stroke="#fcf9f3" stroke-width="2"/>${stepMarkup}</svg>`

      const pin = L.marker(latLng, {
        icon: L.divIcon({
          className: `ign-pin-icon${m.selected ? " is-selected" : ""}`,
          html: pinSvg,
          iconSize: [pinSize, pinSize],
          iconAnchor: [pinHalf, pinHalf]
        }),
        title: m.label,
        keyboard: true,
        zIndexOffset: m.selected ? 500 : 200
      })
      pin.bindTooltip(escapeHtml(m.permanentLabel ? m.label : m.tooltip), {
        permanent: m.permanentLabel === true,
        direction: "top",
        offset: [0, -13],
        className: m.permanentLabel
          ? `ign-pin-label${m.selected ? " is-active" : ""}`
          : "ign-tooltip"
      })
      pin.on("click", () => this._emitPlaceSelect(m.key))
      pin.addTo(this._markersLayer)
    }
  }

  private _syncViewTarget(): void {
    if (this._map === null || this._viewTargetJson === "") return
    let target: LeafletViewTarget
    try {
      target = JSON.parse(this._viewTargetJson) as LeafletViewTarget
    } catch {
      return
    }
    if (target.id === this._lastViewTargetId) return
    this._lastViewTargetId = target.id
    const animate = this._hasInitialView && !prefersReducedMotion()
    this._hasInitialView = true
    this._applyParsedTarget(target, animate)
  }

  private _applyViewTarget(animate: boolean): void {
    if (this._map === null || this._viewTargetJson === "") return
    try {
      const target = JSON.parse(this._viewTargetJson) as LeafletViewTarget
      this._applyParsedTarget(target, animate)
    } catch {
      // ignore invalid JSON
    }
  }

  private _applyParsedTarget(target: LeafletViewTarget, animate: boolean): void {
    if (this._map === null) return
    if (target.kind === "bounds") {
      const bounds = L.latLngBounds(
        [target.bounds[0][0], target.bounds[0][1]],
        [target.bounds[1][0], target.bounds[1][1]]
      )
      if (animate) {
        this._map.flyToBounds(bounds, {
          padding: [target.padding, target.padding],
          maxZoom: target.maxZoom,
          duration: 0.65
        })
      } else {
        this._map.fitBounds(bounds, {
          padding: [target.padding, target.padding],
          maxZoom: target.maxZoom,
          animate: false
        })
        this._syncZoomGatedMarkers()
      }
      return
    }

    if (animate) {
      this._map.flyTo([target.lat, target.lon], target.zoom, {
        duration: 0.65
      })
    } else {
      this._map.setView([target.lat, target.lon], target.zoom, {
        animate: false
      })
      this._syncZoomGatedMarkers()
    }
  }
}

export const registerIgnLeafletMapElement = (): void => {
  if (
    typeof customElements !== "undefined" &&
    customElements.get("ign-leaflet-map") === undefined
  ) {
    customElements.define("ign-leaflet-map", IgnLeafletMapElement)
  }
}

export const IgnLeafletMap = Html.customElement({
  tag: "ign-leaflet-map",
  properties: {
    layer: Schema.String,
    overlayLayer: Schema.String,
    overlayOpacity: Schema.Number,
    markersJson: Schema.String,
    pathsJson: Schema.String,
    viewTargetJson: Schema.String,
    showScale: Schema.Boolean,
    accentColor: Schema.String
  },
  events: {
    "place-select": Schema.Struct({ key: Schema.String })
  }
})
