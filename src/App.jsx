import { useState } from 'react'

const CAREER_REQUIREMENTS = {
  "data scientist": ["python", "ml", "sql", "deep learning", "statistics"],
  "software engineer": ["java", "python", "c++", "git", "data structures", "algorithms"],
  "web developer": ["html", "css", "javascript", "react", "node"],
  "cloud engineer": ["aws", "linux", "networking", "python", "docker", "kubernetes"],
  "data analyst": ["excel", "sql", "tableau", "python", "statistics"]
}

const MARKET_TRENDS = {
  "data scientist": "Demand has surged 35% this year, focusing heavily on AI agents and LLMs. Roles often require strong engineering skills beyond modeling.",
  "software engineer": "High overall demand, but shifting towards Full-Stack capabilities and AI integration. 15% projected growth over the decade.",
  "web developer": "Steady 8% growth rate. The market is saturated at entry-level but highly values specialized React and Node.js developers.",
  "cloud engineer": "Booming market (25% growth) due to multi-cloud adoption trends across enterprise businesses.",
  "data analyst": "Strong 12% baseline growth. Data-driven decision making is becoming standard in non-tech departments like HR and Marketing."
}

function App() {
  const [stage, setStage] = useState('landing') // landing, form, dashboard
  const [formData, setFormData] = useState({
    currentRole: '',
    goal: '',
    skills: '',
    performance: 'meets'
  })
  
  const [results, setResults] = useState(null)

  const handleStart = () => setStage('form')

  const handleAnalyze = (e) => {
    e.preventDefault()
    
    // Process data
    const goalLower = formData.goal.trim().toLowerCase()
    
    const requiredSkills = CAREER_REQUIREMENTS[goalLower] || ["communication", "problem solving", "teamwork", "adaptability"]
    const trendData = MARKET_TRENDS[goalLower] || "This role aligns with broader industry trends towards versatile, cross-functional professionals."
    
    const userSkillsSet = new Set(formData.skills.split(',').map(s => s.trim().toLowerCase()).filter(s => s))
    const missingSkills = requiredSkills.filter(s => !userSkillsSet.has(s))
    
    let formattedMissing = missingSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1))
    formattedMissing = formattedMissing.map(s => s.toLowerCase() === 'ml' ? 'ML' : s)

    let trainingPrograms = []
    if (formData.performance === 'exceeds') {
      trainingPrograms.push("Leadership Accelerator Program", "Advanced Architect Seminar")
    } else if (formData.performance === 'needs_improvement') {
      trainingPrograms.push("Foundational Checkpoint Bootcamp", "1-on-1 Mentorship Track")
    }

    if (formattedMissing.length > 0) {
      trainingPrograms.push(`Coursera: '${formattedMissing[0]} Masterclass'`)
      if (formattedMissing.length > 1) {
        trainingPrograms.push(`Udemy: 'Intro to ${formattedMissing[1]}'`)
      }
    } else {
      trainingPrograms.push("No technical training needed! You're ready.")
    }

    const displayGoal = formData.goal.trim().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || "Desired Role"
    const displayCurrent = formData.currentRole.trim().split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || "Employee"
    
    const careerPath = `${displayCurrent} ➔ ${displayGoal} ➔ Senior ${displayGoal}`

    const internalRoles = [
      `${displayGoal} (Team Alpha) - Req #1042`,
      `Associate ${displayGoal} (Marketing Division) - Req #8812`
    ]

    setResults({
      targetRole: displayGoal,
      trendData,
      missingSkills: formattedMissing,
      careerPath,
      trainingPrograms,
      internalRoles
    })
    
    setStage('dashboard')
  }

  return (
    <>
      <div className="bg-shape bg-shape-1"></div>
      <div className="bg-shape bg-shape-2"></div>
      
      <div className="app-container">
        
        {stage === 'landing' && (
          <div style={{textAlign: 'center', margin: '4rem 0'}}>
            <h1 className="text-gradient" style={{fontSize: '4rem', marginBottom: '1.5rem'}}>Career GPS 🚀</h1>
            <p className="text-secondary" style={{fontSize: '1.3rem', maxWidth: '600px', margin: '0 auto 3rem', lineHeight: '1.6'}}>
              Navigate your professional journey with precision. 
              Discover the exact skills you're missing, unlock hidden growth opportunities, and accelerate your career.
            </p>
            <button onClick={handleStart} className="btn btn-primary" style={{width: 'auto', padding: '1.2rem 3rem'}}>
              Start Assessment
            </button>
          </div>
        )}

        {stage === 'form' && (
          <div className="glass-panel" style={{maxWidth: '600px', margin: '0 auto'}}>
            <h2 className="text-gradient" style={{textAlign: 'center', marginBottom: '2rem'}}>Career Assessment</h2>
            <form onSubmit={handleAnalyze}>
              <div className="form-group">
                <label className="form-label">Current Role</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Junior Developer" 
                  value={formData.currentRole}
                  onChange={e => setFormData({...formData, currentRole: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Target Goal</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. Data Scientist, Cloud Engineer" 
                  value={formData.goal}
                  onChange={e => setFormData({...formData, goal: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Current Skills (comma separated)</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. python, java, teamwork" 
                  value={formData.skills}
                  onChange={e => setFormData({...formData, skills: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label className="form-label">Recent Performance Rating</label>
                <select 
                  className="form-input form-select"
                  value={formData.performance}
                  onChange={e => setFormData({...formData, performance: e.target.value})}
                >
                  <option value="needs_improvement" style={{color: 'black'}}>Needs Improvement</option>
                  <option value="meets" style={{color: 'black'}}>Meets Expectations</option>
                  <option value="exceeds" style={{color: 'black'}}>Exceeds Expectations</option>
                </select>
              </div>
              <div style={{marginTop: '2.5rem'}}>
                <button type="submit" className="btn btn-primary">Generate Career Map</button>
              </div>
            </form>
          </div>
        )}

        {stage === 'dashboard' && results && (
          <div className="glass-panel">
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem', marginBottom: '2rem'}}>
              <h2 style={{margin: 0}} className="text-gradient">Employee Development Report</h2>
              <button 
                onClick={() => setStage('form')} 
                className="btn btn-outline"
                style={{width: 'auto', padding: '0.6rem 1.5rem', fontSize: '0.9rem'}}
              >
                Reset
              </button>
            </div>
            
            <div className="dashboard-grid">
              
              <div className="full-width stat-card" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(108, 92, 231, 0.1)'}}>
                <div>
                  <div className="stat-title">Target Role</div>
                  <div className="stat-value">{results.targetRole}</div>
                </div>
                <div style={{textAlign: 'right', display: 'none'}}>
                  <div className="stat-title">Readiness</div>
                  <div className="stat-value" style={{color: 'var(--success)'}}>65%</div>
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-title" style={{color: '#fdcb6e'}}>📈 Market Trend</div>
                <p className="text-secondary" style={{lineHeight: 1.6, marginTop: '0.8rem'}}>{results.trendData}</p>
              </div>

              <div className="stat-card">
                <div className="stat-title" style={{color: '#ff7675'}}>🛠️ Skill Gaps</div>
                <div style={{marginTop: '1rem'}}>
                  {results.missingSkills.length > 0 ? (
                    results.missingSkills.map((skill, index) => (
                      <span key={index} className="pill pill-accent">{skill}</span>
                    ))
                  ) : (
                    <span className="pill pill-success">No gaps identified!</span>
                  )}
                </div>
              </div>

              <div className="stat-card full-width">
                <div className="stat-title" style={{color: '#00cec9'}}>🗺️ Recommended Career Path</div>
                <div style={{background: 'rgba(0,0,0,0.2)', padding: '1.5rem', borderRadius: '12px', marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', gap: '1rem'}}>
                   {results.careerPath.split(' ➔ ').map((step, idx, arr) => (
                      <span key={idx} style={{display: 'flex', alignItems: 'center', gap: '1rem'}}>
                        <span style={{fontWeight: idx === 1 ? '700' : '400', color: idx === 1 ? 'white' : 'var(--text-secondary)'}}>{step}</span>
                        {idx !== arr.length - 1 && <span style={{color: 'var(--primary)'}}>➔</span>}
                      </span>
                   ))}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-title" style={{color: '#55efc4'}}>📚 Actionable Training</div>
                <div style={{marginTop: '1rem'}}>
                  {results.trainingPrograms.map((prog, idx) => (
                    <div key={idx} className="list-item">
                      <span className="list-icon">🎓</span> 
                      <span className="text-secondary">{prog}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="stat-card">
                <div className="stat-title" style={{color: '#a29bfe'}}>🏢 Growth Opportunities</div>
                <div style={{marginTop: '1rem'}}>
                  {results.internalRoles.map((role, idx) => (
                    <div key={idx} className="list-item">
                      <span className="list-icon">💼</span> 
                      <span className="text-secondary">{role}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </>
  )
}

export default App
