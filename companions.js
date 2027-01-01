// Shared vector art. A single saved growth value drives the small badges and the large scene.
window.Buddies = (() => {
  const all = {
    Draco: [
      'Draco',
      'Celestial dragon',
      '#82eaff',
      '#7076cb',
      '#292550',
      '#233159',
    ],
    Luna: ['Luna', 'Spirit fox', '#fffbe0', '#c0e5f8', '#587db9', '#233958'],
    Phoenix: [
      'Ember',
      'Sun phoenix',
      '#ffe49b',
      '#ff8954',
      '#af3246',
      '#552a42',
    ],
    Mochi: ['Mochi', 'Cosmic cat', '#c4b4ff', '#594e93', '#29234e', '#31264e'],
    Cosmo: ['Cosmo', 'Star spirit', '#fffcd1', '#8dfde3', '#2887ac', '#114451'],
    Sakura: [
      'Sakura',
      'Eternal blossom',
      '#ffdbd3',
      '#ef8eab',
      '#9a496f',
      '#4c274d',
    ],
    Willow: [
      'Willow',
      'Original tree',
      '#c4e7a9',
      '#74ac89',
      '#34665e',
      '#183d36',
    ],
    Ember: [
      'Ember',
      'Original tree',
      '#ffde84',
      '#ed9154',
      '#8a4432',
      '#492c28',
    ],
  }
  let serial = 0
  const label = (p) => p.nickname || all[p.species][0]
  const percent = (p) =>
    Math.min(100, Math.floor((p.ms * 100) / (Math.round(p.hours * 60) * 60000)))
  function art(p, scene = false, asleep = false) {
    const id = 'pet' + ++serial,
      g = (k) => 'url(#' + id + k + ')',
      key = p?.species || 'Draco',
      [name, , ice, mid, shade, sky] = all[key]
    const stage = p ? Math.floor(percent(p) / 25) : 3
    const cat = key === 'Mochi',
      fox = key === 'Luna',
      bird = key === 'Phoenix',
      spirit = key === 'Cosmo',
      dragon = key === 'Draco'
    const tree = ['Sakura', 'Willow', 'Ember'].includes(key)
    const path = (d, c, attrs = '') =>
      '<path d="' + d + '" fill="' + c + '" ' + attrs + '/>'
    const dot = (x, y, r, c, opacity = 1) =>
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="' +
      r +
      '" fill="' +
      c +
      '" opacity="' +
      opacity +
      '"/>'
    const sparkle = (x, y, r, c) =>
      path(
        'M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10',
        c,
        'transform="translate(' + x + ' ' + y + ') scale(' + r / 10 + ')"',
      )
    const pair = (a) => a + '<g transform="scale(-1 1)">' + a + '</g>'
    const glow = g('glow'),
      body = g('body'),
      gold = '#ffdc8a',
      line = '#1c1a3b'
    const defs =
      '<defs><radialGradient id="' +
      id +
      'glow"><stop stop-color="' +
      ice +
      '" stop-opacity=".36"/><stop offset="1" stop-color="' +
      mid +
      '" stop-opacity="0"/></radialGradient><linearGradient id="' +
      id +
      'body" x2=".38" y2="1"><stop stop-color="' +
      ice +
      '"/><stop offset=".48" stop-color="' +
      mid +
      '"/><stop offset="1" stop-color="' +
      shade +
      '"/></linearGradient><linearGradient id="' +
      id +
      'sky" x2="0" y2="1"><stop stop-color="#080e21"/><stop offset=".77" stop-color="' +
      sky +
      '"/><stop offset="1" stop-color="' +
      mid +
      '"/></linearGradient></defs>'
    const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('')
    let bg = ''
    if (scene) {
      bg =
        '<rect x="-750" y="-136" width="1500" height="274" fill="' +
        g('sky') +
        '"/>' +
        dot(0, -12, 148, glow) +
        many(170, (i) => {
          const x = ((i * 91.09) % 760) - 380,
            y = ((i * i * 6.63) % 193) - 134
          return i % 11
            ? sparkle(x, y, (i % 5) * 0.25 + 0.35, '#fff9e5')
            : sparkle(x, y, 2.4, ice)
        }) +
        dot(103, -72, 61, glow) +
        dot(103, -72, 16, '#fff6d2') +
        many(3, (i) =>
          path(
            'M-750 98 ' +
              many(
                42,
                (j) =>
                  ' L' +
                  (j * 37 - 750) +
                  ' ' +
                  (48 +
                    i * 16 +
                    Math.sin(j * 1.57 + i * 9) * 17 +
                    Math.cos(j * 3.41) * 10),
              ) +
              ' V140H-750Z',
            ['#494474', '#212a4c', '#0e192f'][i],
            'opacity="' + (0.36 + i * 0.29) + '"',
          ),
        ) +
        '<rect x="-750" y="91" width="1500" height="45" fill="#0a162c"/>' +
        many(30, (i) =>
          path(
            'M' +
              (65 + ((i * 33.1) % 58)) +
              ' ' +
              (93 + ((i * 7.19) % 39)) +
              'h' +
              ((i * 8.3) % 29),
            'none',
            'stroke="' + gold + '" opacity=".35" stroke-width=".5"',
          ),
        ) +
        '<ellipse cy="92" rx="110" ry="15" fill="#101329"/><ellipse cy="92" rx="92" ry="10" fill="none" stroke="' +
        ice +
        '" stroke-width=".48" opacity=".57"/>' +
        many(24, (i) =>
          sparkle(
            (i % 2 ? -1 : 1) * (68 + ((i * 31.7) % 140)),
            89 - ((i * 23.82) % 26),
            (i % 4) * 0.42 + 0.45,
            gold,
          ),
        )
    }
    let pet = ''
    if (tree) {
      pet =
        path(
          'M-14 88Q-2 73 -4 32L-35 4 -30 3 -4 22 -3 -32 5 -29 4 43 32 14 37 15 6 50Q5 80 16 88Z',
          '#a57765',
        ) +
        [
          [-25, -5, 29],
          [24, 3, 29],
          [0, -38, 34],
          [-44, -20, 23],
          [39, -26, 29],
          [0, -5, 37],
          [4, -58, 21],
          [-32, 16, 20],
          [36, 15, 20],
        ]
          .slice(0, stage * 2 + 1)
          .map(
            ([x, y, r], i) =>
              dot(x, y, r, body) +
              many(9, (j) =>
                dot(
                  x + Math.cos(j * 4 + i) * r * 0.68,
                  y + Math.sin(j * 8 + i) * r * 0.6,
                  1 + (j % 4),
                  ice,
                  0.56,
                ),
              ),
          )
          .join('') +
        '<g class="petal">' +
        sparkle(50, 32, 5, ice) +
        '</g>'
    } else if (stage < 2) {
      const cracked = stage === 1
      pet =
        '<g class="breathe">' +
        path('M0 -76 C-46 -76 -101 89 0 89C101 89 46 -76 0 -76Z', body) +
        path('M-42 0Q-28 -61 -2 -64Q-27 -49 -36 0Z', '#fff', 'opacity=".52"') +
        pair(
          path('M0 66Q11 36 51 24L46 43Q20 48 0 77', shade, 'opacity=".75"'),
        ) +
        sparkle(0, 17, 23, gold) +
        sparkle(-28, 32, 6, ice) +
        sparkle(23, -25, 7, ice) +
        (cracked
          ? path(
              'M-46 -11L-34 -15 -12 -7 0 -24 23 -16 36 -28 45 -15 34 -20 23 -5 4 -13 -9 0 -32 -9Z',
              line,
            ) +
            dot(11, -12, 4, gold) +
            dot(-9, -8, 3, gold)
          : '') +
        '</g>'
    } else {
      if (fox || cat || dragon || bird)
        pet +=
          '<g class="tail">' +
          (cat || dragon
            ? path(
                'M-23 82C-88 92 -106 45 -78 20C-49 0 -49 32 -68 38Q-85 65 -29 59Z',
                body,
              )
            : '') +
          (fox || bird
            ? pair(
                many(
                  stage - 1,
                  (j) =>
                    '<g transform="rotate(' +
                    -j * 23 +
                    ' 0 61)">' +
                    path(
                      'M-10 74Q-95 109 -94 2Q-81 17 -56 24Q-22 26 -10 74Z',
                      body,
                    ) +
                    path('M-93 3Q-78 20 -56 24L-73 29 -60 41 -84 34Z', ice) +
                    '</g>',
                ),
              )
            : '') +
          '</g>'
      if (dragon || bird)
        pet += pair(
          '<g class="wing" transform="translate(-28 24) scale(' +
            stage * 0.22 +
            ')">' +
            path(
              'M0 30Q-13 -48 -82 -55Q-61 -8 -74 19Q-50 5 -43 34Q-19 25 0 43Z',
              body,
            ) +
            path(
              'M-2 34Q-34 -26 -71 -44Q-28 -29 -2 34M-63 9L-66 -32 -37 21Z',
              shade,
              'opacity=".64"',
            ) +
            '</g>',
        )
      if (!spirit)
        pet +=
          path('M-44 63Q-38 1 0 3Q37 1 44 63Q47 88 0 87Q-48 88 -44 63', body) +
          path(
            'M-21 39Q-5 51 21 39Q28 83 0 83Q-29 83 -21 39',
            ice,
            'opacity=".84"',
          ) +
          pair('<ellipse cx="-24" cy="80" rx="16" ry="9" fill="' + body + '"/>')
      if (spirit) pet += '<g class="float">'
      pet += '<g class="breathe">'
      if (fox || cat || dragon)
        pet += pair(
          path('M-53 -13 Q-76 -48 -64 -78 Q-36 -75 -12 -41Z', body) +
            path('M-50 -27L-60 -64Q-36 -56 -30 -41Z', cat ? '#ed9fad' : shade),
        )
      if (dragon)
        pet += pair(path('M-35 -37Q-49 -56 -35 -89Q-28 -60 -12 -49Z', gold))
      if (bird)
        pet += path(
          'M-17 -39Q-51 -66 -18 -90Q-24 -68 -6 -64L4 -100Q40 -71 12 -40Z',
          body,
        )
      pet += path(
        spirit
          ? 'M-56 -3Q-52 -60 8 -74Q-1 -58 29 -48Q77 -31 53 13Q39 39 56 55Q28 60 10 46Q-5 68 -36 68Q-21 45 -46 29Q-61 22 -56 -3Z'
          : 'M-56 -5Q-57 -51 0 -53Q57 -51 56 -5Q56 38 0 39Q-56 38 -56 -5',
        body,
      )
      if (fox) pet += pair(path('M0 16Q-8 -11 -66 -8Q-52 38 0 39Z', '#fff5df'))
      pet += pair(
        '<g class="blink">' +
          (asleep
            ? path('M-36 3Q-26 17 -16 3Q-26 10 -36 3', line)
            : '<ellipse cx="-25" cy="2" rx="9" ry="12" fill="' +
              line +
              '"/>' +
              dot(-28, -3, 3.8, 'white') +
              dot(-21, 6, 2, ice)) +
          '</g>' +
          '<ellipse cx="-37" cy="15" rx="7" ry="3.3" fill="#ff9cab" opacity=".61"/>',
      )
      pet += bird
        ? path('M-10 12Q0 4 10 12L0 23Z', gold)
        : path(
            'M-6 13Q0 9 6 13L0 18Z M-10 18Q-4 21 0 16Q4 21 10 18Q4 25 0 20Q-4 25 -10 18',
            line,
          )
      pet +=
        sparkle(0, -26, 11, gold) + pair(sparkle(-12, -26, 3, ice)) + '</g>'
      if (spirit) pet += '</g>'
      if (stage >= 3)
        pet +=
          '<ellipse cy="-84" rx="32" ry="6" fill="none" stroke="' +
          gold +
          '" stroke-width="1.7"/>' +
          pair(sparkle(42, -84, 5, ice))
      if (stage === 4)
        pet +=
          pair(sparkle(77, -55, 9, gold) + sparkle(91, -37, 4, ice)) +
          path('M-16 -81L-21 -104 -8 -96 0 -112 8 -96 21 -104 16 -81Z', gold)
    }
    const scale = (
      scene ? [0.51, 0.65, 0.76, 0.87, 0.96] : [0.87, 0.94, 0.91, 0.94, 0.96]
    )[stage]
    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
      (scene ? '-124 -136 248 272' : '-110 -114 220 220') +
      '" preserveAspectRatio="xMidYMid meet" class="pet-art stage-' +
      stage +
      '" aria-label="' +
      name +
      '" role="img">' +
      defs +
      bg +
      '<g transform="translate(0 ' +
      (scene ? 89 : 0) * (1 - scale) +
      ') scale(' +
      scale +
      ')">' +
      pet +
      '</g></svg>'
    )
  }
  return { art, all, percent, label }
})()
