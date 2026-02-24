'use client'
import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { useReveal } from '@/hooks/useReveal'

const CELL = 20
const COLS = 20
const ROWS = 20

type Point = { x: number; y: number }
type GameState = 'idle' | 'running' | 'paused' | 'over'

export default function SnakeGame() {
  const { ref, visible } = useReveal()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const snakeRef = useRef<Point[]>([])
  const dirRef = useRef<Point>({ x: 1, y: 0 })
  const nextDirRef = useRef<Point>({ x: 1, y: 0 })
  const foodRef = useRef<Point>({ x: 5, y: 5 })
  const loopRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [gameState, setGameState] = useState<GameState>('idle')

  const drawGrid = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = '#020408'
    ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL)
    ctx.strokeStyle = 'rgba(255,255,255,0.03)'
    ctx.lineWidth = 0.5
    for (let i = 0; i <= COLS; i++) {
      ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, ROWS * CELL); ctx.stroke()
    }
    for (let j = 0; j <= ROWS; j++) {
      ctx.beginPath(); ctx.moveTo(0, j * CELL); ctx.lineTo(COLS * CELL, j * CELL); ctx.stroke()
    }
  }, [])

  const draw = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    drawGrid(ctx)

    const snake = snakeRef.current
    snake.forEach((seg, i) => {
      const t = 1 - i / snake.length
      const x = seg.x * CELL, y = seg.y * CELL
      if (i === 0) {
        ctx.shadowColor = '#06b6d4'
        ctx.shadowBlur = 16
        ctx.fillStyle = '#06b6d4'
      } else {
        ctx.shadowBlur = 0
        ctx.fillStyle = `rgb(${Math.round(6 + t * 30)},${Math.round(100 + t * 82)},${Math.round(180 + t * 32)})`
      }
      ctx.beginPath()
      // @ts-ignore
      ctx.roundRect(x + 1, y + 1, CELL - 2, CELL - 2, i === 0 ? 5 : 3)
      ctx.fill()
      ctx.shadowBlur = 0
    })

    // Food pulse
    const pulse = 0.6 + 0.4 * Math.sin(Date.now() * 0.005)
    const food = foodRef.current
    ctx.shadowColor = '#f59e0b'
    ctx.shadowBlur = 20 * pulse
    ctx.fillStyle = `rgba(245,158,11,${pulse})`
    ctx.beginPath()
    ctx.arc(food.x * CELL + CELL / 2, food.y * CELL + CELL / 2, (CELL / 2 - 3) * pulse, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
  }, [drawGrid])

  const placeFood = useCallback(() => {
    let fx: number, fy: number
    do {
      fx = Math.floor(Math.random() * COLS)
      fy = Math.floor(Math.random() * ROWS)
    } while (snakeRef.current.some(s => s.x === fx && s.y === fy))
    foodRef.current = { x: fx, y: fy }
  }, [])

  const startGame = useCallback(() => {
    snakeRef.current = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }]
    dirRef.current = { x: 1, y: 0 }
    nextDirRef.current = { x: 1, y: 0 }
    setScore(0)
    setGameState('running')
    placeFood()

    if (loopRef.current) clearInterval(loopRef.current)
    loopRef.current = setInterval(() => {
      const dir = nextDirRef.current
      dirRef.current = { ...dir }
      const head = { x: snakeRef.current[0].x + dir.x, y: snakeRef.current[0].y + dir.y }

      if (
        head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS ||
        snakeRef.current.some(s => s.x === head.x && s.y === head.y)
      ) {
        if (loopRef.current) clearInterval(loopRef.current)
        setGameState('over')
        setHighScore(prev => Math.max(prev, snakeRef.current.length - 3))
        return
      }

      snakeRef.current = [head, ...snakeRef.current]
      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        setScore(s => s + 1)
        setHighScore(prev => Math.max(prev, snakeRef.current.length - 3))
        placeFood()
      } else {
        snakeRef.current.pop()
      }
      draw()
    }, 130)
  }, [placeFood, draw])

  const togglePause = useCallback(() => {
    setGameState(prev => {
      if (prev === 'running') {
        if (loopRef.current) clearInterval(loopRef.current)
        return 'paused'
      }
      if (prev === 'paused') {
        startGame()
        return 'running'
      }
      return prev
    })
  }, [startGame])

  // Draw food animation even when paused
  useEffect(() => {
    if (gameState !== 'running') return
    let animId: number
    const animate = () => {
      draw()
      animId = requestAnimationFrame(animate)
    }
    animId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animId)
  }, [gameState, draw])

  // Draw initial grid
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    drawGrid(ctx)
  }, [drawGrid])

  // Keyboard controls
  useEffect(() => {
    const map: Record<string, Point> = {
      ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 },
      ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 },
      w: { x: 0, y: -1 }, s: { x: 0, y: 1 }, a: { x: -1, y: 0 }, d: { x: 1, y: 0 },
      W: { x: 0, y: -1 }, S: { x: 0, y: 1 }, A: { x: -1, y: 0 }, D: { x: 1, y: 0 },
    }

    const handler = (e: KeyboardEvent) => {
      if (map[e.key]) {
        const nd = map[e.key]
        const cur = dirRef.current
        if (nd.x !== -cur.x || nd.y !== -cur.y) nextDirRef.current = nd
        if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) e.preventDefault()
      }
      if (e.key === 'Enter' && gameState !== 'running') startGame()
      if (e.key === ' ') { e.preventDefault(); togglePause() }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [gameState, startGame, togglePause])

  // Cleanup on unmount
  useEffect(() => () => { if (loopRef.current) clearInterval(loopRef.current) }, [])

  const showOverlay = gameState === 'idle' || gameState === 'over'

  return (
    <section id="game" style={{ background: 'var(--deep)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '120px 48px' }}>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label">Take a break</div>
          <h2 style={{
            fontSize: 'clamp(36px, 5vw, 72px)',
            fontWeight: 800, letterSpacing: '-0.02em',
            lineHeight: 1, marginBottom: 60,
          }}>
            Neural<br />Snake
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ display: 'flex', gap: 60, alignItems: 'flex-start' }}
        >
          {/* Info */}
          <div style={{ flex: 1 }}>
            {[
              'Every researcher needs to decompress. This is a small corner of the site where the rules are simple, the feedback is immediate, and the only optimization target is your score.',
              'Unlike my research, there\'s no ambiguity here. The snake must eat. The walls must be avoided. A rare moment of clarity.',
            ].map((text, i) => (
              <p key={i} style={{
                color: 'var(--dim)', fontSize: 14, lineHeight: 1.8, marginBottom: 16,
              }}>{text}</p>
            ))}
            <p style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 11, color: 'var(--muted)', marginTop: 32, lineHeight: 1.8,
            }}>
              Controls: Arrow keys or WASD<br />
              Space to pause · Enter to restart
            </p>
          </div>

          {/* Game */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            {/* HUD */}
            <div style={{
              display: 'flex', justifyContent: 'space-between',
              width: 400,
              fontFamily: "'Space Mono', monospace",
              fontSize: 12, color: 'var(--dim)', letterSpacing: '0.1em',
            }}>
              <span>SCORE: <span style={{ color: 'var(--glow-cyan)' }}>{score}</span></span>
              <span>HIGH: <span style={{ color: 'var(--glow-cyan)' }}>{highScore}</span></span>
            </div>

            {/* Canvas */}
            <div style={{ position: 'relative' }}>
              <canvas
                ref={canvasRef}
                width={COLS * CELL}
                height={ROWS * CELL}
                style={{
                  border: '1px solid rgba(6,182,212,0.3)',
                  boxShadow: '0 0 40px rgba(6,182,212,0.1), inset 0 0 40px rgba(0,0,0,0.5)',
                  display: 'block',
                  imageRendering: 'pixelated',
                }}
              />

              {showOverlay && (
                <div style={{
                  position: 'absolute', inset: 0,
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(2,4,8,0.85)',
                  backdropFilter: 'blur(4px)',
                  gap: 8,
                }}>
                  <h3 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>
                    {gameState === 'idle' ? 'Neural Snake' : 'Game Over'}
                  </h3>
                  <p style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 12, color: 'var(--dim)', letterSpacing: '0.15em', marginBottom: 16,
                  }}>
                    {gameState === 'idle'
                      ? 'Press Start to initialize'
                      : `Score: ${score}  ·  High: ${highScore}`}
                  </p>
                  <button onClick={startGame} style={{
                    padding: '10px 24px',
                    background: 'transparent',
                    border: '1px solid var(--glow-cyan)',
                    color: 'var(--glow-cyan)',
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11, letterSpacing: '0.2em',
                    textTransform: 'uppercase', cursor: 'pointer',
                    transition: 'all 0.3s',
                  }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLButtonElement).style.background = 'rgba(6,182,212,0.1)'
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
                    }}
                  >
                    ▶ {gameState === 'idle' ? 'Start' : 'Restart'}
                  </button>
                </div>
              )}
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', gap: 12 }}>
              <button onClick={startGame} style={{
                padding: '10px 24px', background: 'transparent',
                border: '1px solid var(--glow-cyan)', color: 'var(--glow-cyan)',
                fontFamily: "'Space Mono', monospace", fontSize: 11,
                letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer',
                transition: 'all 0.3s',
              }}>Restart</button>

              <button onClick={togglePause} style={{
                padding: '10px 24px', background: 'transparent',
                border: '1px solid var(--muted)', color: 'var(--muted)',
                fontFamily: "'Space Mono', monospace", fontSize: 11,
                letterSpacing: '0.2em', textTransform: 'uppercase', cursor: 'pointer',
                transition: 'all 0.3s',
              }}>
                {gameState === 'paused' ? 'Resume' : 'Pause'}
              </button>
            </div>

            <p style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 10, color: 'var(--muted)', letterSpacing: '0.1em',
            }}>↑ ↓ ← → or W A S D</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
