/* eslint-disable react/prop-types */
import React from 'react'
import './AnalyzingOverlay.css'
import svgImg from '../assets/image.svg'

export default function AnalyzingOverlay({ visible = false, message = 'Analizando conversación — espera, no tarda mucho…', large = false }) {
  if (!visible) return null
  return (
    <div className="analyzing-overlay pulsing" role="status" aria-live="polite">
      <div className={`analyzing-content pulsing ${large ? 'large' : ''}`}>
        <div className="analyzing-svg-wrap">
          <img
            src={svgImg}
            alt="analizando"
            className={`analyzing-svg ${large ? 'hero-robot-large' : 'hero-robot'}`}
          />
        </div>

        <div className="analyzing-text">{message}</div>
      </div>
    </div>
  )
}
