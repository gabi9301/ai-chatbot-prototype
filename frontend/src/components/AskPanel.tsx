import { useState } from 'react'
import { askQuestionStream, type Language } from '../api/rag'
import LanguageSwitcher from './LanguageSwitcher'

function AskPanel() {

    type AskStatus = { phase: 'idle' } | { phase: 'loading' } | { phase: 'error'; message: string } | { phase: 'done' }

    const [query, setQuery] = useState('')
    const [answer, setAnswer] = useState('')
    const [language, setLanguage] = useState<Language>('en')
    const [status, setStatus] = useState<AskStatus>({ phase: 'idle' })

    const handleAskStream = async () => {
        if (query.trim() === '') return
        setAnswer('')
        setStatus({ phase: 'loading' })
        try {
            await askQuestionStream({ query: query, language: language }, (text: string) => setAnswer((prev) => prev + text))
            setStatus({ phase: 'done' })
        } catch (err) {
            setStatus({ phase: 'error', message: `An error occured while generating RAG answer. ${err}` })
        }
    }

    return (
        <div className="ask-panel">
            <LanguageSwitcher value={language} onChange={setLanguage} />
            <textarea
                id="queryTextarea"
                onChange={(e) => { setQuery(e.target.value) }}
                value={query}
            />
            {status.phase === 'loading'
                ? (<div className="status">Generating RAG answer....</div>)
                : (<div></div>)
            }
            <button
                onClick={handleAskStream}
                disabled={status.phase === 'loading' || !query}
            >Ask
            </button>
            {status.phase === 'error' && <div className="error">{status.message}</div>}
            <textarea readOnly value={answer} placeholder="No answer yet." />
        </div>
    )
}

export default AskPanel