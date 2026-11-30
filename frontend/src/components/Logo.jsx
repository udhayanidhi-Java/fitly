export default function Logo({ variant = 'white' }) {
  return (
    <img
      className="f-logo-img"
      src={`/fitly-mark-${variant}.png`}
      alt="Fitly"
      height="30"
    />
  )
}