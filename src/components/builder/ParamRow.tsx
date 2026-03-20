'use client'

import { useBuilderStore } from '@/store/builderStore'

interface SliderRowProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit: string
  onChange: (val: number) => void
}

function SliderRow({ label, value, min, max, step = 1, unit, onChange }: SliderRowProps) {
  const percent = ((value - min) / (max - min)) * 100

  return (
    <div className="flex items-center gap-4">
      <span className="w-20 shrink-0 text-sm font-medium text-gray-600">{label}</span>
      <div className="relative flex-1">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-green-500"
          style={{
            background: `linear-gradient(to right, #22c55e ${percent}%, #e5e7eb ${percent}%)`,
          }}
        />
      </div>
      <span className="w-16 shrink-0 text-right text-sm font-mono font-semibold text-gray-800">
        {value}{unit}
      </span>
    </div>
  )
}

export default function ParamRow() {
  const rotationDeg = useBuilderStore((s) => s.rotationDeg)
  const tiltDeg = useBuilderStore((s) => s.tiltDeg)
  const zoomValue = useBuilderStore((s) => s.zoomValue)
  const setRotation = useBuilderStore((s) => s.setRotation)
  const setTilt = useBuilderStore((s) => s.setTilt)
  const setZoom = useBuilderStore((s) => s.setZoom)

  return (
    <div className="space-y-3 rounded-xl border border-green-200 bg-green-50/30 p-4">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-green-600">
        Angles 2.0 Parameters
      </h3>
      <SliderRow
        label="Rotation"
        value={rotationDeg}
        min={0}
        max={360}
        unit="°"
        onChange={setRotation}
      />
      <SliderRow
        label="Tilt"
        value={tiltDeg}
        min={-90}
        max={90}
        unit="°"
        onChange={setTilt}
      />
      <SliderRow
        label="Zoom"
        value={zoomValue}
        min={-10}
        max={10}
        unit=""
        onChange={setZoom}
      />
    </div>
  )
}
