// Official TEDAC logo (trimmed from the client's artwork by scripts/import-assets.mjs).
// `inverted` renders it in solid white for dark backgrounds.
export default function Logo({ inverted = false, className = 'h-11' }) {
  return <img src="/images/brand/logo.png" alt="TEDAC Engineering Limited" className={`w-auto ${className} ${inverted ? 'brightness-0 invert' : ''}`} />;
}
