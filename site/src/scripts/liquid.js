// The flask is a solid of revolution. Slice the interior into thin disks
// and find the horizontal plane that leaves the same volume below it.
const slices = []
let total = 0
for (let y = -63.5; y < 57; y++) {
  const radius = Math.max(16, Math.min(56, 16 + (y+20)*.565))
  slices.push({y, radius})
  total += radius*radius
}

// Area fraction of a disk beyond a chord at normalized offset x.
function segment(x) {
  if (x <= -1) return 1
  if (x >= 1) return 0
  return (Math.acos(x) - x*Math.sqrt(1-x*x))/Math.PI
}

export function liquidLevel(vertical) {
  const transverse = Math.sqrt(Math.max(0, 1-vertical*vertical))
  let low = -84, high = 84
  for (let i = 0; i < 12; i++) {
    const plane = (low+high)/2
    let volume = 0
    for (const {y,radius} of slices) {
      const offset = (plane-y*vertical)/Math.max(.001, radius*transverse)
      volume += radius*radius*segment(offset)
    }
    if (volume > total*.42) low = plane
    else high = plane
  }
  return (low+high)/2
}
