import { motion, AnimatePresence } from 'framer-motion'

// Returns Tailwind/hex color based on 1–10 score
function scoreColor(score) {
  if (score <= 3) return '#EF4444'   // red
  if (score <= 6) return '#F59E0B'   // amber
  return '#22C55E'                    // green
}

function ScoreBar({ label, score, explanation }) {
  const color = scoreColor(score)

  return (
    <div className="mb-7">
      {/* Label row */}
      <div className="flex justify-between items-baseline mb-2">
        <span className="text-xs font-semibold tracking-widest uppercase text-gray-400">
          {label}
        </span>
        <span className="text-xl font-bold font-mono" style={{ color }}>
          {score}
          <span className="text-sm font-normal text-gray-600">/10</span>
        </span>
      </div>

      {/* Bar track */}
      <div className="w-full bg-gray-800 rounded-full h-1.5 mb-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score * 10}%` }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.15 }}
          className="h-full rounded-full"
          style={{
            backgroundColor: color,
            boxShadow: `0 0 10px ${color}80`,
          }}
        />
      </div>

      {/* Explanation text */}
      <p className="text-gray-400 text-sm leading-relaxed">{explanation}</p>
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
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key={story.id}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="panel-scroll fixed top-0 right-0 bottom-0 w-full md:w-[420px] bg-gray-950/96 backdrop-blur-md border-l border-gray-800 overflow-y-auto z-50 flex flex-col"
          >
            {/* Sticky header */}
            <div className="sticky top-0 bg-gray-950/95 backdrop-blur-md border-b border-gray-800 px-6 py-5 flex justify-between items-start z-10">
              <div className="flex-1 min-w-0 pr-4">
                <p className="text-xs text-gray-600 uppercase tracking-widest mb-1">
                  Story Analysis
                </p>
                <h2 className="text-base font-bold text-white leading-snug">
                  {story.title}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:text-white hover:bg-gray-800 transition-colors"
                aria-label="Close panel"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                  <path d="M3.293 3.293a1 1 0 011.414 0L8 6.586l3.293-3.293a1 1 0 111.414 1.414L9.414 8l3.293 3.293a1 1 0 01-1.414 1.414L8 9.414l-3.293 3.293a1 1 0 01-1.414-1.414L6.586 8 3.293 4.707a1 1 0 010-1.414z" />
                </svg>
              </button>
            </div>

            {/* Coordinates summary strip */}
            <div className="px-6 py-3 bg-gray-900/60 border-b border-gray-800/60">
              <div className="flex gap-5 text-xs">
                <span className="text-gray-600">
                  Reliability{' '}
                  <span
                    className="font-bold font-mono"
                    style={{ color: scoreColor(story.scores.reliability) }}
                  >
                    {story.scores.reliability}
                  </span>
                </span>
                <span className="text-gray-600">
                  Ethics{' '}
                  <span
                    className="font-bold font-mono"
                    style={{ color: scoreColor(story.scores.ethics) }}
                  >
                    {story.scores.ethics}
                  </span>
                </span>
                <span className="text-gray-600">
                  Trustworthiness{' '}
                  <span
                    className="font-bold font-mono"
                    style={{ color: scoreColor(story.scores.trustworthiness) }}
                  >
                    {story.scores.trustworthiness}
                  </span>
                </span>
              </div>
            </div>

            {/* Score bars + explanations */}
            <div className="px-6 py-7 flex-1">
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
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
