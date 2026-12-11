'use client'

/**
 * Animated isometric line-art scenes, one per service.
 * Gold marks power, blue marks data and design.
 * Everything is drawn in code with the kit in ./iso, so it stays sharp at
 * any size and weighs almost nothing.
 */

import { motion } from 'framer-motion'
import { BLUE, GOLD, GOLD_FILL, INK, IsoBox, IsoLabel, IsoPlate, IsoScene, Packet, Wire, iso, isoCircle, path } from './iso'

const frame = 'h-full w-full'

/* ----------------------------------------------------------------------------
 * 01 Electrical wiring: distribution board feeding a house and a factory
 * --------------------------------------------------------------------------*/
export function WiringScene() {
  return (
    <IsoScene viewBox="-230 -150 460 320" className={frame} title="Animated drawing: a distribution board feeding a house and a factory">
      {(id) => (
        <>
          <IsoPlate x={-115} y={-115} w={230} d={230} dashed opacity={0.35} />

          {/* Wires (drawn first so buildings sit on top) */}
          <Wire points={[[15, -4, 0], [58, -4, 0], [58, -48, 0]]} />
          <Wire points={[[-4, 10, 0], [-4, 58, 0], [-34, 58, 0]]} delay={0.4} />
          <Wire points={[[6, 10, 0], [6, 95, 0], [70, 95, 0], [70, 40, 0]]} delay={0.8} width={1} color={BLUE} />

          {/* Factory (left) */}
          <IsoBox id={id} x={-96} y={30} w={62} d={58} h={46} />
          <IsoBox id={id} x={-84} y={40} w={10} d={10} z={46} h={34} />
          <IsoBox id={id} x={-62} y={40} w={10} d={10} z={46} h={22} />
          <IsoLabel at={[-96, 88, 0]} dx={-10} dy={40} anchor="middle">Factory · 400 V</IsoLabel>

          {/* House (back right) */}
          <IsoBox id={id} x={30} y={-98} w={56} d={50} h={34} />
          {/* roof: gable on +x face and the +y slope */}
          <polygon points={[iso(86, -98, 34), iso(86, -48, 34), iso(86, -73, 58)].map((p) => p.join(',')).join(' ')} fill="#fff" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
          <polygon
            points={[iso(30, -48, 34), iso(86, -48, 34), iso(86, -73, 58), iso(30, -73, 58)].map((p) => p.join(',')).join(' ')}
            fill={`url(#${id}-hatch)`}
            stroke={INK}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* lights in the house windows */}
          {[0, 1].map((i) => {
            const [x, y] = iso(86, -88 + i * 24, 16)
            return <circle key={i} cx={x} cy={y} r="3.2" fill={GOLD_FILL} className="anim-blink" style={{ animationDelay: `${i * 0.7}s` }} />
          })}
          <IsoLabel at={[58, -73, 58]} dy={-26} anchor="middle">Home · 230 V</IsoLabel>

          {/* Small outbuilding on the third circuit */}
          <IsoBox id={id} x={58} y={26} w={24} d={20} h={16} />
          <circle cx={iso(82, 36, 8)[0]} cy={iso(82, 36, 8)[1]} r="2.6" fill={GOLD_FILL} className="anim-blink" style={{ animationDelay: '1.2s' }} />

          {/* Distribution board */}
          <IsoBox id={id} x={-15} y={-10} w={30} d={20} h={56} tone="blue" glowTop />
          {[0, 1, 2].map((i) => (
            <polyline
              key={i}
              points={[iso(15, -6 + i * 6, 40), iso(15, -6 + i * 6, 30)].map((p) => p.join(',')).join(' ')}
              stroke={GOLD}
              strokeWidth="2"
            />
          ))}
          <IsoLabel at={[0, 0, 56]} dy={-16} accent="blue" anchor="middle">Main board</IsoLabel>
        </>
      )}
    </IsoScene>
  )
}

/* ----------------------------------------------------------------------------
 * 02 Electrical design: a single-line diagram drawing itself on a sheet
 * --------------------------------------------------------------------------*/
const SLD_FEEDERS = [-60, -20, 20, 60]

export function DesignScene() {
  return (
    <IsoScene viewBox="-230 -170 460 330" className={frame} title="Animated drawing: a single-line diagram being drawn on a design sheet">
      {(id, active) => {
        const Z = 6
        const draw = (i: number) => ({
          initial: { pathLength: 0 },
          animate: active ? { pathLength: [0, 1, 1, 0] } : { pathLength: 1 },
          transition: { duration: 6, times: [0, 0.35, 0.85, 1], delay: i * 0.18, repeat: Infinity, ease: 'easeInOut' as const },
        })
        return (
          <>
            <IsoBox id={id} x={-110} y={-85} w={220} d={170} h={Z} strokeWidth={1} />
            <IsoPlate x={-100} y={-75} z={Z} w={200} d={150} dashed opacity={0.25} />

            <g fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round">
              {/* incoming supply + busbar */}
              <motion.path d={path([[-90, -70, Z], [-90, -40, Z]])} {...draw(0)} />
              <motion.path d={path([[-90, -40, Z], [85, -40, Z]])} {...draw(1)} strokeWidth="2.6" />
              {/* feeders */}
              {SLD_FEEDERS.map((x, i) => (
                <motion.path key={x} d={path([[x, -40, Z], [x, 50, Z]])} {...draw(2 + i)} />
              ))}
            </g>

            {/* breakers on each feeder */}
            {SLD_FEEDERS.map((x) => (
              <IsoPlate key={x} x={x - 6} y={-14} z={Z} w={12} d={14} stroke={BLUE} fill="#e6efff" strokeWidth={1.4} />
            ))}
            {/* loads */}
            {SLD_FEEDERS.map((x, i) => (
              <path key={x} d={isoCircle(x, 58, Z, 8)} fill="#fff" stroke={INK} strokeWidth="1.3" className="anim-blink" style={{ animationDelay: `${i * 0.5}s` }} />
            ))}

            <IsoLabel at={[-90, -75, Z]} dx={-6} dy={-6} anchor="end">Supply</IsoLabel>
            <IsoLabel at={[85, -40, Z]} dx={6} dy={-4}>Busbar</IsoLabel>

            {/* floating spec card */}
            <g className="anim-bob">
              <IsoBox id={id} x={0} y={-150} z={50} w={80} d={46} h={4} tone="gold" glowTop />
              <IsoLabel at={[40, -127, 54]} dy={4} accent size={11} anchor="middle">
                BS 7671
              </IsoLabel>
            </g>
          </>
        )
      }}
    </IsoScene>
  )
}

/* ----------------------------------------------------------------------------
 * 03 AI: three network layers with signals passing upward
 * --------------------------------------------------------------------------*/
const LAYERS = [
  { z: 0, nodes: [-50, 0, 50].flatMap((x) => [-50, 0, 50].map((y) => [x, y] as [number, number])), label: 'Input' },
  { z: 60, nodes: [-30, 30].flatMap((x) => [-30, 30].map((y) => [x, y] as [number, number])), label: 'Hidden' },
  { z: 120, nodes: [[0, 0] as [number, number]], label: 'Output' },
]

export function AIScene() {
  return (
    <IsoScene viewBox="-210 -215 420 350" className={frame} title="Animated drawing: layers of a neural network passing signals">
      {(id) => (
        <>
          {LAYERS.map((layer, li) => (
            <g key={layer.label}>
              <IsoBox id={id} x={-75} y={-75} z={layer.z - 3} w={150} d={150} h={3} strokeWidth={0.9} glowTop={li === 2} tone={li === 2 ? 'blue' : 'ink'} />
              <IsoLabel at={[75, -75, layer.z]} dx={8} dy={2}>
                {layer.label}
              </IsoLabel>
            </g>
          ))}
          {/* connections between layers */}
          {LAYERS.slice(0, -1).map((layer, li) =>
            layer.nodes.flatMap(([x1, y1], a) =>
              LAYERS[li + 1].nodes.map(([x2, y2], b) => {
                const d = path([
                  [x1, y1, layer.z],
                  [x2, y2, LAYERS[li + 1].z],
                ])
                const hot = (a + b + li) % 3 === 0
                return (
                  <path
                    key={`${li}-${a}-${b}`}
                    d={d}
                    fill="none"
                    stroke={hot ? BLUE : INK}
                    strokeOpacity={hot ? 1 : 0.18}
                    strokeWidth={hot ? 1.2 : 0.8}
                    className={hot ? 'anim-flow-slow' : undefined}
                    style={hot ? { animationDelay: `${(a + b) * 0.2}s` } : undefined}
                  />
                )
              })
            )
          )}
          {/* nodes */}
          {LAYERS.flatMap((layer, li) =>
            layer.nodes.map(([x, y], i) => {
              const [cx, cy] = iso(x, y, layer.z)
              return (
                <g key={`${li}-${i}`}>
                  <circle cx={cx} cy={cy} r={li === 2 ? 7 : 4.5} fill="#fff" stroke={INK} strokeWidth="1.2" />
                  <circle
                    cx={cx}
                    cy={cy}
                    r={li === 2 ? 4 : 2.5}
                    fill={li === 2 ? GOLD_FILL : BLUE}
                    className="anim-blink"
                    style={{ animationDelay: `${li * 0.6 + i * 0.15}s` }}
                  />
                </g>
              )
            })
          )}
        </>
      )}
    </IsoScene>
  )
}

/* ----------------------------------------------------------------------------
 * 04 IoT: a hub talking to four devices
 * --------------------------------------------------------------------------*/
const DEVICES: { x: number; y: number; label: string }[] = [
  { x: -95, y: -10, label: 'Sensor' },
  { x: 75, y: -10, label: 'Relay' },
  { x: -10, y: -95, label: 'Camera' },
  { x: -10, y: 75, label: 'App' },
]

export function IoTScene() {
  return (
    <IsoScene viewBox="-210 -160 420 310" className={frame} title="Animated drawing: an IoT hub exchanging data with connected devices">
      {(id) => (
        <>
          <IsoPlate x={-120} y={-120} w={240} d={240} dashed opacity={0.3} />
          {DEVICES.map((dv, i) => {
            const d = path([
              [0, 0, 0],
              [dv.x + 10, dv.y + 10, 0],
            ])
            const back = path([
              [dv.x + 10, dv.y + 10, 0],
              [0, 0, 0],
            ])
            return (
              <g key={dv.label}>
                <path d={d} stroke={INK} strokeOpacity="0.35" strokeDasharray="3 4" fill="none" />
                <Packet d={d} delay={i * 0.6} color={BLUE} />
                <Packet d={back} delay={i * 0.6 + 1.2} size={2.4} />
              </g>
            )
          })}
          {/* signal rings above the hub */}
          {[0, 0.8, 1.6].map((delay) => (
            <path key={delay} d={isoCircle(0, 0, 70, 26)} fill="none" stroke={BLUE} strokeWidth="1.4" className="anim-ring" style={{ animationDelay: `${delay}s` }} />
          ))}
          {/* draw devices back-to-front */}
          {[...DEVICES]
            .sort((a, b) => a.x + a.y - (b.x + b.y))
            .map((dv) => (
              <g key={dv.label}>
                <IsoBox id={id} x={dv.x} y={dv.y} w={20} d={20} h={18} />
                {/* labels sit on the outer side of each device */}
                <IsoLabel
                  at={dv.x - dv.y < 0 ? [dv.x, dv.y + 20, 18] : [dv.x + 20, dv.y, 18]}
                  dx={dv.x - dv.y < 0 ? -6 : 6}
                  dy={-2}
                 
                  anchor={dv.x - dv.y < 0 ? 'end' : 'start'}
                >
                  {dv.label}
                </IsoLabel>
              </g>
            ))}
          <IsoBox id={id} x={-18} y={-18} w={36} d={36} h={44} tone="blue" glowTop />
          <IsoLabel at={[18, 18, 0]} dy={20} accent="blue" anchor="middle">STM32 controller</IsoLabel>
        </>
      )}
    </IsoScene>
  )
}

/* ----------------------------------------------------------------------------
 * 05 Software & web: floating layers (database, API, interface)
 * --------------------------------------------------------------------------*/
export function SoftwareScene() {
  const layers = [
    { z: 0, label: 'Database', delay: 0 },
    { z: 50, label: 'API', delay: 0.5 },
    { z: 100, label: 'Interface', delay: 1 },
  ]
  return (
    <IsoScene viewBox="-210 -200 420 340" className={frame} title="Animated drawing: database, API and interface layers of an application">
      {(id) => (
        <>
          {/* vertical data links */}
          {[-40, 0, 40].map((o, i) => (
            <path key={o} d={path([[o, 60, 4], [o, 60, 104]])} fill="none" stroke={BLUE} strokeWidth="1.2" className="anim-flow-slow" style={{ animationDelay: `${i * 0.3}s` }} />
          ))}
          {layers.map((l, li) => (
            <g key={l.label} className="anim-bob" style={{ animationDelay: `${l.delay}s` }}>
              <IsoBox id={id} x={-80} y={-60} z={l.z} w={160} d={120} h={5} glowTop={li === 2} tone={li === 2 ? 'blue' : 'ink'} strokeWidth={1} />
              <IsoLabel at={[80, -60, l.z + 5]} dx={8} dy={2} accent={li === 2 ? 'blue' : false}>
                {l.label}
              </IsoLabel>
              {/* content drawn on each layer */}
              {li === 0 &&
                [-50, -15, 20].map((x) => <path key={x} d={isoCircle(x, 38, l.z + 5, 11)} fill="none" stroke={INK} strokeOpacity="0.55" />)}
              {li === 1 &&
                [20, 35, 50].map((y) => (
                  <path key={y} d={path([[-65, y, l.z + 5], [65, y, l.z + 5]])} stroke={INK} strokeOpacity="0.4" strokeDasharray="2 4" fill="none" />
                ))}
              {li === 2 &&
                [
                  [-60, -45, 70],
                  [-60, -25, 100],
                  [-60, -5, 50],
                  [-60, 15, 85],
                ].map(([x, y, len], k) => (
                  <motion.path
                    key={k}
                    d={path([[x, y, l.z + 5], [x + len, y, l.z + 5]])}
                    stroke={k === 1 ? BLUE : INK}
                    strokeOpacity={k === 1 ? 1 : 0.55}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: [0, 1, 1] }}
                    transition={{ duration: 3, times: [0, 0.4, 1], delay: k * 0.35, repeat: Infinity, ease: 'easeOut' }}
                  />
                ))}
            </g>
          ))}
        </>
      )}
    </IsoScene>
  )
}

/* ----------------------------------------------------------------------------
 * 06 Mechanical design: an exploded assembly that closes and opens
 * --------------------------------------------------------------------------*/
export function MechanicalScene() {
  const parts = [
    { label: 'Base', box: { x: -70, y: -70, w: 140, d: 140, h: 14 }, lift: 0 },
    { label: 'Body', box: { x: -45, y: -45, w: 90, d: 90, h: 34 }, lift: 60 },
    { label: 'Cap', box: { x: -28, y: -28, w: 56, d: 56, h: 10 }, lift: 130 },
  ]
  return (
    <IsoScene viewBox="-210 -230 420 360" className={frame} title="Animated drawing: an exploded mechanical assembly closing and opening">
      {(id, active) => (
        <>
          {/* exploded-view guide lines */}
          {[
            [-45, 45],
            [45, -45],
            [45, 45],
          ].map(([x, y]) => (
            <path key={`${x}${y}`} d={path([[x, y, 14], [x, y, 200]])} stroke={INK} strokeOpacity="0.25" strokeDasharray="3 4" fill="none" />
          ))}
          {parts.map((p, i) => {
            let z = 0
            for (let k = 0; k < i; k++) z += parts[k].box.h
            return (
              <motion.g
                key={p.label}
                initial={false}
                animate={active ? { y: [-p.lift, 0, 0, -p.lift, -p.lift] } : { y: -p.lift }}
                transition={{ duration: 6, times: [0, 0.3, 0.55, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }}
              >
                <IsoBox id={id} {...p.box} z={z} tone={i === 1 ? 'blue' : 'ink'} glowTop={i >= 1} />
{(() => {
                  // callout: leader line from the part's right edge to a label column
                  const [ax, ay] = iso(p.box.x + p.box.w, p.box.y, z + p.box.h / 2)
                  return (
                    <g>
                      <path d={`M${ax + 3} ${ay} H128`} stroke={i === 1 ? BLUE : INK} strokeOpacity="0.45" strokeDasharray="2 3" fill="none" />
                      <circle cx={ax} cy={ay} r="2" fill={i === 1 ? BLUE : INK} />
                      <text x={134} y={ay + 4} fontFamily="var(--font-display), ui-sans-serif, sans-serif" fontSize="11" fontWeight={500} fill={i === 1 ? BLUE : INK} fillOpacity={i === 1 ? 1 : 0.65}>
                        {p.label}
                      </text>
                    </g>
                  )
                })()}
              </motion.g>
            )
          })}
        </>
      )}
    </IsoScene>
  )
}
