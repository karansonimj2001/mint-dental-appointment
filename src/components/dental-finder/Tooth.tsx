import type { KeyboardEvent } from 'react'
import type { ToothCategory, ToothData } from '../../types/consultation'

interface ToothProps {
  tooth: ToothData
  isSelected: boolean
  isHovered: boolean
  onToggle: (toothId: string) => void
  onHover: (tooth: ToothData | null) => void
}

interface ToothGeometry {
  crown: string
  innerContour: string
  fissure: string
  highlight: string
}

/**
 * Anatomically differentiated occlusal-view tooth silhouettes centered at (0, 0).
 * -Y = labial / buccal (outer lip/cheek face)
 * +Y = palatal / lingual (inner tongue face)
 */
const TOOTH_SHAPES: Record<ToothCategory, ToothGeometry> = {
  'central-incisor': {
    crown:
      'M -12 -7 C -12 -12.5, -5.5 -14.2, 0 -14.2 C 5.5 -14.2, 12 -12.5, 12 -7 C 12.2 -1, 10 8.5, 6.2 12 C 3.5 14, -3.5 14, -6.2 12 C -10 8.5, -12.2 -1, -12 -7 Z',
    innerContour:
      'M -8.5 -5.5 C -8.5 -9.5, -4 -10.6, 0 -10.6 C 4 -10.6, 8.5 -9.5, 8.5 -5.5 C 8.3 1, 6.5 6.8, 3.8 9 C 1.8 10.2, -1.8 10.2, -3.8 9 C -6.5 6.8, -8.3 1, -8.5 -5.5 Z',
    fissure: 'M -6.5 -6.2 Q 0 -7.4 6.5 -6.2 M -4.2 5.2 Q 0 7.5 4.2 5.2',
    highlight: 'M -7.5 -9.5 Q 0 -11.5 7.5 -9.5',
  },
  'lateral-incisor': {
    crown:
      'M -10.5 -6.5 C -10.5 -11.8, -4.8 -13.5, 0 -13.5 C 4.8 -13.5, 10.5 -11.8, 10.5 -6.5 C 10.6 -0.5, 8.6 8, 5.4 11.4 C 3 13.4, -3 13.4, -5.4 11.4 C -8.6 8, -10.6 -0.5, -10.5 -6.5 Z',
    innerContour:
      'M -7.2 -5 C -7.2 -8.8, -3.4 -9.8, 0 -9.8 C 3.4 -9.8, 7.2 -8.8, 7.2 -5 C 7 0.8, 5.5 6.2, 3.2 8.2 C 1.5 9.2, -1.5 9.2, -3.2 8.2 C -5.5 6.2, -7 0.8, -7.2 -5 Z',
    fissure: 'M -5 -5.4 Q 0 -6.4 5 -5.4 M -3.5 4.5 Q 0 6.5 3.5 4.5',
    highlight: 'M -6.2 -8.8 Q 0 -10.6 6.2 -8.8',
  },
  canine: {
    crown:
      'M -11 -4.5 C -11.4 -10.5, -4.5 -15.2, 0 -15.6 C 4.5 -15.2, 11.4 -10.5, 11 -4.5 C 10.8 2.2, 8.4 9.2, 4.8 12.6 C 2.4 14.4, -2.4 14.4, -4.8 12.6 C -8.4 9.2, -10.8 2.2, -11 -4.5 Z',
    innerContour:
      'M -7.5 -3.6 C -7.6 -8, -3 -11.4, 0 -11.8 C 3 -11.4, 7.6 -8, 7.5 -3.6 C 7.2 1.6, 5.4 6.6, 2.8 9 C 1.2 10, -1.2 10, -2.8 9 C -5.4 6.6, -7.2 1.6, -7.5 -3.6 Z',
    fissure: 'M 0 -10.8 L 0 5.5 M -5.5 -2.2 Q 0 -5.5 5.5 -2.2',
    highlight: 'M -5.8 -8.2 Q 0 -12.4 5.8 -8.2',
  },
  'first-premolar': {
    crown:
      'M -12 -3.5 C -12.6 -10.5, -6.5 -14.2, 0 -14.2 C 6.5 -14.2, 12.6 -10.5, 12 -3.5 C 12.4 4.2, 8.8 12.6, 0 13.2 C -8.8 12.6, -12.4 4.2, -12 -3.5 Z',
    innerContour:
      'M -8.4 -2.5 C -8.8 -7.4, -4.4 -10, 0 -10 C 4.4 -10, 8.8 -7.4, 8.4 -2.5 C 8.6 2.8, 6 8.8, 0 9.4 C -6 8.8, -8.6 2.8, -8.4 -2.5 Z',
    fissure: 'M -7 0.5 Q 0 -1 7 0.5 M 0 -6.5 L 0 6.5',
    highlight: 'M -6.8 -9.2 Q 0 -11.4 6.8 -9.2',
  },
  'second-premolar': {
    crown:
      'M -12.4 -3 C -12.8 -10.4, -6.8 -13.8, 0 -13.8 C 6.8 -13.8, 12.8 -10.4, 12.4 -3 C 12.6 4.8, 8.6 13, 0 13.4 C -8.6 13, -12.6 4.8, -12.4 -3 Z',
    innerContour:
      'M -8.8 -2 C -9 -7.2, -4.6 -9.8, 0 -9.8 C 4.6 -9.8, 9 -7.2, 8.8 -2 C 9 3.2, 5.8 9, 0 9.4 C -5.8 9, -9 3.2, -8.8 -2 Z',
    fissure: 'M -7.4 0.2 Q 0 1.8 7.4 0.2 M 0 -6.2 L 0 6.2',
    highlight: 'M -7 -8.8 Q 0 -11 7 -8.8',
  },
  'first-molar': {
    crown:
      'M -14.2 -5.8 C -14.8 -12.4, -8.6 -14.4, -2.5 -13.6 C -0.8 -13.4, 0.8 -13.4, 2.5 -13.6 C 8.6 -14.4, 14.8 -12.4, 14.2 -5.8 C 14.8 -1.2, 14.8 2.4, 14 6.6 C 13.2 12.6, 7.6 14.2, 2.2 13.4 C 0.6 13.2, -0.6 13.2, -2.2 13.4 C -7.6 14.2, -13.2 12.6, -14 6.6 C -14.8 2.4, -14.8 -1.2, -14.2 -5.8 Z',
    innerContour:
      'M -10.4 -4 C -10.6 -8.6, -6 -10.2, 0 -9.6 C 6 -10.2, 10.6 -8.6, 10.4 -4 C 10.8 0.4, 10.4 4.8, 9.8 5.2 C 9.2 9.2, 5.2 10, 0 9.4 C -5.2 10, -9.2 9.2, -9.8 5.2 C -10.4 4.8, -10.8 0.4, -10.4 -4 Z',
    fissure: 'M -9.2 0 Q 0 1.4 9.2 0 M -0.5 -8.5 Q 0.8 0 -0.5 8.5 M -5.5 -5.5 L -1.5 -1.5 M 5.5 5.5 L 1.5 1.5',
    highlight: 'M -9.5 -9.4 Q -4.5 -11.4 -0.5 -9.8 M 2 -9.8 Q 6 -11.4 9.5 -9.4',
  },
  'second-molar': {
    crown:
      'M -13.5 -5.2 C -14 -11.8, -8 -13.8, -2 -13.1 C -0.6 -12.9, 0.6 -12.9, 2 -13.1 C 8 -13.8, 14 -11.8, 13.5 -5.2 C 14 0.2, 13.8 4.8, 13 6.8 C 12 12.2, 6.8 13.6, 1.8 12.8 C 0.5 12.6, -0.5 12.6, -1.8 12.8 C -6.8 13.6, -12 12.2, -13 6.8 C -13.8 4.8, -14 0.2, -13.5 -5.2 Z',
    innerContour:
      'M -9.8 -3.8 C -10 -8.2, -5.5 -9.6, 0 -9.2 C 5.5 -9.6, 10 -8.2, 9.8 -3.8 C 10 0.6, 9.6 4.4, 9 5.2 C 8.4 8.8, 4.8 9.6, 0 9 C -4.8 9.6, -8.4 8.8, -9 5.2 C -9.6 4.4, -10 0.6, -9.8 -3.8 Z',
    fissure: 'M -8.4 0 Q 0 1 8.4 0 M 0 -8 L 0 8',
    highlight: 'M -8.6 -8.8 Q -4 -10.6 -0.4 -9.2 M 2 -9.2 Q 5.5 -10.6 8.6 -8.8',
  },
  'third-molar': {
    crown:
      'M -12.4 -4.5 C -12.8 -10.8, -6.8 -13, 0 -12.8 C 6.8 -13, 12.8 -10.8, 12.4 -4.5 C 12.6 2.8, 9.4 11.4, 0 12.4 C -9.4 11.4, -12.6 2.8, -12.4 -4.5 Z',
    innerContour:
      'M -8.8 -3.2 C -9 -7.4, -4.6 -9, 0 -8.8 C 4.6 -9, 9 -7.4, 8.8 -3.2 C 9 2, 6.5 8, 0 8.8 C -6.5 8, -9 2, -8.8 -3.2 Z',
    fissure: 'M -6.8 -0.4 Q 0 1.4 6.8 -0.4 M 0 -6.4 L 0 6.8',
    highlight: 'M -7.4 -8.2 Q 0 -10.2 7.4 -8.2',
  },
}

export default function Tooth({
  tooth,
  isSelected,
  isHovered,
  onToggle,
  onHover,
}: ToothProps) {
  const shape = TOOTH_SHAPES[tooth.category]

  const handleKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onToggle(tooth.id)
    }
  }

  const fillId = isSelected
    ? 'url(#toothSelectedGrad)'
    : isHovered
      ? 'url(#toothHoverGrad)'
      : 'url(#toothDefaultGrad)'

  const strokeColor = isSelected ? '#1f5a42' : isHovered ? '#397b60' : '#bfd8ca'
  const fissureColor = isSelected
    ? 'rgba(255, 255, 255, 0.36)'
    : isHovered
      ? 'rgba(57, 123, 96, 0.35)'
      : 'rgba(128, 162, 145, 0.42)'
  const innerStroke = isSelected
    ? 'rgba(255, 255, 255, 0.22)'
    : isHovered
      ? 'rgba(78, 148, 123, 0.25)'
      : 'rgba(205, 224, 214, 0.55)'

  const activeScale = isSelected ? 1.07 : isHovered ? 1.055 : 1

  return (
    <g className="tooth-group">
      {/* Interactive tooth crown */}
      <g
        transform={`translate(${tooth.x}, ${tooth.y}) rotate(${tooth.rotation}) scale(${tooth.scaleX}, ${tooth.scaleY})`}
        role="checkbox"
        aria-checked={isSelected}
        aria-label={`Tooth ${tooth.id}, ${tooth.name}${isSelected ? ', selected' : ''}`}
        tabIndex={0}
        onClick={() => onToggle(tooth.id)}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => onHover(tooth)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(tooth)}
        onBlur={() => onHover(null)}
        className="tooth-interactive cursor-pointer outline-none"
      >
        {/* Invisible generous touch target for mobile fingers */}
        <circle r={17} fill="transparent" />

        <g
          className="tooth-scale-wrap"
          style={{
            transform: `scale(${activeScale})`,
            transformOrigin: '0px 0px',
          }}
        >
          {/* Soft mint selection pulse halo */}
          {isSelected && (
            <path
              d={shape.crown}
              fill="none"
              stroke="#63a991"
              strokeWidth={3.6}
              opacity={0.48}
              className="tooth-selected-pulse"
              style={{ transform: 'scale(1.12)', transformOrigin: '0px 0px' }}
            />
          )}

          {/* Subtle hover halo */}
          {isHovered && !isSelected && (
            <path
              d={shape.crown}
              fill="none"
              stroke="#8cc8ad"
              strokeWidth={2.5}
              opacity={0.55}
              style={{ transform: 'scale(1.09)', transformOrigin: '0px 0px' }}
            />
          )}

          {/* Main 3D-shaded anatomical tooth crown */}
          <path
            d={shape.crown}
            fill={fillId}
            stroke={strokeColor}
            strokeWidth={isSelected ? 1.6 : 1.25}
            filter={isSelected ? 'url(#toothSelectedShadow)' : 'url(#toothSoftShadow)'}
            className="transition-[fill,stroke] duration-200"
          />

          {/* Inner cusp rim contour */}
          <path
            d={shape.innerContour}
            fill="none"
            stroke={innerStroke}
            strokeWidth={0.9}
            pointerEvents="none"
          />

          {/* Occlusal groove / anatomical detail */}
          <path
            d={shape.fissure}
            fill="none"
            stroke={fissureColor}
            strokeWidth={0.95}
            strokeLinecap="round"
            pointerEvents="none"
          />

          {/* Glossy enamel specular highlight */}
          <path
            d={shape.highlight}
            fill="none"
            stroke={isSelected ? 'rgba(255, 255, 255, 0.55)' : 'rgba(255, 255, 255, 0.92)'}
            strokeWidth={1.6}
            strokeLinecap="round"
            pointerEvents="none"
          />
        </g>
      </g>

      {/* Outer FDI number badge (clickable too for quick precision on mobile) */}
      <g
        transform={`translate(${tooth.labelX}, ${tooth.labelY})`}
        onClick={() => onToggle(tooth.id)}
        onMouseEnter={() => onHover(tooth)}
        onMouseLeave={() => onHover(null)}
        className="cursor-pointer select-none"
        aria-hidden="true"
      >
        {(isSelected || isHovered) && (
          <circle
            r={10.5}
            fill={isSelected ? '#397b60' : '#e1f2e9'}
            stroke={isSelected ? '#275c46' : '#96c9b0'}
            strokeWidth={1}
          />
        )}
        <text
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="9.5"
          fontWeight={isSelected || isHovered ? 800 : 600}
          fill={isSelected ? '#ffffff' : isHovered ? '#1e4a3a' : '#739085'}
          style={{ fontFamily: '"DM Sans", sans-serif' }}
        >
          {tooth.id}
        </text>
      </g>
    </g>
  )
}
