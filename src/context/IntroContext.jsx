import { createContext, useContext, useState } from 'react'

const IntroContext = createContext({
  introComplete: false,
  setIntroComplete: () => {},
})

export function IntroProvider({ children }) {
  const [introComplete, setIntroComplete] = useState(false)
  return (
    <IntroContext.Provider value={{ introComplete, setIntroComplete }}>
      {children}
    </IntroContext.Provider>
  )
}

export function useIntro() {
  return useContext(IntroContext)
}
