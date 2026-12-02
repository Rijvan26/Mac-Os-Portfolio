/**
 * Pure Canvas2D hybrid portrait engine (Greenish Hacker Aesthetic):
 * - Clean transparent-background portrait cutout (`/profile-cutout.png` -> fallback)
 * - Left ~63% remains clean moody studio portrait (no golden letters over the face)
 * - Right ~37% dissolves into sampled glitch pixel squares + emerald/crimson accents
 *   mixed with dense micro code snippets and shimmering horizontal hacker glitch lines,
 *   blowing strictly left-to-right and fading smoothly away at the end.
 */

const TWO_PI = Math.PI * 2

const CODE_SNIPPETS = [
  '0x0F', 'const', '=>', '</>', 'async', 'ssh', 'sudo', '0xFF', 'fn()',
  '[i]', 'root', 'MERN', 'grep', '&&', 'ping', '404', 'AES', 'npm',
]

// Greenish hacker palette (matrix green, mint phosphor, soft white, crimson alert)
const SNIPPET_COLORS = ['#00FF88', '#6EE7B7', '#D1FAE5', '#FF2D55']
const LINE_COLORS = ['#00FF88', '#6EE7B7', '#FF2D55']

export const clamp = (v, min, max) => (v < min ? min : v > max ? max : v)

export const smoothstep = (edge0, edge1, x) => {
  if (edge1 === edge0) return x < edge0 ? 0 : 1
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

export const randRange = (min, max) => min + Math.random() * (max - min)

const rowNoise = (rowIdx) =>
  Math.sin(rowIdx * 0.27) * 0.55 + Math.sin(rowIdx * 0.61 + 1.3) * 0.3 + Math.cos(rowIdx * 0.15) * 0.15

/**
 * Load portrait image with ordered fallback:
 * /profile-cutout.png (transparent background) -> /profile-graded.jpg -> /profile.jpg -> null.
 */
export const loadPortraitImage = (customSrc, onComplete, isCancelledRef) => {
  const candidates = []
  if (customSrc && customSrc !== '/profile.jpg' && customSrc !== '/profile-graded.jpg') {
    candidates.push(customSrc)
  } else {
    candidates.push('/profile-cutout.png')
    candidates.push('/profile-graded.jpg')
  }
  candidates.push('/profile.jpg')

  let attempt = 0
  const img = new Image()
  img.crossOrigin = 'anonymous'

  const tryNext = () => {
    if (isCancelledRef.current) return
    if (attempt >= candidates.length) {
      onComplete(null)
      return
    }
    const nextSrc = candidates[attempt++]
    img.src = nextSrc
  }

  img.onload = () => {
    if (isCancelledRef.current) return
    if (img.naturalWidth > 0 && img.naturalHeight > 0) {
      onComplete(img)
    } else {
      tryNext()
    }
  }

  img.onerror = () => {
    tryNext()
  }

  tryNext()
  return img
}

/**
 * Pre-render crisp offscreen sprite atlas for small, dense micro code snippets at DPR.
 */
const buildSnippetAtlas = (dpr) => {
  const snipCellWCss = 42
  const snipCellHCss = 13
  const snipCellWPx = Math.round(snipCellWCss * dpr)
  const snipCellHPx = Math.round(snipCellHCss * dpr)
  const snipFontPx = Math.round(8.2 * dpr)

  const snippetCanvas = document.createElement('canvas')
  snippetCanvas.width = CODE_SNIPPETS.length * snipCellWPx
  snippetCanvas.height = SNIPPET_COLORS.length * snipCellHPx
  const sctx = snippetCanvas.getContext('2d')
  if (sctx) {
    sctx.font = `600 ${snipFontPx}px "Space Mono", "SF Mono", Menlo, Monaco, Consolas, monospace`
    sctx.textAlign = 'left'
    sctx.textBaseline = 'middle'
    for (let row = 0; row < SNIPPET_COLORS.length; row++) {
      sctx.fillStyle = SNIPPET_COLORS[row]
      const cy = row * snipCellHPx + snipCellHPx * 0.52
      for (let col = 0; col < CODE_SNIPPETS.length; col++) {
        const cx = col * snipCellWPx + Math.round(1.5 * dpr)
        sctx.fillText(CODE_SNIPPETS[col], cx, cy)
      }
    }
  }

  return { snippetCanvas, snipCellWCss, snipCellHCss, snipCellWPx, snipCellHPx }
}

/**
 * Build cached offscreen graded images (`clear`, `dark`, `darkLeft`, `tintRed`, `tintGreen`).
 */
export const createPortraitImages = ({ img, IW, IH, dpr, isLight, faceZoneStart = 0.0 }) => {
  if (!img || IW <= 0 || IH <= 0) return null

  const w = Math.max(1, Math.round(IW * dpr))
  const h = Math.max(1, Math.round(IH * dpr))

  const clearCanvas = document.createElement('canvas')
  clearCanvas.width = w
  clearCanvas.height = h
  const cctx = clearCanvas.getContext('2d', { willReadFrequently: true })
  if (!cctx) return null

  const imgAspect = img.naturalWidth / img.naturalHeight
  const boxAspect = w / h
  let sx = 0
  let sy = 0
  let sw = img.naturalWidth
  let sh = img.naturalHeight
  if (Math.abs(imgAspect - boxAspect) > 0.005) {
    if (imgAspect > boxAspect) {
      sw = sh * boxAspect
      sx = (img.naturalWidth - sw) * 0.5
    } else {
      sh = sw / boxAspect
      sy = (img.naturalHeight - sh) * 0.12
    }
  }
  cctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h)

  if (!isLight) {
    cctx.globalCompositeOperation = 'source-atop'

    // Subtle deep emerald-obsidian rim blend so cutout integrates seamlessly on #030705
    cctx.fillStyle = 'rgba(4, 14, 9, 0.22)'
    cctx.fillRect(0, 0, w, h)

    // Bottom melt gradient over lower 26%
    const botGrad = cctx.createLinearGradient(0, h * 0.74, 0, h)
    botGrad.addColorStop(0, 'rgba(3, 7, 5, 0)')
    botGrad.addColorStop(1, 'rgba(3, 7, 5, 0.94)')
    cctx.fillStyle = botGrad
    cctx.fillRect(0, h * 0.74, w, h * 0.26)

    // Soft bottom alpha fade
    cctx.globalCompositeOperation = 'destination-out'
    const botOut = cctx.createLinearGradient(0, h * 0.84, 0, h)
    botOut.addColorStop(0, 'rgba(0, 0, 0, 0)')
    botOut.addColorStop(1, 'rgba(0, 0, 0, 1)')
    cctx.fillStyle = botOut
    cctx.fillRect(0, h * 0.84, w, h * 0.16)
  } else {
    cctx.globalCompositeOperation = 'destination-out'
    const botOut = cctx.createLinearGradient(0, h * 0.78, 0, h)
    botOut.addColorStop(0, 'rgba(0, 0, 0, 0)')
    botOut.addColorStop(1, 'rgba(0, 0, 0, 1)')
    cctx.fillStyle = botOut
    cctx.fillRect(0, h * 0.78, w, h * 0.22)
  }

  cctx.globalCompositeOperation = 'source-over'
  const clearPixels = cctx.getImageData(0, 0, w, h).data

  let darkCanvas = null
  let darkLeftCanvas = null
  let tintRedCanvas = null
  let tintGreenCanvas = null

  if (!isLight) {
    darkCanvas = document.createElement('canvas')
    darkCanvas.width = w
    darkCanvas.height = h
    const dctx = darkCanvas.getContext('2d')
    if (dctx) {
      dctx.drawImage(clearCanvas, 0, 0)
      dctx.globalCompositeOperation = 'source-atop'
      dctx.fillStyle = 'rgba(3, 12, 7, 0.56)'
      dctx.fillRect(0, 0, w, h)
      dctx.globalCompositeOperation = 'source-over'
    }

    // When faceZoneStart <= 0.05 (full-image glitch), keep dark portrait base fading softly at right 25%
    darkLeftCanvas = document.createElement('canvas')
    darkLeftCanvas.width = w
    darkLeftCanvas.height = h
    const lctx = darkLeftCanvas.getContext('2d')
    if (lctx && darkCanvas) {
      lctx.drawImage(darkCanvas, 0, 0)
      lctx.globalCompositeOperation = 'destination-out'
      const effectiveEdge = faceZoneStart <= 0.05 ? 0.74 : faceZoneStart
      const stripH = Math.max(2, Math.round(4 * dpr))
      for (let py = 0, rIdx = 0; py < h; py += stripH, rIdx++) {
        const edgeFrac = clamp(
          effectiveEdge + rowNoise(rIdx) * 0.025,
          Math.max(0.2, effectiveEdge - 0.06),
          Math.min(0.92, effectiveEdge + 0.06)
        )
        const fadeStartX = edgeFrac * w
        const fadeSpan = Math.max(12, w * 0.14)
        const g = lctx.createLinearGradient(fadeStartX, 0, fadeStartX + fadeSpan, 0)
        g.addColorStop(0, 'rgba(0,0,0,0)')
        g.addColorStop(1, 'rgba(0,0,0,1)')
        lctx.fillStyle = g
        lctx.fillRect(fadeStartX, py, w - fadeStartX, stripH + 1)
      }
      lctx.globalCompositeOperation = 'source-over'
    }

    const buildTint = (tintColor) => {
      const tw = Math.max(1, Math.round(w * 0.5))
      const th = Math.max(1, Math.round(h * 0.5))
      const tintCanvas = document.createElement('canvas')
      tintCanvas.width = tw
      tintCanvas.height = th
      const tctx = tintCanvas.getContext('2d')
      if (tctx) {
        tctx.globalCompositeOperation = 'source-over'
        tctx.drawImage(clearCanvas, 0, 0, tw, th)
        tctx.globalCompositeOperation = 'multiply'
        tctx.fillStyle = tintColor
        tctx.fillRect(0, 0, tw, th)
        tctx.globalCompositeOperation = 'destination-in'
        tctx.drawImage(clearCanvas, 0, 0, tw, th)
        tctx.globalCompositeOperation = 'source-over'
      }
      return tintCanvas
    }

    tintRedCanvas = buildTint('#FF2D55')
    tintGreenCanvas = buildTint('#00FF88')
  }

  return {
    clearCanvas,
    darkCanvas,
    darkLeftCanvas,
    tintRedCanvas,
    tintGreenCanvas,
    clearPixels,
    w,
    h,
  }
}

/**
 * Sample ONLY the right ~37% (`nx >= faceZoneStart + noise`) into:
 * 1) Static broken edge cells
 * 2) Blowing square glitch pixels (12-bit quantized color buckets + emerald/crimson accents)
 * 3) Dense blowing micro code snippets
 * 4) Persistent shimmering horizontal hacker glitch lines
 */
export const buildParticles = ({
  clearPixels,
  w,
  h,
  L,
  T,
  IW,
  IH,
  dpr,
  cellSize,
  Dmax,
  cfg,
  allowSnippets,
}) => {
  const cols = Math.max(1, Math.ceil(IW / cellSize))
  const rows = Math.max(1, Math.ceil(IH / cellSize))
  const cap = cols * rows

  const statX = new Float32Array(cap)
  const statY = new Float32Array(cap)
  const statW = new Float32Array(cap)
  const statH = new Float32Array(cap)
  const statKey = new Uint16Array(cap)
  const statCounts = new Int32Array(4096)
  let statCount = 0

  const hx = new Float32Array(cap)
  const hy = new Float32Array(cap)
  const dd = new Float32Array(cap)
  const dirX = new Float32Array(cap)
  const dirY = new Float32Array(cap)
  const speed = new Float32Array(cap)
  const phase = new Float32Array(cap)
  const delay = new Float32Array(cap)
  const idleSize = new Float32Array(cap)
  const wobbleAmp = new Float32Array(cap)
  const bucketKeys = new Uint16Array(cap)
  const bucketCounts = new Int32Array(4096)
  let count = 0

  const startBase = cfg.faceZoneStart ?? 0
  const isFullImg = startBase <= 0.05
  const zoneSpan = Math.max(0.08, 1 - startBase)

  let rowIdx = 0
  for (let y = cellSize * 0.5; y < IH; y += cellSize, rowIdx++) {
    const py = Math.min(h - 1, Math.max(0, Math.round(y * dpr)))
    const rowOff = py * w
    const rowBoundary = isFullImg
      ? 0
      : clamp(
          startBase + rowNoise(rowIdx) * 0.024,
          Math.max(0.2, startBase - 0.06),
          Math.min(0.92, startBase + 0.06)
        )

    for (let x = cellSize * 0.5; x < IW; x += cellSize) {
      const nx = x / IW
      if (nx < rowBoundary) continue

      const px = Math.min(w - 1, Math.max(0, Math.round(x * dpr)))
      const idx = (rowOff + px) * 4

      const a = clearPixels[idx + 3]
      if (a < 40) continue

      const r = clearPixels[idx]
      const g = clearPixels[idx + 1]
      const b = clearPixels[idx + 2]
      const lum = (r + g + b) / 3
      if (lum < cfg.lumMin) continue

      const p = clamp((nx - rowBoundary) / zoneSpan, 0, 1)

      // Hacker-green & crimson cyber glitch accents (~9% of cells) mixed with portrait colors
      const accentRoll = Math.random()
      let key
      if (accentRoll < 0.055) {
        key = (0 << 8) | (15 << 4) | 8 // neon matrix green #00FF88
      } else if (accentRoll < 0.08) {
        key = (4 << 8) | (14 << 4) | 9 // mint green #6EE7B7
      } else if (accentRoll < 0.095) {
        key = (15 << 8) | (2 << 4) | 5 // glitch red #FF2D55
      } else {
        key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4)
      }

      if (Math.random() > Math.pow(p, 0.85) * 0.72) {
        const si = statCount++
        const isWide = Math.random() < 0.3
        statX[si] = L + x
        statY[si] = T + y
        statW[si] = isWide ? cellSize * 1.65 : cellSize * 0.92
        statH[si] = Math.max(2, cellSize * 0.55)
        statKey[si] = key
        statCounts[key] += 1
      }

      const i = count++
      hx[i] = L + x
      hy[i] = T + y
      dd[i] = Dmax * (isFullImg ? 0.18 + 0.82 * p : 0.25 + 0.75 * p) * (0.38 + Math.random() * 0.88)
      dirX[i] = 0.84 + Math.random() * 0.52
      dirY[i] = -0.16 + Math.random() * 0.32
      speed[i] = 0.09 + Math.random() * 0.16
      phase[i] = Math.random()
      delay[i] = Math.random() * 0.42
      idleSize[i] =
        cellSize *
        (0.55 + 0.45 * Math.random()) *
        (Math.random() < 0.14 ? 1.6 : 0.92)
      wobbleAmp[i] = 0.8 + 2.6 * p
      bucketKeys[i] = key
      bucketCounts[key] += 1
    }
  }

  const compileBuckets = (countsArr, keysArr, total) => {
    let numBuckets = 0
    for (let k = 0; k < 4096; k++) {
      if (countsArr[k] > 0) numBuckets += 1
    }
    const activeColors = new Array(numBuckets)
    const activeStart = new Int32Array(numBuckets)
    const activeEnd = new Int32Array(numBuckets)
    const writeCursor = new Int32Array(4096)

    let offset = 0
    let bIdx = 0
    for (let k = 0; k < 4096; k++) {
      const c = countsArr[k]
      if (c === 0) continue
      const qr = (k >> 8) & 0xf
      const qg = (k >> 4) & 0xf
      const qb = k & 0xf
      activeColors[bIdx] = `rgb(${qr * 17},${qg * 17},${qb * 17})`
      activeStart[bIdx] = offset
      activeEnd[bIdx] = offset + c
      writeCursor[k] = offset
      offset += c
      bIdx += 1
    }

    const sortedOrder = new Int32Array(total)
    for (let i = 0; i < total; i++) {
      const k = keysArr[i]
      sortedOrder[writeCursor[k]++] = i
    }

    return { numBuckets, activeColors, activeStart, activeEnd, sortedOrder }
  }

  const statBuckets = compileBuckets(statCounts, statKey, statCount)
  const flyBuckets = compileBuckets(bucketCounts, bucketKeys, count)

  // Dense micro code snippets blowing from the right 37% zone
  const snippetAtlas = allowSnippets ? buildSnippetAtlas(dpr) : null
  const snipTotal =
    allowSnippets && count > 0
      ? Math.min(cfg.maxSparks || 190, Math.max(24, Math.round(count * (cfg.sparkRatio || 0.28))))
      : 0

  const snipSourceIdx = new Int32Array(snipTotal)
  const snipType = new Uint8Array(snipTotal)
  const snipColorRow = new Uint8Array(snipTotal)
  const snipScale = new Float32Array(snipTotal)
  const snipSpeed = new Float32Array(snipTotal)
  const snipPhase = new Float32Array(snipTotal)
  const snipDrift = new Float32Array(snipTotal)

  const stride = snipTotal > 0 ? count / snipTotal : 1
  for (let s = 0; s < snipTotal; s++) {
    const pick = Math.min(
      count - 1,
      Math.floor(s * stride + Math.random() * Math.max(1, stride * 0.7))
    )
    snipSourceIdx[s] = pick
    snipType[s] = Math.floor(Math.random() * CODE_SNIPPETS.length)
    const roll = Math.random()
    // 55% matrix green, 25% mint, 12% pale phosphor, 8% red alert
    snipColorRow[s] = roll < 0.55 ? 0 : roll < 0.8 ? 1 : roll < 0.92 ? 2 : 3
    snipScale[s] = 0.72 + Math.random() * 0.34
    snipSpeed[s] = 0.1 + Math.random() * 0.16
    snipPhase[s] = (s / Math.max(1, snipTotal) + Math.random() * 0.25) % 1
    snipDrift[s] = Dmax * (0.55 + Math.random() * 0.82)
  }

  // Persistent shimmering horizontal hacker glitch lines across full portrait & wind zone
  const hLineCount = Math.min(24, Math.max(12, Math.round(IH / 30)))
  const hLineY = new Float32Array(hLineCount)
  const hLineX = new Float32Array(hLineCount)
  const hLineW = new Float32Array(hLineCount)
  const hLineThick = new Float32Array(hLineCount)
  const hLinePhase = new Float32Array(hLineCount)
  const hLineSpeed = new Float32Array(hLineCount)
  const hLineColor = new Uint8Array(hLineCount)

  for (let i = 0; i < hLineCount; i++) {
    hLineY[i] = T + randRange(IH * 0.08, IH * 0.92)
    hLineX[i] = L + IW * randRange(isFullImg ? 0.06 : startBase - 0.04, 0.94)
    hLineW[i] = randRange(IW * 0.25, IW * 0.52 + Dmax * 0.7)
    hLineThick[i] = Math.random() < 0.25 ? 1.5 : 1
    hLinePhase[i] = Math.random()
    hLineSpeed[i] = randRange(0.35, 0.95)
    const rCol = Math.random()
    hLineColor[i] = rCol < 0.6 ? 0 : rCol < 0.85 ? 1 : 2 // matrix green, mint, red
  }

  return {
    count,
    statCount,
    cellSize,
    statX: statX.subarray(0, statCount),
    statY: statY.subarray(0, statCount),
    statW: statW.subarray(0, statCount),
    statH: statH.subarray(0, statCount),
    statBuckets,
    hx: hx.subarray(0, count),
    hy: hy.subarray(0, count),
    dd: dd.subarray(0, count),
    dirX: dirX.subarray(0, count),
    dirY: dirY.subarray(0, count),
    speed: speed.subarray(0, count),
    phase: phase.subarray(0, count),
    delay: delay.subarray(0, count),
    idleSize: idleSize.subarray(0, count),
    wobbleAmp: wobbleAmp.subarray(0, count),
    flyBuckets,
    snippetAtlas,
    snipTotal,
    snipSourceIdx,
    snipType,
    snipColorRow,
    snipScale,
    snipSpeed,
    snipPhase,
    snipDrift,
    hLineCount,
    hLineY,
    hLineX,
    hLineW,
    hLineThick,
    hLinePhase,
    hLineSpeed,
    hLineColor,
  }
}

export const createBurstState = () => {
  const strips = new Array(9)
  for (let i = 0; i < 9; i++) {
    strips[i] = { y: 0, h: 4, dx: 0 }
  }
  return {
    active: false,
    endMs: 0,
    nextAtMs: performance.now() + 900,
    stripCount: 0,
    strips,
    splitPx: 8,
    lineYs: new Float32Array(4),
    lineXs: new Float32Array(4),
    lineWs: new Float32Array(4),
    lineColors: [0, 1, 0, 2],
  }
}

/**
 * Draw one frame in CSS px (assuming `ctx.setTransform(dpr, 0, 0, dpr, 0, 0)`).
 */
export const drawPortraitFrame = ({
  ctx,
  cw,
  ch,
  L,
  T,
  IW,
  IH,
  Dmax,
  clipRect,
  fadeStopX,
  assets,
  particles,
  burstState,
  tSec,
  nowMs,
  A,
  lightHoverScale,
  isLight,
  isOff,
  enableTears,
  enableSparks,
  ambientTearChance,
  burstEvery,
  burstMaxStrips,
}) => {
  ctx.clearRect(0, 0, cw, ch)

  if (!assets || !assets.clearCanvas) {
    ctx.fillStyle = isLight ? '#EEF1F7' : '#030705'
    ctx.fillRect(0, 0, cw, ch)
    return
  }

  const { clearCanvas, darkLeftCanvas, tintRedCanvas, tintGreenCanvas, w: offW, h: offH } = assets

  if (isLight) {
    ctx.save()
    if (clipRect) {
      ctx.beginPath()
      ctx.rect(clipRect.x, clipRect.y, clipRect.w, clipRect.h)
      ctx.clip()
    }
    const cx = L + IW * 0.5
    const cy = T + IH * 0.5
    ctx.translate(cx, cy)
    ctx.scale(lightHoverScale, lightHoverScale)
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
    ctx.drawImage(clearCanvas, -IW * 0.5, -IH * 0.5, IW, IH)
    ctx.restore()
    return
  }

  if (isOff) {
    ctx.save()
    if (clipRect) {
      ctx.beginPath()
      ctx.rect(clipRect.x, clipRect.y, clipRect.w, clipRect.h)
      ctx.clip()
    }
    ctx.globalAlpha = 1
    ctx.globalCompositeOperation = 'source-over'
    ctx.drawImage(clearCanvas, L, T, IW, IH)
    ctx.restore()
    return
  }

  if (enableTears && A < 0.6) {
    if (nowMs >= burstState.endMs) {
      burstState.active = false
      if (nowMs >= burstState.nextAtMs) {
        const dur = randRange(150, 280)
        burstState.active = true
        burstState.endMs = nowMs + dur
        burstState.nextAtMs = burstState.endMs + randRange(burstEvery[0], burstEvery[1])

        const minStrips = Math.min(5, burstMaxStrips)
        const sCount =
          burstMaxStrips <= 4
            ? Math.max(2, Math.floor(randRange(2, burstMaxStrips + 0.99)))
            : Math.floor(randRange(minStrips, burstMaxStrips + 0.99))
        burstState.stripCount = Math.min(9, sCount)

        const maxStripH = Math.max(4, IH * 0.05)
        for (let s = 0; s < burstState.stripCount; s++) {
          const sh = randRange(4, maxStripH)
          burstState.strips[s].y = randRange(0, Math.max(1, IH - sh))
          burstState.strips[s].h = sh
          burstState.strips[s].dx = (Math.random() < 0.5 ? -1 : 1) * randRange(10, 48)
        }

        burstState.splitPx = randRange(5, 15)
        const lineSpanMax = IW + Dmax * 0.72
        for (let l = 0; l < 4; l++) {
          burstState.lineYs[l] = T + randRange(IH * 0.08, IH * 0.92)
          burstState.lineXs[l] = L + randRange(IW * 0.14, IW * 0.62)
          burstState.lineWs[l] = randRange(IW * 0.35, Math.max(IW * 0.48, lineSpanMax * 0.65))
          burstState.lineColors[l] = Math.random() < 0.7 ? 0 : 2 // neon green or red
        }
      }
    }
  } else {
    burstState.active = false
  }

  ctx.save()
  if (clipRect) {
    ctx.beginPath()
    ctx.rect(clipRect.x, clipRect.y, clipRect.w, clipRect.h)
    ctx.clip()
  }

  // Layer 2: Clean left ~63% moody dark portrait
  const tearFade = 1 - smoothstep(0, 0.6, A)
  const baseDarkAlpha = 0.94 * (1 - smoothstep(0.45, 0.95, A))
  if (darkLeftCanvas && baseDarkAlpha > 0.002) {
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = baseDarkAlpha
    ctx.drawImage(darkLeftCanvas, L, T, IW, IH)
  }

  // Layer 3: Idle glitch tears & emerald/red RGB split bursts
  if (enableTears && A < 0.6 && tearFade > 0.01) {
    if (Math.random() < ambientTearChance) {
      const sh = randRange(2, 6)
      const syCss = randRange(0, Math.max(1, IH - sh))
      const dx = (Math.random() < 0.5 ? -1 : 1) * randRange(2, 9)
      const srcY = (syCss / IH) * offH
      const srcH = Math.max(1, (sh / IH) * offH)
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 0.55 * tearFade
      ctx.drawImage(clearCanvas, 0, srcY, offW, srcH, L + dx, T + syCss, IW, sh)
    }

    if (burstState.active) {
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 0.9 * tearFade
      for (let s = 0; s < burstState.stripCount; s++) {
        const strip = burstState.strips[s]
        const srcY = (strip.y / IH) * offH
        const srcH = Math.max(1, (strip.h / IH) * offH)
        ctx.drawImage(clearCanvas, 0, srcY, offW, srcH, L + strip.dx, T + strip.y, IW, strip.h)
      }

      if (tintRedCanvas && tintGreenCanvas) {
        const split = burstState.splitPx
        ctx.globalCompositeOperation = 'screen'
        ctx.globalAlpha = 0.52 * tearFade
        ctx.drawImage(tintRedCanvas, L - split, T, IW, IH)
        ctx.drawImage(tintGreenCanvas, L + split, T, IW, IH)
      }

      ctx.globalCompositeOperation = 'lighter'
      ctx.globalAlpha = 0.78 * tearFade
      for (let l = 0; l < 4; l++) {
        ctx.fillStyle = LINE_COLORS[burstState.lineColors[l]]
        ctx.fillRect(burstState.lineXs[l], burstState.lineYs[l], burstState.lineWs[l], 1)
      }
    }
  }

  // Layer 4 & 5: Pixel glitch, hacker lines & dense blowing micro code snippets
  if (A < 1 && particles) {
    const assembleFade = 1 - smoothstep(0.55, 1, A)
    const textSafeRight = fadeStopX ?? (clipRect ? clipRect.x + clipRect.w : cw)

    // Layer 4A: Persistent horizontal hacker glitch lines (2-segment fade rightward before text)
    if (enableTears && particles.hLineCount > 0 && assembleFade > 0.02) {
      const { hLineCount, hLineY, hLineX, hLineW, hLineThick, hLinePhase, hLineSpeed, hLineColor } =
        particles
      ctx.globalCompositeOperation = 'lighter'
      for (let l = 0; l < hLineCount; l++) {
        const pulse = Math.sin(tSec * hLineSpeed[l] * TWO_PI + hLinePhase[l] * TWO_PI)
        if (pulse < -0.15) continue
        const uRaw = tSec * hLineSpeed[l] * 0.35 + hLinePhase[l]
        const u = uRaw - Math.floor(uRaw)
        const slideX = u * Dmax * 0.32
        const startX = hLineX[l] + slideX * (1 - A)
        const availW = textSafeRight - startX
        if (availW <= 6) continue
        const totalW = Math.min(hLineW[l] * (1 - 0.35 * u) * (1 - A), availW)
        if (totalW < 4) continue

        const vis =
          clamp((pulse + 0.15) / 1.15, 0, 1) *
          assembleFade *
          (1 - smoothstep(textSafeRight - 100, textSafeRight, startX + totalW))
        if (vis <= 0.02) continue

        ctx.fillStyle = LINE_COLORS[hLineColor[l]]
        ctx.globalAlpha = 0.42 * vis
        ctx.fillRect(startX, hLineY[l], totalW * 0.55, hLineThick[l])
        ctx.globalAlpha = 0.14 * vis
        ctx.fillRect(startX + totalW * 0.55, hLineY[l], totalW * 0.45, hLineThick[l])
      }
    }

    // Layer 4B: Static eroded glitch cells along the seam
    if (particles.statCount > 0 && assembleFade > 0.01) {
      const { statX, statY, statW, statH, statBuckets } = particles
      const { numBuckets, activeColors, activeStart, activeEnd, sortedOrder } = statBuckets
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 0.72 * assembleFade
      for (let b = 0; b < numBuckets; b++) {
        ctx.fillStyle = activeColors[b]
        const endIdx = activeEnd[b]
        for (let k = activeStart[b]; k < endIdx; k++) {
          const si = sortedOrder[k]
          ctx.fillRect(
            statX[si] - statW[si] * 0.5,
            statY[si] - statH[si] * 0.5,
            statW[si],
            statH[si]
          )
        }
      }
    }

    // Layer 4C: Blowing glitch square pixels moving left-to-right & fading away at end
    if (particles.count > 0 && assembleFade > 0.01) {
      const burstMul = burstState.active ? 1.6 : 1.0
      const {
        hx,
        hy,
        dd,
        dirX,
        dirY,
        speed,
        phase,
        delay,
        idleSize,
        wobbleAmp,
        flyBuckets,
      } = particles
      const { numBuckets, activeColors, activeStart, activeEnd, sortedOrder } = flyBuckets
      const aBoost = A * 1.45
      ctx.globalCompositeOperation = 'source-over'

      const bandAlphas = [0.85 * assembleFade, 0.5 * assembleFade, 0.18 * assembleFade]
      for (let band = 0; band < 3; band++) {
        ctx.globalAlpha = bandAlphas[band]
        const uMin = band === 0 ? 0.02 : band === 1 ? 0.38 : 0.68
        const uMax = band === 0 ? 0.38 : band === 1 ? 0.68 : 0.96

        for (let b = 0; b < numBuckets; b++) {
          ctx.fillStyle = activeColors[b]
          const endIdx = activeEnd[b]
          for (let k = activeStart[b]; k < endIdx; k++) {
            const i = sortedOrder[k]
            const uRaw = tSec * speed[i] + phase[i]
            const u = uRaw - Math.floor(uRaw)
            if (u < uMin || u >= uMax) continue

            const mult = dd[i] * Math.pow(u, 1.35) * burstMul
            const wp = tSec * 2.1 + phase[i] * TWO_PI
            const idleOx = dirX[i] * mult + Math.sin(wp) * wobbleAmp[i]
            const idleOy = dirY[i] * mult + Math.cos(wp * 0.85) * wobbleAmp[i]

            const p = clamp(aBoost - delay[i], 0, 1)
            const e = 1 - (1 - p) * (1 - p) * (1 - p)
            const oneMinusE = 1 - e

            const px = hx[i] + idleOx * oneMinusE
            const py = hy[i] + idleOy * oneMinusE
            if (px >= textSafeRight) continue
            const ps = idleSize[i] * (1 - 0.55 * u) * oneMinusE + (particles.cellSize + 0.6) * e

            ctx.fillRect(px - ps * 0.5, py - ps * 0.5, ps, ps)
          }
        }
      }
    }

    // Layer 5: Dense small micro code snippets blowing left-to-right & fading away at end
    if (enableSparks && particles.snippetAtlas && particles.snipTotal > 0 && particles.count > 0) {
      const {
        hx,
        hy,
        dirY,
        delay,
        snippetAtlas,
        snipTotal,
        snipSourceIdx,
        snipType,
        snipColorRow,
        snipScale,
        snipSpeed,
        snipPhase,
        snipDrift,
      } = particles
      const { snippetCanvas, snipCellWCss, snipCellHCss, snipCellWPx, snipCellHPx } = snippetAtlas
      const aBoost = A * 1.45
      const snipBaseFade = 1 - A
      ctx.globalCompositeOperation = 'lighter'

      for (let s = 0; s < snipTotal; s++) {
        const i = snipSourceIdx[s]
        const uRaw = tSec * snipSpeed[s] + snipPhase[s]
        const u = uRaw - Math.floor(uRaw)
        const spawnFade = smoothstep(0, 0.1, u)
        const endFade = 1 - smoothstep(0.42, 1, u)
        const alpha = 0.86 * spawnFade * endFade * snipBaseFade
        if (alpha <= 0.02) continue

        const dist = snipDrift[s] * Math.pow(u, 1.35) * (burstState.active ? 1.45 : 1)
        const wp = tSec * 1.8 + snipPhase[s] * TWO_PI
        const idleOx = dist * (0.9 + 0.2 * Math.sin(wp * 0.5))
        const idleOy = dirY[i] * dist * 0.4 + Math.sin(wp) * 3.5

        const p = clamp(aBoost - delay[i], 0, 1)
        const e = 1 - (1 - p) * (1 - p) * (1 - p)
        const oneMinusE = 1 - e

        const px = hx[i] + idleOx * oneMinusE
        const py = hy[i] + idleOy * oneMinusE

        const sc = snipScale[s] * (1 - 0.18 * u)
        const dw = Math.round(snipCellWCss * sc)
        const dh = Math.round(snipCellHCss * sc)
        if (px + dw >= textSafeRight) continue
        const spatialFade = 1 - smoothstep(textSafeRight - 96, textSafeRight, px + dw)
        const finalAlpha = alpha * spatialFade
        if (finalAlpha <= 0.02) continue

        const sx = snipType[s] * snipCellWPx
        const sy = snipColorRow[s] * snipCellHPx

        ctx.globalAlpha = finalAlpha
        ctx.drawImage(
          snippetCanvas,
          sx,
          sy,
          snipCellWPx,
          snipCellHPx,
          Math.round(px),
          Math.round(py - dh * 0.5),
          dw,
          dh
        )
      }
    }
  }

  // Layer 6: Full clear cutout fades cleanly on top as A reaches 1
  const clearAlpha = smoothstep(0.48, 1, A)
  if (clearAlpha > 0.002) {
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = clearAlpha
    ctx.drawImage(clearCanvas, L, T, IW, IH)
  }

  ctx.restore()
}
