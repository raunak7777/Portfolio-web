"use client"

import * as React from "react"
import { liquidMetalFragmentShader, ShaderMount } from "@paper-design/shaders"

interface LiquidMetalButtonProps {
  label: string
  onClick?: () => void
  width?: number
  height?: number
}

const EASE = "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), width 0.4s ease, height 0.4s ease"

const CSS = `
.shader-container-exploded canvas{width:100%!important;height:100%!important;display:block!important;position:absolute!important;top:0!important;left:0!important;border-radius:100px!important}
@keyframes ripple-animation{0%{transform:translate(-50%,-50%) scale(0);opacity:.6}100%{transform:translate(-50%,-50%) scale(4);opacity:0}}
`

export function LiquidMetalButton({ label, onClick, width = 142, height = 46 }: LiquidMetalButtonProps) {
  const [isHovered, setIsHovered] = React.useState(false)
  const [isPressed, setIsPressed] = React.useState(false)
  const [ripples, setRipples] = React.useState<Array<{ x: number; y: number; id: number }>>([])
  const shaderRef = React.useRef<HTMLDivElement>(null)
  const shaderMount = React.useRef<ShaderMount | null>(null)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const hovered = React.useRef(false)
  const rippleId = React.useRef(0)

  React.useEffect(() => {
    if (!shaderRef.current) return
    try {
      shaderMount.current = new ShaderMount(
        shaderRef.current,
        liquidMetalFragmentShader,
        {
          u_repetition: 4,
          u_softness: 0.5,
          u_shiftRed: 0.3,
          u_shiftBlue: 0.3,
          u_distortion: 0,
          u_contour: 0,
          u_angle: 45,
          u_scale: 8,
          u_shape: 1,
          u_offsetX: 0.1,
          u_offsetY: -0.1,
        },
        undefined,
        0.6,
      )
    } catch (error) {
      console.error("Failed to load liquid metal shader:", error)
    }
    return () => {
      shaderMount.current?.dispose()
      shaderMount.current = null
    }
  }, [])

  const setHover = (on: boolean) => {
    hovered.current = on
    setIsHovered(on)
    shaderMount.current?.setSpeed(on ? 1 : 0.6)
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    shaderMount.current?.setSpeed(2.4)
    setTimeout(() => shaderMount.current?.setSpeed(hovered.current ? 1 : 0.6), 300)

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect()
      const ripple = { x: e.clientX - rect.left, y: e.clientY - rect.top, id: rippleId.current++ }
      setRipples((prev) => [...prev, ripple])
      setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== ripple.id)), 600)
    }

    onClick?.()
  }

  const press = isPressed ? "translateY(1px) scale(0.98)" : "translateY(0) scale(1)"
  const layer: React.CSSProperties = { position: "absolute", top: 0, left: 0, width, height, transformStyle: "preserve-3d", transition: EASE }

  return (
    <div className="relative inline-block">
      <style>{CSS}</style>
      <div style={{ perspective: "1000px", perspectiveOrigin: "50% 50%" }}>
        <div style={{ position: "relative", width, height, transformStyle: "preserve-3d", transition: EASE }}>
          <div
            style={{
              ...layer,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              transform: "translateZ(20px)",
              zIndex: 30,
              pointerEvents: "none",
            }}
          >
            <span style={{ fontSize: height < 46 ? 13 : 14, color: "#666666", fontWeight: 400, textShadow: "0px 1px 2px rgba(0, 0, 0, 0.5)", whiteSpace: "nowrap" }}>
              {label}
            </span>
          </div>

          <div style={{ ...layer, transform: `translateZ(10px) ${press}`, zIndex: 20 }}>
            <div
              style={{
                width: width - 4,
                height: height - 4,
                margin: 2,
                borderRadius: 100,
                background: "linear-gradient(180deg, #202020 0%, #000000 100%)",
                boxShadow: isPressed ? "inset 0px 2px 4px rgba(0, 0, 0, 0.4), inset 0px 1px 2px rgba(0, 0, 0, 0.3)" : "none",
                transition: `${EASE}, box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)`,
              }}
            />
          </div>

          <div style={{ ...layer, transform: `translateZ(0px) ${press}`, zIndex: 10 }}>
            <div
              style={{
                width,
                height,
                borderRadius: 100,
                boxShadow: isPressed
                  ? "0px 0px 0px 1px rgba(0, 0, 0, 0.5), 0px 1px 2px 0px rgba(0, 0, 0, 0.3)"
                  : isHovered
                    ? "0px 0px 0px 1px rgba(0, 0, 0, 0.4), 0px 12px 6px 0px rgba(0, 0, 0, 0.05), 0px 8px 5px 0px rgba(0, 0, 0, 0.1), 0px 4px 4px 0px rgba(0, 0, 0, 0.15), 0px 1px 2px 0px rgba(0, 0, 0, 0.2)"
                    : "0px 0px 0px 1px rgba(0, 0, 0, 0.3), 0px 36px 14px 0px rgba(0, 0, 0, 0.02), 0px 20px 12px 0px rgba(0, 0, 0, 0.08), 0px 9px 9px 0px rgba(0, 0, 0, 0.12), 0px 2px 5px 0px rgba(0, 0, 0, 0.15)",
                transition: `${EASE}, box-shadow 0.15s cubic-bezier(0.4, 0, 0.2, 1)`,
              }}
            >
              <div
                ref={shaderRef}
                className="shader-container-exploded"
                style={{ borderRadius: 100, overflow: "hidden", position: "relative", width, maxWidth: width, height, transition: "width 0.4s ease, height 0.4s ease" }}
              />
            </div>
          </div>

          <button
            ref={buttonRef}
            type="button"
            onClick={handleClick}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => {
              setHover(false)
              setIsPressed(false)
            }}
            onMouseDown={() => setIsPressed(true)}
            onMouseUp={() => setIsPressed(false)}
            className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            style={{
              ...layer,
              background: "transparent",
              border: "none",
              cursor: "pointer",
              zIndex: 40,
              transform: "translateZ(25px)",
              overflow: "hidden",
            }}
            aria-label={label}
          >
            {ripples.map((ripple) => (
              <span
                key={ripple.id}
                style={{
                  position: "absolute",
                  left: ripple.x,
                  top: ripple.y,
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: "radial-gradient(circle, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 70%)",
                  pointerEvents: "none",
                  animation: "ripple-animation 0.6s ease-out",
                }}
              />
            ))}
          </button>
        </div>
      </div>
    </div>
  )
}
