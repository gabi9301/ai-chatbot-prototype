import AskPanel from './AskPanel'
import DocumentListPanel from './DocumentListPanel'
import IngestPanel from './IngestPanel'

function RagPanel() {
    return (
        <div className="rag-workspace">
            <IngestPanel />
            <AskPanel />
            <DocumentListPanel />
        </div>
    )
}

export default RagPanel