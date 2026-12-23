const ARROW =
  "M3 2 L3.3 6.5 L2.7 8.8 L3.4 11.2 L3 14.5 L3.5 16.4 L3 19 L5.6 16.8 L6.5 17.4 L7.5 15.1 L8.7 17.3 L9.5 19.4 L10.5 21.5 L11.8 20.6 L13.2 20.1 L12.3 18 L11.3 15.8 L10.2 13.7 L12.4 13.6 L13.6 14.2 L14.8 13.3 L16.2 13.5 L14.4 11.8 L13.6 11.3 L12.4 11.5 L11.4 9.9 L10.2 8.9 L8.4 7 L7.4 7.1 L6.6 5.4 L5.6 4.3 L4.4 3.4 Z";

  const SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="31" viewBox="-4 -4 28 31">
  <g fill="none" stroke="#35D6B0" stroke-linejoin="round">
    <path d="${ARROW}" stroke-width="5" opacity="0.14"/>
    <path d="${ARROW}" stroke-width="3" opacity="0.3"/>
  </g>
  <path d="${ARROW}" fill="#050505" stroke="#35D6B0" stroke-width="1.2" stroke-linejoin="round"/>
</svg>`;

const CURSOR = `url("data:image/svg+xml,${encodeURIComponent(SVG)}") 7 6`;

const CSS = `
  html, html * {
    cursor: ${CURSOR}, auto !important;
  }

  input, textarea {
    cursor: text !important;
  }
`;

export default function CustomCursor() {
  return <style>{CSS}</style>;
}