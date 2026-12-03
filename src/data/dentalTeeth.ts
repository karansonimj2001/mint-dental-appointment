import type { DentalQuadrant, ToothCategory, ToothData } from '../types/consultation'

const CENTER_X = 270

interface HalfArchBlueprint {
  position: number
  name: string
  shortName: string
  category: ToothCategory
  dx: number
  y: number
  angle: number
  scaleX: number
  scaleY: number
  labelOffsetX: number
  labelOffsetY: number
}

const UPPER_HALF_ARCH: HalfArchBlueprint[] = [
  {
    position: 1,
    name: 'Central Incisor',
    shortName: 'Central Incisor',
    category: 'central-incisor',
    dx: 15.5,
    y: 66,
    angle: 7,
    scaleX: 1.0,
    scaleY: 1.02,
    labelOffsetX: 3,
    labelOffsetY: -27,
  },
  {
    position: 2,
    name: 'Lateral Incisor',
    shortName: 'Lateral Incisor',
    category: 'lateral-incisor',
    dx: 44.5,
    y: 72,
    angle: 19,
    scaleX: 0.88,
    scaleY: 0.94,
    labelOffsetX: 10,
    labelOffsetY: -25,
  },
  {
    position: 3,
    name: 'Canine',
    shortName: 'Canine',
    category: 'canine',
    dx: 73,
    y: 84,
    angle: 34,
    scaleX: 0.94,
    scaleY: 1.0,
    labelOffsetX: 17,
    labelOffsetY: -22,
  },
  {
    position: 4,
    name: 'First Premolar',
    shortName: '1st Premolar',
    category: 'first-premolar',
    dx: 99,
    y: 103,
    angle: 51,
    scaleX: 0.96,
    scaleY: 0.95,
    labelOffsetX: 23,
    labelOffsetY: -16,
  },
  {
    position: 5,
    name: 'Second Premolar',
    shortName: '2nd Premolar',
    category: 'second-premolar',
    dx: 121,
    y: 127,
    angle: 66,
    scaleX: 0.98,
    scaleY: 0.96,
    labelOffsetX: 27,
    labelOffsetY: -9,
  },
  {
    position: 6,
    name: 'First Molar',
    shortName: '1st Molar',
    category: 'first-molar',
    dx: 141,
    y: 157,
    angle: 78,
    scaleX: 1.12,
    scaleY: 1.1,
    labelOffsetX: 32,
    labelOffsetY: -3,
  },
  {
    position: 7,
    name: 'Second Molar',
    shortName: '2nd Molar',
    category: 'second-molar',
    dx: 154,
    y: 191,
    angle: 85,
    scaleX: 1.08,
    scaleY: 1.04,
    labelOffsetX: 32,
    labelOffsetY: 1,
  },
  {
    position: 8,
    name: 'Third Molar (Wisdom)',
    shortName: 'Wisdom Tooth',
    category: 'third-molar',
    dx: 162,
    y: 223,
    angle: 89,
    scaleX: 0.98,
    scaleY: 0.94,
    labelOffsetX: 30,
    labelOffsetY: 2,
  },
]

const LOWER_HALF_ARCH: HalfArchBlueprint[] = [
  {
    position: 1,
    name: 'Central Incisor',
    shortName: 'Central Incisor',
    category: 'central-incisor',
    dx: 13,
    y: 434,
    angle: 174,
    scaleX: 0.84,
    scaleY: 0.94,
    labelOffsetX: 3,
    labelOffsetY: 26,
  },
  {
    position: 2,
    name: 'Lateral Incisor',
    shortName: 'Lateral Incisor',
    category: 'lateral-incisor',
    dx: 38.5,
    y: 429,
    angle: 163,
    scaleX: 0.84,
    scaleY: 0.94,
    labelOffsetX: 9,
    labelOffsetY: 25,
  },
  {
    position: 3,
    name: 'Canine',
    shortName: 'Canine',
    category: 'canine',
    dx: 65.5,
    y: 417,
    angle: 147,
    scaleX: 0.92,
    scaleY: 0.98,
    labelOffsetX: 17,
    labelOffsetY: 22,
  },
  {
    position: 4,
    name: 'First Premolar',
    shortName: '1st Premolar',
    category: 'first-premolar',
    dx: 91.5,
    y: 399,
    angle: 129,
    scaleX: 0.96,
    scaleY: 0.94,
    labelOffsetX: 23,
    labelOffsetY: 16,
  },
  {
    position: 5,
    name: 'Second Premolar',
    shortName: '2nd Premolar',
    category: 'second-premolar',
    dx: 115,
    y: 374,
    angle: 114,
    scaleX: 0.98,
    scaleY: 0.96,
    labelOffsetX: 27,
    labelOffsetY: 9,
  },
  {
    position: 6,
    name: 'First Molar',
    shortName: '1st Molar',
    category: 'first-molar',
    dx: 136,
    y: 343,
    angle: 102,
    scaleX: 1.14,
    scaleY: 1.08,
    labelOffsetX: 32,
    labelOffsetY: 3,
  },
  {
    position: 7,
    name: 'Second Molar',
    shortName: '2nd Molar',
    category: 'second-molar',
    dx: 150,
    y: 309,
    angle: 95,
    scaleX: 1.08,
    scaleY: 1.04,
    labelOffsetX: 32,
    labelOffsetY: -1,
  },
  {
    position: 8,
    name: 'Third Molar (Wisdom)',
    shortName: 'Wisdom Tooth',
    category: 'third-molar',
    dx: 159,
    y: 277,
    angle: 91,
    scaleX: 0.98,
    scaleY: 0.94,
    labelOffsetX: 30,
    labelOffsetY: -2,
  },
]

function buildQuadrant(
  blueprint: HalfArchBlueprint[],
  quadrantNumber: 1 | 2 | 3 | 4,
  jaw: 'upper' | 'lower',
  side: 'right' | 'left',
  quadrant: DentalQuadrant,
  quadrantLabel: string,
): ToothData[] {
  const mirrorSign = side === 'right' ? -1 : 1
  return blueprint.map((item) => {
    const id = `${quadrantNumber}${item.position}`
    const x = CENTER_X + mirrorSign * item.dx
    const y = item.y
    const rotation =
      jaw === 'upper'
        ? mirrorSign * item.angle
        : side === 'left'
          ? item.angle
          : -item.angle

    return {
      id,
      jaw,
      side,
      quadrant,
      quadrantLabel,
      name: `${quadrantLabel} ${item.name}`,
      shortName: `${jaw === 'upper' ? 'Upper' : 'Lower'} ${side === 'right' ? 'R' : 'L'} ${item.shortName}`,
      category: item.category,
      x,
      y,
      rotation,
      scaleX: item.scaleX,
      scaleY: item.scaleY,
      labelX: x + mirrorSign * item.labelOffsetX,
      labelY: y + item.labelOffsetY,
    }
  })
}

// Standard FDI dental chart order:
// Q1 (18->11 Upper Right), Q2 (21->28 Upper Left),
// Q4 (48->41 Lower Right), Q3 (31->38 Lower Left)
export const UPPER_RIGHT_TEETH = buildQuadrant(
  UPPER_HALF_ARCH,
  1,
  'upper',
  'right',
  'upper-right',
  'Upper Right',
).reverse()

export const UPPER_LEFT_TEETH = buildQuadrant(
  UPPER_HALF_ARCH,
  2,
  'upper',
  'left',
  'upper-left',
  'Upper Left',
)

export const LOWER_RIGHT_TEETH = buildQuadrant(
  LOWER_HALF_ARCH,
  4,
  'lower',
  'right',
  'lower-right',
  'Lower Right',
).reverse()

export const LOWER_LEFT_TEETH = buildQuadrant(
  LOWER_HALF_ARCH,
  3,
  'lower',
  'left',
  'lower-left',
  'Lower Left',
)

export const UPPER_TEETH: ToothData[] = [...UPPER_RIGHT_TEETH, ...UPPER_LEFT_TEETH]
export const LOWER_TEETH: ToothData[] = [...LOWER_RIGHT_TEETH, ...LOWER_LEFT_TEETH]
export const ALL_TEETH: ToothData[] = [...UPPER_TEETH, ...LOWER_TEETH]

export const TEETH_BY_ID: Record<string, ToothData> = Object.fromEntries(
  ALL_TEETH.map((tooth) => [tooth.id, tooth]),
)

/** Sort selected FDI tooth IDs in clean numeric order (11..18, 21..28, 31..38, 41..48). */
export function sortToothIds(ids: string[]): string[] {
  return [...ids].sort((a, b) => Number(a) - Number(b))
}
