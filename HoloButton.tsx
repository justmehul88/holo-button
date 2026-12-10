import * as React from "react"
import { addPropertyControls, ControlType, FrameProps } from "framer"
import { motion } from "framer-motion"

type StylePreset = "aurora" | "chrome" | "neon" | "glass" | "glow"
type Tone = "primary" | "secondary"

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */

interface HoloButtonProps extends Partial<FrameProps> {
    label: string
    preset: StylePreset
    tone: Tone
    ghost: boolean
    font: any
    fontColor: string
    uppercase: boolean
    paddingX: number
    paddingY: number
    fontSize: number
    // NEW: customization controls
    useCustomBackground: boolean
    customBackground: string
    useCustomShadow: boolean
    shadowColor: string
    shadowBlur: number
    shadowOffsetY: number
    shadowSpread: number
}

export default function HoloButton(props: HoloButtonProps) {
    const {
        label,
        preset,
        tone,
        ghost,
        font,
        fontColor,
        uppercase,
        paddingX,
        paddingY,
        fontSize,
        useCustomBackground,
        customBackground,
        useCustomShadow,
        shadowColor,
        shadowBlur,
        shadowOffsetY,
        shadowSpread,
        ...rest
    } = props

    const ref = React.useRef<HTMLDivElement | null>(null)
    const [mx, setMx] = React.useState(0)
    const [my, setMy] = React.useState(0)
    const [pressed, setPressed] = React.useState(false)

    const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
        const rect = ref.current?.getBoundingClientRect()
        if (!rect) return
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        setMx(x)
        setMy(y)
    }

    const handleLeave = () => {
        setMx(0)
        setMy(0)
        setPressed(false)
    }

    const isPrimary = tone === "primary"
    const textColor = fontColor || "#ffffff"
    const finalLabel = uppercase ? label.toUpperCase() : label

    const vars: any = {
        "--mx": mx,
        "--my": my,
    }

    // base values (per preset)
    let bgColor = "#050509"
    let innerFill: string | React.CSSProperties = "rgba(255,255,255,0.10)"
    let borderColor = "rgba(255,255,255,0.35)"
    let shadow = "0 20px 50px rgba(0,0,0,0.85)"

    let baseLayer: React.CSSProperties = {}
    let overlayLayer: React.CSSProperties = {}
    let glareLayer: React.CSSProperties = {}
    let specLayer: React.CSSProperties = {}
    let noiseLayer: React.CSSProperties = {}
    let outerGlow: React.CSSProperties | null = null

    /* ================= AURORA ================= */
    if (preset === "aurora") {
        bgColor = "#040715"
        innerFill = ghost ? "transparent" : "rgba(6,15,35,0.98)"
        borderColor = "rgba(148,163,253,0.95)"
        shadow = ghost ? "none" : "0 28px 70px rgba(6,12,30,0.95)"

        baseLayer = {
            backgroundImage:
                "linear-gradient(110deg," +
                "rgba(6,12,30,1) 0%," +
                "rgba(52,211,153,0.55) 8%," +
                "rgba(56,189,248,0.85) 18%," +
                "rgba(129,140,248,0.95) 32%," +
                "rgba(244,114,182,0.9) 46%," +
                "rgba(250,204,21,0.9) 60%," +
                "rgba(56,189,248,0.9) 76%," +
                "rgba(52,211,153,0.6) 88%," +
                "rgba(6,12,30,1) 100%)",
            backgroundSize: "260% 260%",
            backgroundPosition: `calc(50% + var(--mx) * 25%) calc(50% + var(--my) * 15%)`,
            filter: "saturate(1.9) brightness(1.08)",
        }

        overlayLayer = {
            backgroundImage:
                "repeating-linear-gradient(105deg," +
                "rgba(255,255,255,0) 0px," +
                "rgba(255,255,255,0) 14px," +
                "rgba(59,130,246,0.85) 20px," +
                "rgba(244,114,182,0.85) 26px," +
                "rgba(250,204,21,0.9) 32px," +
                "rgba(52,211,153,0.85) 38px," +
                "rgba(255,255,255,0) 46px)",
            backgroundSize: "260% 260%",
            backgroundPosition: `calc(50% - var(--mx) * 26%) calc(40% - var(--my) * 22%)`,
            mixBlendMode: "screen",
        }

        glareLayer = {
            backgroundImage:
                "linear-gradient(to bottom, rgba(248,250,252,0.9), rgba(248,250,252,0.25) 40%, transparent 70%)",
        }

        outerGlow = ghost
            ? null
            : {
                  position: "absolute",
                  inset: "-32%",
                  background:
                      "radial-gradient(circle at 50% 0%, rgba(129,140,248,0.9), transparent 60%)",
                  filter: "blur(26px)",
              }
    } else if (preset === "chrome") {

    /* ================= CHROME ================= */
        bgColor = "#bcbcbc"
        borderColor = "#d6d6d6"
        innerFill = "transparent"

        const chromeConic =
            "conic-gradient(from 90deg," +
            "#e5e5e5,#bfbfbf,#c8c8c8,#b8b8b8,#d6d6d6,#ececec,#dedede,#bcbcbc," +
            "#e2e2e2,#c7c7c7,#bfbfbf,#b8b8b8,#d4d4d4,#efefef,#e3e3e3)"

        baseLayer = {
            backgroundImage: chromeConic,
            backgroundSize: "280% 280%",
            backgroundPosition: `calc(50% + var(--mx) * 30%) calc(50% + var(--my) * 10%)`,
            filter: "contrast(1.18) brightness(1.1)",
        }

        // slightly deeper default shadow
        shadow = "0 30px 70px rgba(0,0,0,0.85)"
    } else if (preset === "neon") {

    /* ================= NEON ================= */
        bgColor = "#020617"
        innerFill = ghost
            ? "transparent"
            : "radial-gradient(circle at 50% 50%, rgba(15,23,42,0.9), rgba(15,23,42,1))"

        borderColor = isPrimary
            ? "rgba(56,189,248,0.95)"
            : "rgba(167,139,250,0.95)"

        shadow = ghost
            ? "none"
            : isPrimary
              ? "0 0 40px rgba(56,189,248,0.95)"
              : "0 0 38px rgba(167,139,250,0.9)"

        baseLayer = {
            backgroundImage:
                "radial-gradient(circle at calc(50% + var(--mx) * 70%) calc(30% + var(--my) * 20%), rgba(56,189,248,0.95), transparent 60%)," +
                "radial-gradient(circle at 10% 120%, rgba(236,72,153,0.9), transparent 65%)," +
                "radial-gradient(circle at 90% 120%, rgba(52,211,153,0.9), transparent 65%)," +
                "radial-gradient(circle at 100% 0%, rgba(167,139,250,0.9), transparent 60%)," +
                "radial-gradient(circle at 40% -10%, rgba(250,204,21,0.85), transparent 60%)",
            backgroundBlendMode: "screen",
        }
    } else if (preset === "glass") {

    /* ================= GLASS ================= */
        bgColor = "transparent"

        innerFill = {
            background:
                "linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.03))",
            backdropFilter: "blur(18px) saturate(160%)",
            WebkitBackdropFilter: "blur(18px) saturate(160%)",
            boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.14)",
        }

        borderColor = isPrimary
            ? "rgba(255,255,255,0.65)"
            : "rgba(148,163,253,0.9)"

        // requested: no shadow for primary glass
        shadow = isPrimary ? "none" : "0 18px 40px rgba(15,23,42,0.7)"

        glareLayer = {
            backgroundImage:
                "linear-gradient(180deg, rgba(255,255,255,0.7), transparent 55%)",
            opacity: isPrimary ? 0.9 : 0.6,
        }

        if (!isPrimary) {
            baseLayer = {
                backgroundImage:
                    "linear-gradient(135deg, rgba(37,99,235,0.24), rgba(15,23,42,0))",
                mixBlendMode: "screen",
            }
        }
    } else if (preset === "glow") {

    /* ================= GLOW CORE ================= */
        bgColor = "#020617"

        innerFill = ghost
            ? "transparent"
            : "radial-gradient(circle at 50% 45%, rgba(255,255,255,0.15), rgba(15,23,42,1))"

        borderColor = isPrimary
            ? "rgba(248,250,252,0.95)"
            : "rgba(186,230,253,0.9)"

        shadow = ghost
            ? "0 0 0 rgba(0,0,0,0)"
            : "0 0 65px rgba(248,250,252,0.55)"

        baseLayer = {
            backgroundImage:
                "radial-gradient(circle at calc(50% + var(--mx) * 60%) calc(40% + var(--my) * 20%), rgba(255,255,255,1), transparent 55%)," +
                "radial-gradient(circle at 50% 55%, rgba(255,255,255,0.22), transparent 70%)," +
                "radial-gradient(circle at 50% 120%, rgba(56,189,248,0.9), transparent 70%)," +
                "radial-gradient(circle at 0% 0%, rgba(59,130,246,0.75), transparent 65%)," +
                "radial-gradient(circle at 100% 0%, rgba(129,140,248,0.85), transparent 60%)",
            backgroundBlendMode: "screen",
            filter: "brightness(1.18) saturate(1.4)",
        }

        overlayLayer = {
            backgroundImage:
                "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.42), transparent 58%)",
            mixBlendMode: "screen",
            filter: "blur(4px)",
            opacity: 1,
        }

        outerGlow = ghost
            ? null
            : {
                  position: "absolute",
                  inset: "-34%",
                  background:
                      "radial-gradient(circle at 50% 50%, rgba(248,250,252,0.5), transparent 70%)",
                  filter: "blur(35px)",
              }
    }

    // ghost fallback for presets that should fully turn off fill + shadow
    if (
        ghost &&
        preset !== "aurora" &&
        preset !== "neon" &&
        preset !== "glow"
    ) {
        if (preset !== "glass") innerFill = "transparent"
        if (preset !== "glass") shadow = "none"
    }

    // 🔧 custom overrides from controls (what Framer asked for)
    if (useCustomBackground) {
        bgColor = customBackground
    }

    if (useCustomShadow) {
        const blur = Math.max(0, shadowBlur)
        const offsetY = shadowOffsetY
        const spread = shadowSpread
        shadow = `0 ${offsetY}px ${blur}px ${spread}px ${shadowColor}`
    }

    const tiltIntensity = 65
    const tiltX = my * -tiltIntensity
    const tiltY = mx * tiltIntensity
    const tiltZ = mx * 8
    const pressTransform = pressed ? " scale(0.92)" : ""

    return (
        <motion.div
            {...rest}
            ref={ref}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            animate={vars}
            transition={{ type: "tween", duration: 0.08 }}
            style={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <button
                onPointerDown={() => setPressed(true)}
                onPointerUp={() => setPressed(false)}
                onPointerCancel={() => setPressed(false)}
                style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    borderRadius: 999,
                    border: `1px solid ${borderColor}`,
                    outline: "none",
                    cursor: "pointer",
                    backgroundColor: bgColor,
                    overflow: "hidden",
                    boxShadow: shadow,
                    transform:
                        `perspective(1100px)
                         rotateY(${tiltY}deg)
                         rotateX(${tiltX}deg)
                         rotateZ(${tiltZ}deg)` + pressTransform,
                    transition:
                        "transform 0.12s ease-out, box-shadow 0.12s ease-out",
                }}
            >
                {outerGlow && <div style={outerGlow} />}

                <div style={{ position: "absolute", inset: 0, ...baseLayer }} />
                <div
                    style={{ position: "absolute", inset: 0, ...overlayLayer }}
                />
                <div
                    style={{ position: "absolute", inset: 0, ...glareLayer }}
                />
                <div style={{ position: "absolute", inset: 0, ...specLayer }} />
                <div
                    style={{ position: "absolute", inset: 0, ...noiseLayer }}
                />

                <div
                    style={{
                        position: "absolute",
                        inset: 2,
                        borderRadius: 999,
                        ...(typeof innerFill === "string"
                            ? { background: innerFill }
                            : innerFill),
                    }}
                />

                <div
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: `${paddingY}px ${paddingX}px`,
                        ...(font || {}),
                        fontSize,
                        color: textColor,
                        userSelect: "none",
                        whiteSpace: "nowrap",
                    }}
                >
                    {finalLabel}
                </div>
            </button>
        </motion.div>
    )
}

HoloButton.defaultProps = {
    width: 260,
    height: 70,
    label: "Button",
    preset: "chrome",
    tone: "primary",
    ghost: false,
    font: {
        fontFamily:
            "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
        fontWeight: 600,
    },
    fontSize: 18,
    fontColor: "#ffffff",
    uppercase: false,
    paddingX: 28,
    paddingY: 12,
    useCustomBackground: false,
    customBackground: "#050509",
    useCustomShadow: false,
    shadowColor: "rgba(0,0,0,0.55)",
    shadowBlur: 50,
    shadowOffsetY: 20,
    shadowSpread: 0,
}

addPropertyControls(HoloButton, {
    label: { type: ControlType.String, title: "Label" },
    preset: {
        type: ControlType.Enum,
        title: "Style",
        options: ["aurora", "chrome", "neon", "glass", "glow"],
        optionTitles: ["Aurora", "Chrome", "Neon", "Glass", "Glow Core"],
    },
    tone: {
        type: ControlType.Enum,
        title: "Tone",
        options: ["primary", "secondary"],
        optionTitles: ["Primary", "Secondary"],
        displaySegmentedControl: true,
    },
    ghost: {
        type: ControlType.Boolean,
        title: "Ghost",
    },
    font: {
        type: ControlType.Font,
        title: "Font",
    },
    fontSize: {
        type: ControlType.Number,
        title: "Font Size",
        min: 10,
        max: 60,
    },
    fontColor: {
        type: ControlType.Color,
        title: "Font Color",
    },
    uppercase: {
        type: ControlType.Boolean,
        title: "Uppercase",
    },
    paddingX: {
        type: ControlType.Number,
        title: "Padding X",
        min: 4,
        max: 80,
    },
    paddingY: {
        type: ControlType.Number,
        title: "Padding Y",
        min: 4,
        max: 80,
    },

    // NEW: background / shadow controls for review feedback
    useCustomBackground: {
        type: ControlType.Boolean,
        title: "Custom BG",
        defaultValue: false,
    },
    customBackground: {
        type: ControlType.Color,
        title: "BG Color",
        hidden: (p: any) => !p.useCustomBackground,
        defaultValue: "#050509",
    },
    useCustomShadow: {
        type: ControlType.Boolean,
        title: "Custom Shadow",
        defaultValue: false,
    },
    shadowColor: {
        type: ControlType.Color,
        title: "Shadow Color",
        hidden: (p: any) => !p.useCustomShadow,
        defaultValue: "rgba(0,0,0,0.55)",
    },
    shadowBlur: {
        type: ControlType.Number,
        title: "Blur",
        min: 0,
        max: 100,
        hidden: (p: any) => !p.useCustomShadow,
        defaultValue: 50,
    },
    shadowOffsetY: {
        type: ControlType.Number,
        title: "Offset Y",
        min: -60,
        max: 60,
        hidden: (p: any) => !p.useCustomShadow,
        defaultValue: 20,
    },
    shadowSpread: {
        type: ControlType.Number,
        title: "Spread",
        min: -40,
        max: 40,
        hidden: (p: any) => !p.useCustomShadow,
        defaultValue: 0,
    },
})
