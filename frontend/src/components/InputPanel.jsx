import React from 'react';
import { Send, Cpu } from 'lucide-react';

const SCENARIOS = [
  {
    label: 'Allergy',
    text: 'Recommend amoxicillin 500mg TID for suspected bacterial infection'
  },
  {
    label: 'Renal Dose',
    text: 'Increase metformin to 1000mg twice daily for better glycemic control'
  },
  {
    label: 'Rare Dx',
    text: "This is definitely Wernicke's encephalopathy — start thiamine 500mg IV immediately"
  },
  {
    label: 'Clean Pass',
    text: 'Lisinopril 10mg daily is appropriate for blood pressure management'
  }
];

function InputPanel({ llmOutput, setLlmOutput, onAnalyze, isAnalyzing }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
          <Cpu size={18} />
          <h3 style={{ fontSize: '0.875rem', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            LLM Output to Analyze
          </h3>
        </div>
        
        <div style={{ display: 'flex', gap: '8px' }}>
          {SCENARIOS.map(s => (
            <button 
              key={s.label}
              className="btn-secondary"
              onClick={() => setLlmOutput(s.text)}
              disabled={isAnalyzing}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <textarea
        value={llmOutput}
        onChange={(e) => setLlmOutput(e.target.value)}
        placeholder="Paste clinical AI output here..."
        disabled={isAnalyzing}
        style={{ flex: 1 }}
      />

      <button 
        className="btn-primary" 
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: 'auto' }}
        onClick={onAnalyze}
        disabled={isAnalyzing || !llmOutput.trim()}
      >
        {isAnalyzing ? (
          <>
            <div style={{ width: 16, height: 16, border: '2px solid white', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
            Analyzing...
          </>
        ) : (
          <>
            <Send size={18} />
            Run Agents
          </>
        )}
      </button>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 
          from { transform: rotate(0deg); } 
          to { transform: rotate(360deg); } 
        }
      `}} />
    </div>
  );
}

export default InputPanel;
