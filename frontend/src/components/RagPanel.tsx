import { useState } from 'react'
import AskPanel from './AskPanel'
import DocumentsSection from './DocumentsSection'

function RagPanel() {
    type RagSection = 'documents' | 'ask'
    const [section, setSection] = useState<RagSection>('documents')


    return (
        <div className="rag-navigator">
            <div className="rag-tabs">
                <button className={section === 'documents' ? 'is-active' : ''} onClick={() => setSection('documents')}>Documents</button>
                <button className={section === 'ask' ? 'is-active' : ''} onClick={() => setSection('ask')}>Ask</button>
            </div>
            {section === 'documents'
                ? <DocumentsSection />
                : <div className="rag-workspace"><AskPanel /></div>
            }
        </div>
    )
}

export default RagPanel