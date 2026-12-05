import { useState } from 'react'
import { FACTS, bytes, compact, money } from '../data/facts'
import SegmentedBar from './SegmentedBar'

// Device-plan economics + what the web is spared. Assumptions are printed
// under the outputs so nobody has to trust a black box.
const NAIVE_FETCHES = 6 // search page + ~5 HTML pages incl. retries, per unassisted lookup
const NAIVE_BYTES = 2_400_000 // ≈ 2.4 MB of HTML per unassisted lookup
const PACKET_BYTES = 3_200 // ≈ 3.2 KB per knowledge packet
const COMPILE_FETCHES = 5 // origin fetches per cold compile
const ON_DEVICE = FACTS.layers[0].share / 100

function Slider(props: { id: string; label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void; display: string; hint: string }) {
  return (
    <div className="field">
      <label htmlFor={props.id}>
        {props.label}
        <output htmlFor={props.id}>{props.display}</output>
      </label>
      <input id={props.id} type="range" min={props.min} max={props.max} step={props.step} value={props.value} onChange={(e) => props.onChange(+e.target.value)} />
      <small>{props.hint}</small>
    </div>
  )
}

export default function RevenueCalculator() {
  const [devicesM, setDevicesM] = useState(310)
  const [perDay, setPerDay] = useState<number>(FACTS.resolutionsPerDeviceDay)
  const [fee, setFee] = useState(0.09)
  const [shared, setShared] = useState(98.5)

  const devices = devicesM * 1e6
  const perDayTotal = devices * perDay
  const perYear = perDayTotal * 365
  const revenue = devices * fee * 12
  const per1k = revenue / (perYear / 1000)
  const { publishers, edgeHosts, lodestar } = FACTS.split

  const naiveFetches = perDayTotal * NAIVE_FETCHES
  const lodestarFetches = perDayTotal * (1 - shared / 100) * COMPILE_FETCHES
  const avoidedPct = (1 - lodestarFetches / naiveFetches) * 100
  const naiveBytes = perDayTotal * NAIVE_BYTES
  const lodestarBytes = perDayTotal * (1 - ON_DEVICE) * PACKET_BYTES

  return (
    <div className="calc">
      <div className="calc__inputs">
        <div className="kicker">Your assumptions</div>
        <Slider id="dev" label="Monthly active devices" value={devicesM} min={10} max={1500} step={10} onChange={setDevicesM} display={`${compact(devices, 0)}`} hint="Lodestar in 2035: 310M across Latin America" />
        <Slider id="rpd" label="Resolutions per device per day" value={perDay} min={5} max={150} step={1} onChange={setPerDay} display={`${perDay}`} hint="Lookups a local assistant makes for things it can’t know (2035 avg: 42)" />
        <Slider id="fee" label="Lodestar Inside fee" value={fee} min={0.03} max={0.3} step={0.01} onChange={setFee} display={`$${fee.toFixed(2)} / device / mo`} hint="Priced by purchasing power: $0.05 (tier C) to $0.18 (tier A)" />
        <Slider id="hit" label="Shared-cache rate" value={shared} min={80} max={99.9} step={0.1} onChange={setShared} display={`${shared.toFixed(1)}%`} hint="Share of resolutions answered without touching a source (2035: 98.5%)" />
      </div>
      <div className="calc__outputs" aria-live="polite">
        <div className="kicker">What it means per year</div>
        <div className="out-grid">
          <div className="out">
            <div className="v">{money(revenue)}</div>
            <div className="l">Device-plan revenue</div>
          </div>
          <div className="out">
            <div className="v">{compact(perYear)}</div>
            <div className="l">Resolutions served</div>
          </div>
          <div className="out">
            <div className="v">${per1k.toFixed(3)}</div>
            <div className="l">Effective price per 1,000 resolutions (2026 search APIs charged dollars)</div>
          </div>
          <div className="out">
            <div className="v">{money((revenue * publishers) / 100)}</div>
            <div className="l">Paid to publishers ({publishers}%)</div>
          </div>
        </div>
        <SegmentedBar
          label="Split of device-plan revenue"
          valueHeader="USD / year"
          parts={[
            { key: 'pub', name: 'Publishers', share: publishers, color: 'var(--c-publisher)', ink: '#fff', value: money((revenue * publishers) / 100) },
            { key: 'edge', name: 'Edge hosts', share: edgeHosts, color: 'var(--c-edge)', ink: '#18150A', value: money((revenue * edgeHosts) / 100) },
            { key: 'lod', name: 'Lodestar', share: lodestar, color: 'var(--c-lodestar)', ink: '#18150A', value: money((revenue * lodestar) / 100) },
          ]}
        />
        <div className="kicker" style={{ marginTop: 26 }}>
          What the web is spared, every day
        </div>
        <div className="out-grid" style={{ marginBottom: 0 }}>
          <div className="out">
            <div className="v">{avoidedPct.toFixed(1)}%</div>
            <div className="l">
              fewer origin requests ({compact(lodestarFetches)} instead of {compact(naiveFetches)})
            </div>
          </div>
          <div className="out">
            <div className="v">{bytes(lodestarBytes)}</div>
            <div className="l">sent to devices instead of {bytes(naiveBytes)} of crawled HTML</div>
          </div>
        </div>
        <p className="calc__assumptions">
          Assumptions: without Lodestar, each lookup costs a search plus ~{NAIVE_FETCHES - 1} page fetches (~
          {bytes(NAIVE_BYTES)} of HTML). With Lodestar, {Math.round(ON_DEVICE * 100)}% of lookups are answered on device, the
          rest receive a ~{bytes(PACKET_BYTES)} packet, and each cold compile makes ~{COMPILE_FETCHES} origin fetches. Split
          shown for the device plan only; Platform API and Private Zones are priced separately.
        </p>
      </div>
    </div>
  )
}
