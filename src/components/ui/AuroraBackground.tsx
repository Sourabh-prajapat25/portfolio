export default function AuroraBackground() {
  return (
    <div className="aurora-bg">
      <div
        className="aurora-blob"
        style={{
          top: '-10%',
          left: '10%',
          width: '500px',
          height: '500px',
          background: '#7C5CFC',
          animationDelay: '0s',
        }}
      />
      <div
        className="aurora-blob"
        style={{
          top: '20%',
          right: '5%',
          width: '450px',
          height: '450px',
          background: '#00D9FF',
          animationDelay: '3s',
        }}
      />
      <div
        className="aurora-blob"
        style={{
          bottom: '-10%',
          left: '30%',
          width: '400px',
          height: '400px',
          background: '#00FFA3',
          animationDelay: '6s',
        }}
      />
    </div>
  )
}
