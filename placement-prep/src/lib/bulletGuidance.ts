const ACTION_VERBS = [
  'built', 'developed', 'designed', 'implemented', 'led', 'improved',
  'created', 'optimized', 'automated', 'managed', 'delivered', 'established',
  'launched', 'reduced', 'increased', 'achieved', 'coordinated', 'executed',
]

function hasActionVerb(text: string): boolean {
  const firstWord = text.trim().split(/\s+/)[0]?.toLowerCase()
  if (!firstWord) return false
  return ACTION_VERBS.some((v) => firstWord === v || firstWord.startsWith(v))
}

function hasNumericIndicator(text: string): boolean {
  return /\d|%|k\b|K\b|x\b|X\b/i.test(text)
}

export function getBulletGuidance(bullet: string): string[] {
  const hints: string[] = []
  const t = bullet.trim()
  if (!t) return hints
  if (!hasActionVerb(t)) hints.push('Start with a strong action verb.')
  if (!hasNumericIndicator(t)) hints.push('Add measurable impact (numbers).')
  return hints
}

export function getBulletsFromText(text: string): string[] {
  return text
    .split(/\n/)
    .map((s) => s.trim())
    .filter(Boolean)
}
