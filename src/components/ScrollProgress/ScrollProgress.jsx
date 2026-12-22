import { useScrollY } from '../../hooks/useScrollY.js'
import './ScrollProgress.css'

function ScrollProgress() {
  const scrollY = useScrollY()
  const docHeight =
    typeof document !== 'undefined'
      ? document.documentElement.scrollHeight - window.innerHeight
      : 1
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress__bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  )
}

export default ScrollProgress
