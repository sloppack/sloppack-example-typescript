const slider = document.querySelector('input')!
const readout = document.querySelector('output')!
function draw() {
  const value = slider.valueAsNumber
  readout.value = String(value)
  const art = document.querySelector('g')!
  art.replaceChildren()
  for (let i = 0; i < 28; i++) {
    const wave = document.createElementNS('http://www.w3.org/2000/svg', 'polyline')
    const points = Array.from({ length: 281 }, (_, j) => {
      const x = j * 2 - 280
      const y = (i - 14) * 9 + value * 0.7 * Math.sin(x / 52 + i / 7) * Math.cos(x / 180)
      return [x, y].join(',')
    })
    wave.setAttribute('points', points.join(' '))
    art.append(wave)
  }
}
slider.oninput = draw
draw()
