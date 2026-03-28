import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScatterPlot3D from './components/ScatterPlot3D'
import ExplanationPanel from './components/ExplanationPanel'

// Decorative SVG divider — thin Victorian rule with diamond centre
function OrnamentalRule() {
  return (
    <svg width="160" height="10" viewBox="0 0 160 10" fill="none" className="mx-auto my-2 opacity-50">
      <line x1="0" y1="5" x2="68" y2="5" stroke="#8C6D3A" strokeWidth="0.75" />
      <polygon points="80,1 83,5 80,9 77,5" fill="#8C6D3A" />
      <line x1="92" y1="5" x2="160" y2="5" stroke="#8C6D3A" strokeWidth="0.75" />
    </svg>
  )
}

// Magnifying glass icon
function MagnifyingGlass() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8C6D3A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block opacity-70 mb-0.5">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <line x1="15.5" y1="15.5" x2="21" y2="21" />
    </svg>
  )
}

export default function App() {
  const [selectedStory, setSelectedStory] = useState(null)

  return (
    <div className="w-screen h-screen overflow-hidden relative" style={{ background: '#0B0906' }}>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 55%, rgba(5,3,1,0.65) 100%)',
        }}
      />

      {/* Page title */}
      <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none text-center pt-5 px-4">
        <p
          className="text-xs tracking-[0.3em] uppercase mb-1"
          style={{ color: '#7A5F35', fontFamily: "'Crimson Text', serif" }}
        >
          <MagnifyingGlass /> &nbsp;Jack Karcher
        </p>
        <h1
          className="text-3xl md:text-4xl font-bold italic"
          style={{ color: '#E8D5A8', fontFamily: "'Playfair Display', serif" }}
        >
          Sherlock Holmes
        </h1>
        <OrnamentalRule />
        <p
          className="text-xs tracking-[0.25em] uppercase"
          style={{ color: '#7A5F35', fontFamily: "'Crimson Text', serif" }}
        >
          Reliability · Ethics · Trustworthiness
        </p>
      </div>

      {/* Axis legend (bottom-left) */}
      <div className="absolute bottom-5 left-5 z-20 pointer-events-none space-y-1 hidden md:block">
        <p className="text-xs font-mono" style={{ color: '#4A3820' }}>X · Reliability</p>
        <p className="text-xs font-mono" style={{ color: '#4A3820' }}>Y · Ethics</p>
        <p className="text-xs font-mono" style={{ color: '#4A3820' }}>Z · Trustworthiness</p>
      </div>

      {/* Hint */}
      <AnimatePresence>
        {!selectedStory && (
          <motion.p
            key="hint"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-6 left-0 right-0 z-20 pointer-events-none text-center text-sm italic"
            style={{ color: '#5C4830', fontFamily: "'Crimson Text', serif" }}
          >
            Click on a story node to see why
          </motion.p>
        )}
      </AnimatePresence>

      {/* Story legend (top-right) */}
      <div className="absolute top-24 right-4 z-20 pointer-events-none space-y-2.5 hidden md:flex flex-col items-end">
        {[
          { color: '#D97706', label: 'A Scandal in Bohemia' },
          { color: '#22C55E', label: 'The Red-Headed League' },
          { color: '#F87171', label: 'The Speckled Band' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-2">
            <span
              className="text-xs italic"
              style={{ color: '#7A5F35', fontFamily: "'Crimson Text', serif" }}
            >
              {label}
            </span>
            <span
              className="w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}80` }}
            />
          </div>
        ))}
      </div>

      {/* 3D Canvas */}
      <ScatterPlot3D selectedStory={selectedStory} onSelectStory={setSelectedStory} />

      {/* Panel */}
      <ExplanationPanel story={selectedStory} onClose={() => setSelectedStory(null)} />
    </div>
  )
}
