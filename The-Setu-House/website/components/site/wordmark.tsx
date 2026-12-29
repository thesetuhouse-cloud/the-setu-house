export function BridgeMark() {
  return <svg className="bridge-mark" viewBox="0 0 120 120" aria-hidden="true" fill="none">
    <path d="M20 20H80V35H35V68H20Z" fill="currentColor"/>
    <path d="M100 100H40V85H85V52H100Z" fill="currentColor"/>
    <rect x="44" y="53" width="32" height="14" fill="#B78F50"/>
  </svg>;
}

export function Wordmark() {
  return <a className="wordmark" href="/" aria-label="The Setu House home">
    <BridgeMark /><span>The Setu House</span>
  </a>;
}
