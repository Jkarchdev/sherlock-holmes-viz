import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScatterPlot3D from './components/ScatterPlot3D'
import ExplanationPanel from './components/ExplanationPanel'

export default function App() {
  const [selectedStory, setSelectedStory] = useState(null)

  return (
    <div className="w-screen h-screen bg-[#030712] overflow-hidden relative">

      {/* Page title — floats above the canvas */}
      <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none text-center pt-5 px-4">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
          Sherlock Holmes
        </h1>
        <p className="text-gray-500 text-xs md:text-sm mt-1 tracking-widest uppercase">
          Character Analysis · Three Stories
        </p>
      </div>

      {/* Axis legend (bottom-left) */}
      <div className="absolute bottom-5 left-5 z-20 pointer-events-none space-y-1 hidden md:block">
        <p className="text-gray-700 text-xs font-mono">X · Reliability</p>
        <p className="text-gray-700 text-xs font-mono">Y · Ethics</p>
        <p className="text-gray-700 text-xs font-mono">Z · Trustworthiness</p>
      </div>

      {/* Hint — fades out once a story is selected */}
      <AnimatePresence>
        {!selectedStory && (
          <motion.p
            key="hint"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-6 left-0 right-0 z-20 pointer-events-none text-center text-gray-600 text-sm"
          >
            Click a story sphere to see the analysis
          </motion.p>
        )}
      </AnimatePresence>

      {/* Story color legend dots */}
      <div className="absolute top-20 right-4 z-20 pointer-events-none space-y-2 hidden md:flex flex-col items-end">
        {[
          { color: '#F59E0B', label: 'A Scandal in Bohemia' },
          { color: '#22C55E', label: 'The Red-Headed League' },
          { color: '#F87171', label: 'The Speckled Band' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-gray-500 text-xs">{label}</span>
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}80` }}
            />
          </div>
        ))}
      </div>

      {/* Full-screen 3D canvas */}
      <ScatterPlot3D
        selectedStory={selectedStory}
        onSelectStory={setSelectedStory}
      />

      {/* Sliding explanation panel */}
      <ExplanationPanel
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
      />
    </div>
  )
}
