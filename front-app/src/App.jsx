import Button from "./components/button"
import Title from "./components/title"

function App() {

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 bg-slate-900 text-white">
      <Title />
      <p className="text-slate-400">depois ele vai aprender Tailwind CSS</p>
      <Button />
    </main>
  )
}

export default App
