const svgToDataUri = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const avatarPlaceholder = svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e2e8f0"/>
        <stop offset="1" stop-color="#f1f5f9"/>
      </linearGradient>
    </defs>
    <rect width="800" height="800" fill="url(#g)"/>
    <circle cx="400" cy="320" r="150" fill="#cbd5e1"/>
    <path d="M125 720c55-170 205-250 275-250s220 80 275 250" fill="#cbd5e1"/>
  </svg>
`);

export const starPlaceholder = svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#f39c12" d="M12 .587l3.668 7.568 8.332 1.151-6.066 5.9 1.477 8.269L12 18.896l-7.411 6.629 1.477-8.269-6.066-5.9 8.332-1.151z"/>
  </svg>
`);

export const locationPlaceholder = svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#6b7280" d="M12 2c-3.866 0-7 3.134-7 7 0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/>
  </svg>
`);

export const notFoundPlaceholder = svgToDataUri(`
  <svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160" aria-hidden="true">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e5e7eb"/>
        <stop offset="1" stop-color="#f8fafc"/>
      </linearGradient>
    </defs>
    <circle cx="80" cy="80" r="72" fill="url(#bg)" />
    <path d="M80 40c-21.5 0-39 17.5-39 39s17.5 39 39 39 39-17.5 39-39-17.5-39-39-39Zm0 68c-16 0-29-13-29-29s13-29 29-29 29 13 29 29-13 29-29 29Z" fill="#cbd5e1"/>
    <text x="80" y="96" text-anchor="middle" font-size="56" font-family="system-ui, -apple-system, Segoe UI, Roboto, Arial" fill="#64748b">?</text>
  </svg>
`);

