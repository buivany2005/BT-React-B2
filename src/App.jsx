import { useState } from 'react'
import glassesData from '../dataGlasses.json'
import backgroundImage from './assets/background.jpg'
import modelImage from './assets/model.jpg'
import g1Image from './assets/g1.jpg'
import g2Image from './assets/g2.jpg'
import g3Image from './assets/g3.jpg'
import g4Image from './assets/g4.jpg'
import g5Image from './assets/g5.jpg'
import g6Image from './assets/g6.jpg'
import g7Image from './assets/g7.jpg'
import g8Image from './assets/g8.jpg'
import g9Image from './assets/g9.jpg'
import v1Image from './assets/v1.png'
import v2Image from './assets/v2.png'
import v3Image from './assets/v3.png'
import v4Image from './assets/v4.png'
import v5Image from './assets/v5.png'
import v6Image from './assets/v6.png'
import v7Image from './assets/v7.png'
import v8Image from './assets/v8.png'
import v9Image from './assets/v9.png'
const thumbnailImages = [g1Image, g2Image, g3Image, g4Image, g5Image, g6Image, g7Image, g8Image, g9Image]
const virtualTryOnImages = [v1Image, v2Image, v3Image, v4Image, v5Image, v6Image, v7Image, v8Image, v9Image]

const glassesList = glassesData.map((glasses, index) => ({
  ...glasses,
  thumbnail: thumbnailImages[index],
  virtualTryOn: virtualTryOnImages[index],
}))

function App() {
  const [selectedGlasses, setSelectedGlasses] = useState(glassesList[0])

  return (
    <main
      className="min-h-screen bg-cover bg-center pb-8"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,.48), rgba(0,0,0,.48)), url(${backgroundImage})`,
      }}
    >
      <header className="grid h-[62px] place-items-center bg-black/70 text-white">
        <h1 className="text-lg font-bold">TRY GLASSES APP ONLINE</h1>
      </header>

      <section className="mx-auto my-7 grid w-[calc(100%-32px)] max-w-[820px] grid-cols-[160px_160px] justify-between sm:grid-cols-[220px_220px]">
        <div className="relative h-[230px] w-[160px] overflow-hidden bg-white sm:h-[300px] sm:w-[220px]">
          <img className="h-full w-full object-cover" src={modelImage} alt="Model wearing no glasses" />
          <img
            className="absolute left-[15%] top-[20%] z-10 h-12 w-[70%] object-contain opacity-60 drop-shadow-sm transition-opacity sm:h-16"
            src={selectedGlasses.virtualTryOn}
            alt={selectedGlasses.name}
          />
          <div className="absolute bottom-0 left-0 right-0 z-20 min-h-[76px] bg-orange-400/85 px-3 py-2 text-white">
            <h2 className="mb-1 text-sm font-bold text-blue-900">{selectedGlasses.name}</h2>
            <p className="text-[11px] leading-[1.35]">{selectedGlasses.desc}</p>
          </div>
        </div>

        <div className="relative h-[230px] w-[160px] overflow-hidden bg-white sm:h-[300px] sm:w-[220px]">
          <img className="h-full w-full object-cover" src={modelImage} alt="Model preview" />
        </div>
      </section>

      <section
        className="mx-auto grid w-[calc(100%-32px)] max-w-[650px] grid-cols-3 gap-3 rounded-sm bg-white/95 p-4 shadow-[0_8px_24px_rgba(0,0,0,.18)] sm:grid-cols-5 sm:gap-4"
        aria-label="Glasses selection"
      >
        {glassesList.map((glasses) => (
          <button
            className={`h-[62px] min-w-0 cursor-pointer border bg-white p-1 transition duration-150 hover:-translate-y-0.5 hover:border-[#6a8fb8] hover:bg-[#edf5ff] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#78aef0] ${
              selectedGlasses.id === glasses.id
                ? '-translate-y-0.5 border-[#6a8fb8] bg-[#edf5ff]'
                : 'border-[#ddd]'
            }`}
            key={glasses.id}
            type="button"
            onClick={() => setSelectedGlasses(glasses)}
            aria-label={`Try ${glasses.name}`}
            aria-pressed={selectedGlasses.id === glasses.id}
          >
            <img className="block h-full w-full object-contain" src={glasses.thumbnail} alt={glasses.name} />
          </button>
        ))}
      </section>
    </main>
  )
}

export default App