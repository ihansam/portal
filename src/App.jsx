import data from './data/services.yaml'

function App() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">팀 서비스 포털</h1>
      <pre className="mt-4 text-sm">{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}

export default App
