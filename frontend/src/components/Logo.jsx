export default function Logo({ size = 34, withText = true }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <img
        src="/fitly-mark-white.png"
        alt="Fitly logo"
        width={size}
        height={size}
        style={{ objectFit: 'contain', display: 'block' }}
      />
      {withText && (
        <span
          style={{
            color: '#fff',
            fontWeight: 800,
            fontSize: size * 0.62,
            letterSpacing: '-0.03em',
          }}
        >
          Fitly
        </span>
      )}
    </div>
  )
}