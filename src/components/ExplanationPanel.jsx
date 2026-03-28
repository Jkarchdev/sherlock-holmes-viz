import { motion, AnimatePresence } from 'framer-motion'

const PANEL_BG = '#0F0B07'
const BORDER   = '#3A2D1A'
const GOLD     = '#C9A050'

function scoreColor(score) {
  if (score <= 3) return '#DC2626'   // deep red
  if (score <= 6) return '#D97706'   // amber
  return '#16A34A'                    // deep green
}

function ScoreBar({ label, score, explanation }) {
  const color = scoreColor(score)

  return (
    <div className="mb-7">
      {/* Label + score */}
      <div className="flex justify-between items-baseline mb-2">
        <span
          className="text-xs tracking-[0.2em] uppercase"
          style={{ color: '#9A7F50', fontFamily: "'Crimson Text', serif", letterSpacing: '0.18em' }}
        >
          {label}
        </span>
        <span
          className="text-xl font-bold"
          style={{ color, fontFamily: "'Playfair Display', serif" }}
        >
          {score}
          <span className="text-sm font-normal" style={{ color: '#5C4830' }}>/10</span>
        </span>
      </div>

      {/* Bar track */}
      <div
        className="w-full rounded-full h-1.5 mb-3 overflow-hidden"
        style={{ background: '#2A1E0E' }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score * 10}%` }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
          className="h-full rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}70` }}
        />
      </div>

      {/* Explanation */}
      <p
        className="text-sm leading-relaxed"
        style={{ color: '#B09870', fontFamily: "'Crimson Text', serif", fontSize: '0.95rem' }}
      >
        {explanation}
      </p>
    </div>
  )
}

// Thin decorative rule
function Rule() {
  return (
    <div className="flex items-center gap-2 my-4 opacity-40">
      <div className="flex-1 h-px" style={{ background: GOLD }} />
      <svg width="8" height="8" viewBox="0 0 8 8">
        <polygon points="4,0 8,4 4,8 0,4" fill={GOLD} />
      </svg>
      <div className="flex-1 h-px" style={{ background: GOLD }} />
    </div>
  )
}

export default function ExplanationPanel({ story, onClose }) {
  return (
    <AnimatePresence mode="wait">
      {story && (
        <>
          {/* Mobile backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key={story.id}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="panel-scroll fixed top-0 right-0 bottom-0 w-full md:w-[420px] overflow-y-auto z-50 flex flex-col"
            style={{ background: PANEL_BG, borderLeft: `1px solid ${BORDER}` }}
          >
            {/* Sticky header */}
            <div
              className="sticky top-0 z-10 px-6 py-5 flex justify-between items-start"
              style={{
                background: `${PANEL_BG}F0`,
                backdropFilter: 'blur(8px)',
                borderBottom: `1px solid ${BORDER}`,
              }}
            >
              <div className="flex-1 min-w-0 pr-4">
                <p
                  className="text-xs tracking-[0.25em] uppercase mb-1.5"
                  style={{ color: '#7A5F35', fontFamily: "'Crimson Text', serif" }}
                >
                  Case File
                </p>
                <h2
                  className="text-lg font-bold italic leading-snug"
                  style={{ color: '#E8D5A8', fontFamily: "'Playfair Display', serif" }}
                >
                  {story.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-colors"
                style={{ color: '#7A5F35', border: `1px solid ${BORDER}` }}
                onMouseEnter={e => { e.currentTarget.style.color = GOLD; e.currentTarget.style.borderColor = GOLD }}
                onMouseLeave={e => { e.currentTarget.style.color = '#7A5F35'; e.currentTarget.style.borderColor = BORDER }}
                aria-label="Close panel"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
                  <path d="M1.293 1.293a1 1 0 011.414 0L6 4.586l3.293-3.293a1 1 0 111.414 1.414L7.414 6l3.293 3.293a1 1 0 01-1.414 1.414L6 7.414l-3.293 3.293a1 1 0 01-1.414-1.414L4.586 6 1.293 2.707a1 1 0 010-1.414z" />
                </svg>
              </button>
            </div>

            {/* Coordinates strip */}
            <div
              className="px-6 py-3"
              style={{ background: '#120D08', borderBottom: `1px solid ${BORDER}` }}
            >
              <div className="flex gap-5 text-xs">
                {[
                  ['Reliability', story.scores.reliability],
                  ['Ethics', story.scores.ethics],
                  ['Trustworthiness', story.scores.trustworthiness],
                ].map(([label, score]) => (
                  <span key={label} style={{ color: '#6B5030', fontFamily: "'Crimson Text', serif" }}>
                    {label}{' '}
                    <span className="font-bold" style={{ color: scoreColor(score), fontFamily: "'Playfair Display', serif" }}>
                      {score}
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="px-6 py-6 flex-1">
              <Rule />
              <ScoreBar
                label="Reliability"
                score={story.scores.reliability}
                explanation={story.explanations.reliability}
              />
              <ScoreBar
                label="Ethics"
                score={story.scores.ethics}
                explanation={story.explanations.ethics}
              />
              <ScoreBar
                label="Trustworthiness"
                score={story.scores.trustworthiness}
                explanation={story.explanations.trustworthiness}
              />
              <Rule />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
