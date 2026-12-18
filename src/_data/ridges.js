// Draw successive cross-sections from the far ridge to the foreground.
const hill = (x, y) => Math.exp(-x * x - y * y);

module.exports = Array.from({ length: 48 }, (_, row) => {
  const y = row / 47;
  const points = Array.from({ length: 81 }, (_, col) => {
    const x = col / 80;
    const elevation =
      181 * hill((x - .39 + .16 * y) * 6, (y - .32) * 3.8) +
      125 * hill((x - .69 - .1 * y) * 6, (y - .47) * 4) +
      58 * hill((x - .5) * 5, (y - .71) * 6) +
      11 * Math.sin(18 * x + 9 * y) + 5 * Math.cos(34 * x - 15 * y);
    return [14 + col * 6.4, 217 + 164 * y - elevation + 24 * (x - .5)]
      .map(n => n.toFixed(1)).join(',');
  });
  return 'M' + points.join(' ');
});
