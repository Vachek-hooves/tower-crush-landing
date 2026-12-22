import { useEffect, useRef, useState } from 'react'
import wreckingBall from '../../assets/wrecking-ball.png'
import towerStage1 from '../../assets/tower-stage-1.png'
import towerStage2 from '../../assets/tower-stage-2.png'
import towerStage3 from '../../assets/tower-stage-3.png'
import towerStage4 from '../../assets/tower-stage-4.png'
import towerStage5 from '../../assets/tower-stage-5.png'
import gameBg from '../../assets/hero-bg.jpg'
import Reveal from '../Reveal/Reveal.jsx'
import './GameDemo.css'

const TABS = [
  { icon: '🏰', label: 'Game' },
  { icon: '🏆', label: 'Leaderboard' },
  { icon: '⚙️', label: 'Workshop' },
  { icon: '🎖️', label: 'Achievements' },
  { icon: '👤', label: 'Profile' },
]

const STAGES = [towerStage1, towerStage2, towerStage3, towerStage4, towerStage5]
const MAX_ANGLE = 42
const DROP_DISTANCE = 170
const MAX_MISSES = 3

const DROP_DURATION = 220
const DROP_EASING = 'cubic-bezier(0.55, 0, 0.85, 0.35)'
const RETURN_DURATION = 420
const RETURN_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)'

function GameDemo() {
  const [stageIndex, setStageIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [angle, setAngle] = useState(0)
  const [phase, setPhase] = useState('idle')
  // 'idle' | 'drop-ready' | 'drop' | 'down' | 'return' | 'return-straighten'
  const [won, setWon] = useState(false)
  const [misses, setMisses] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [popup, setPopup] = useState(null)
  const [isShaking, setIsShaking] = useState(false)
  const rafRef = useRef(null)
  const startRef = useRef(0)
  const timersRef = useRef([])
  const [releaseAngle, setReleaseAngle] = useState(0)

  const isHitting = phase !== 'idle'

  useEffect(() => {
    if (won || gameOver || isHitting) return
    startRef.current = performance.now()
    function loop(t) {
      const elapsed = t - startRef.current
      setAngle(MAX_ANGLE * Math.sin(elapsed / 700))
      rafRef.current = requestAnimationFrame(loop)
    }
    rafRef.current = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafRef.current)
  }, [won, gameOver, isHitting])

  useEffect(() => () => timersRef.current.forEach(clearTimeout), [])

  const dist = Math.abs(angle)
  const isCharged = dist <= 4

  function handleRelease() {
    if (phase !== 'idle' || won || gameOver) return
    cancelAnimationFrame(rafRef.current)

    let label
    let points
    let connects = true
    if (dist <= 5) {
      label = 'PERFECT!'
      points = 300
    } else if (dist <= 15) {
      label = 'GOOD'
      points = 150
    } else if (dist <= 30) {
      label = 'HIT'
      points = 50
    } else {
      // Too far off-center — the hammer swings wide and never reaches the tower.
      label = 'MISS'
      points = 0
      connects = false
    }

    setScore((s) => s + points)
    setPopup({ label, points, key: Date.now() })
    setReleaseAngle(angle)
    // Lock the tilt in place first, with no transition, THEN start the fall on
    // the next frame. If the rotate and the translateY changed in the same
    // transition, the browser blends them as one matrix and the hammer visibly
    // curves; committing the tilt a frame early means only translateY animates,
    // so it drops in a straight line along that fixed angle.
    setPhase('drop-ready')
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase('drop')
        // Impact lands right as the fall finishes — the tower crushes to the next
        // stage while the hammer is still down on it, but only if it connected.
        // It then stays down until the player taps Continue, rather than
        // bouncing straight back up on its own.
        timersRef.current.push(
          setTimeout(() => {
            if (connects) {
              setIsShaking(true)
              setStageIndex((i) => {
                const next = i + 1
                if (next >= STAGES.length - 1) {
                  setWon(true)
                  return STAGES.length - 1
                }
                return next
              })
              setTimeout(() => setIsShaking(false), 400)
            } else {
              // Three misses and the tower is still standing — game over.
              setMisses((m) => {
                const next = m + 1
                if (next >= MAX_MISSES) setGameOver(true)
                return next
              })
            }
            setPhase('down')
          }, DROP_DURATION),
        )
      })
    })
  }

  function handleContinue() {
    if (phase !== 'down') return
    // Rises back up along the same fixed angle first (straight line again),
    // then straightens out to vertical once it's back at the top.
    setPhase('return')
    timersRef.current.push(
      setTimeout(() => {
        setPhase('return-straighten')
        timersRef.current.push(
          setTimeout(() => {
            setPhase('idle')
          }, 150),
        )
      }, RETURN_DURATION),
    )
  }

  function handleReset() {
    setStageIndex(0)
    setScore(0)
    setWon(false)
    setMisses(0)
    setGameOver(false)
    setPopup(null)
    setPhase('idle')
    setIsShaking(false)
    setAngle(0)
    setReleaseAngle(0)
  }

  // Dropping and holding bake the release angle into the SAME transform that
  // carries it down (rotate, then translate along that tilted axis) — this is
  // what makes a wide release genuinely swing past the tower instead of just
  // tilting in place above it. The inner tilt is left neutral for these
  // phases so the rotation isn't applied twice. Each phase below only ever
  // changes ONE of {rotate, translateY} from the previous phase's value, so a
  // transition never has to blend rotate and translate together (which is
  // what produces a curved path instead of a straight one).
  let rigTransform
  let rigTransition
  let tiltAngle
  let tiltTransition
  if (phase === 'drop-ready') {
    rigTransform = `translateX(-50%) rotate(${releaseAngle}deg) translateY(0) scaleY(1)`
    rigTransition = 'none'
    tiltAngle = 0
    tiltTransition = 'none'
  } else if (phase === 'drop') {
    rigTransform = `translateX(-50%) rotate(${releaseAngle}deg) translateY(${DROP_DISTANCE}px) scaleY(0.9)`
    rigTransition = `transform ${DROP_DURATION}ms ${DROP_EASING}`
    tiltAngle = 0
    tiltTransition = 'none'
  } else if (phase === 'down') {
    rigTransform = `translateX(-50%) rotate(${releaseAngle}deg) translateY(${DROP_DISTANCE}px) scaleY(0.9)`
    rigTransition = 'none'
    tiltAngle = 0
    tiltTransition = 'none'
  } else if (phase === 'return') {
    rigTransform = `translateX(-50%) rotate(${releaseAngle}deg) translateY(0) scaleY(1)`
    rigTransition = `transform ${RETURN_DURATION}ms ${RETURN_EASING}`
    tiltAngle = 0
    tiltTransition = 'none'
  } else if (phase === 'return-straighten') {
    rigTransform = 'translateX(-50%) rotate(0deg) translateY(0) scaleY(1)'
    rigTransition = 'transform 150ms ease-out'
    tiltAngle = 0
    tiltTransition = 'none'
  } else {
    rigTransform = 'translateX(-50%)'
    rigTransition = 'none'
    tiltAngle = angle
    tiltTransition = 'none'
  }

  return (
    <section className="game-demo" id="demo">
      <div className="container">
        <Reveal className="game-demo__intro">
          <p className="eyebrow">Play the demo</p>
          <h2 className="section-title">
            Swing it. <span className="accent">Smash it.</span>
          </h2>
          <p className="section-desc">
            Release right as the hammer swings through center to drop it straight onto the
            tower.
          </p>
        </Reveal>

        <div className="game-demo__phone">
          <div className="game-demo__notch" />
          <div className="game-demo__screen">
            <div
              className="game-demo__bg"
              style={{ backgroundImage: `url(${gameBg})` }}
            />
            <div className="game-demo__statusbar">
              <span>9:41</span>
              <span className="game-demo__statusbar-icons">
                <span>📶</span>
                <span>📡</span>
                <span>🔋</span>
              </span>
            </div>

            <div className="game-demo__hud">
              <span className="game-demo__coin">🪙 {score}</span>
              <span className="game-demo__lives" aria-label={`${MAX_MISSES - misses} attempts left`}>
                {Array.from({ length: MAX_MISSES }, (_, i) => (
                  <span key={i}>{i < MAX_MISSES - misses ? '❤️' : '🖤'}</span>
                ))}
              </span>
              <span className="game-demo__stage-label">
                Stage {Math.min(stageIndex + 1, 5)} / 5
              </span>
            </div>

            <div className={`game-demo__scene ${isShaking ? 'is-hitting' : ''}`}>
              <div
                className={`game-demo__rig ${isHitting ? 'is-hitting' : ''}`}
                style={
                  won
                    ? undefined
                    : { transform: rigTransform, transition: rigTransition }
                }
              >
                <div
                  className={`game-demo__rig-tilt ${
                    isCharged && !isHitting && !won ? 'is-charged' : ''
                  }`}
                  style={
                    won
                      ? undefined
                      : { transform: `rotate(${tiltAngle}deg)`, transition: tiltTransition }
                  }
                >
                  <img src={wreckingBall} alt="" />
                </div>
              </div>
              <img
                className="game-demo__tower"
                src={STAGES[stageIndex]}
                alt="Tower under attack"
              />
              {popup && (
                <span
                  key={popup.key}
                  className={`game-demo__popup ${
                    popup.label === 'MISS' ? 'is-miss' : ''
                  }`}
                >
                  {popup.label}
                  {popup.points > 0 ? ` +${popup.points}` : ''}
                </span>
              )}
            </div>

            {won ? (
              <div className="game-demo__win">
                <h3>Tower crushed!</h3>
                <p>Final score: {score}</p>
                <div className="game-demo__win-actions">
                  <button type="button" className="btn btn-outline" onClick={handleReset}>
                    Play again
                  </button>
                  <a href="#contact" className="btn btn-primary">
                    Become a partner
                  </a>
                </div>
              </div>
            ) : gameOver ? (
              <div className="game-demo__win game-demo__win--over">
                <h3>Out of attempts!</h3>
                <p>Three misses and the tower is still standing. Score: {score}</p>
                <div className="game-demo__win-actions">
                  <button type="button" className="btn btn-outline" onClick={handleReset}>
                    Try again
                  </button>
                  <a href="#contact" className="btn btn-primary">
                    Become a partner
                  </a>
                </div>
              </div>
            ) : (
              <div className="game-demo__controls">
                <p className="game-demo__hint">
                  {phase === 'down'
                    ? popup?.label === 'MISS'
                      ? 'Missed the tower! Tap Continue to try again.'
                      : 'Nice hit! Tap Continue for the next swing.'
                    : 'Release as the hammer crosses center!'}
                </p>
                {phase === 'down' ? (
                  <button
                    type="button"
                    className="btn btn-primary game-demo__release"
                    onClick={handleContinue}
                  >
                    Continue
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary game-demo__release"
                    onClick={handleRelease}
                    disabled={phase !== 'idle'}
                  >
                    Release!
                  </button>
                )}
              </div>
            )}

            <div className="game-demo__tabbar">
              {TABS.map((tab, i) => (
                <span
                  key={tab.label}
                  className={`game-demo__tab ${i === 0 ? 'is-active' : ''}`}
                >
                  <span className="game-demo__tab-icon">{tab.icon}</span>
                  {tab.label}
                </span>
              ))}
            </div>
          </div>
          <div className="game-demo__home-indicator" />
        </div>
      </div>
    </section>
  )
}

export default GameDemo
