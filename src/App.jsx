import viteLogo from '@assets/vite.svg'
import FeatureCard from '@components/FeatureCard'

function App() {
  return (
    <div>
      <h1>Vite Configuration Environments</h1>
      <img src={viteLogo} alt="Vite Logo" width="100" />

      <FeatureCard
        title="Absolute Imports"
        description="Using @components alias in Vite"
      />
    </div>
  )
}

export default App