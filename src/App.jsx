import { useState, useCallback } from 'react'
import StepNav from './components/StepNav'
import Step0Consent from './components/Step0Consent'
import Step1Identity from './components/Step1Identity'
import Step2Housing from './components/Step2Housing'
import Step3Consumption from './components/Step3Consumption'
import Step4Security from './components/Step4Security'
import Step5Result from './components/Step5Result'
import Footer from './components/Footer'
import styles from './App.module.css'

const STEPS = ['Consentimiento', 'Identidad', 'Vivienda', 'Consumo', 'Seguridad', 'Resultado']

const INITIAL = {
  consent: false,
  edad: null,
  ocupacion: null,
  tipo_vivienda: null,
  tenencia: null,
  pisos: null,
  material: null,
  zona: null,
  movilidad: null,
  streaming: null,
  gym: null,
  seguro_privado: null,
  internet_alta: null,
  ac: null,
}

export default function App() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState(INITIAL)

  const update = useCallback((key, value) => {
    setData(prev => ({ ...prev, [key]: value }))
  }, [])

  const next = useCallback(() => setStep(s => Math.min(s + 1, STEPS.length - 1)), [])
  const back = useCallback(() => setStep(s => Math.max(s - 1, 0)), [])
  const reset = useCallback(() => { setData(INITIAL); setStep(0) }, [])

  const props = { data, update, next, back, reset }

  return (
    <div className={styles.layout}>
      <main className={styles.main}>
        <div className={styles.wrapper}>
          <StepNav steps={STEPS} current={step} />
          <div className={styles.content}>
            {step === 0 && <Step0Consent {...props} />}
            {step === 1 && <Step1Identity {...props} />}
            {step === 2 && <Step2Housing {...props} />}
            {step === 3 && <Step3Consumption {...props} />}
            {step === 4 && <Step4Security {...props} />}
            {step === 5 && <Step5Result {...props} />}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
