type Scenario = {
  id: string
  title: string
  category: string
  difficulty: number
  symptoms: string[]
  measurements: { label: string; value: string }[]
  diagnosisOptions: string[]
  correctDiagnosis: string
  repair: string
}

const scenario: Scenario = {
  id: 'sc-001',
  title: 'Světelný okruh bez návratu N',
  category: 'Domovní elektro',
  difficulty: 1,
  symptoms: [
    'Světlo v místnosti nesvítí.',
    'Jistič není vybavený.',
    'Na přívodu je přítomná fáze.',
    'Zákazník uvádí občasné probliknutí před úplným výpadkem.',
  ],
  measurements: [
    { label: 'L -> PE', value: '230 V' },
    { label: 'L -> N', value: '0 až nestabilní hodnota' },
    { label: 'N kontinuita', value: 'Přerušeno za svorkou' },
  ],
  diagnosisOptions: [
    'Vadná žárovka',
    'Přerušený nulový vodič',
    'Vadný jistič',
    'Bez napětí na přívodu',
  ],
  correctDiagnosis: 'Přerušený nulový vodič',
  repair: 'Najít místo přerušení N vodiče, opravit spoj a zkontrolovat svorky.',
}

export function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Diagnostická mise</p>
          <h1>Elektro-závady</h1>
        </div>
        <span className="badge">MVP Preview</span>
      </header>

      <main className="content">
        <section className="card hero-card">
          <p className="section-label">Zakázka</p>
          <h2>{scenario.title}</h2>
          <div className="meta-row">
            <span>{scenario.category}</span>
            <span>Obtížnost {scenario.difficulty}/3</span>
          </div>
        </section>

        <section className="card">
          <p className="section-label">Symptomy</p>
          <ul>
            {scenario.symptoms.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="card">
          <p className="section-label">Měření</p>
          <div className="measurement-list">
            {scenario.measurements.map((item) => (
              <div className="measurement-item" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="card">
          <p className="section-label">Možná diagnóza</p>
          <div className="option-list">
            {scenario.diagnosisOptions.map((option) => (
              <button className="option-button" key={option} type="button">
                {option}
              </button>
            ))}
          </div>
        </section>

        <section className="card result-card">
          <p className="section-label">Správné řešení</p>
          <h3>{scenario.correctDiagnosis}</h3>
          <p>{scenario.repair}</p>
        </section>
      </main>
    </div>
  )
}
