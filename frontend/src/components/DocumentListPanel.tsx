import { type DocumentRead } from '../api/rag'
import type { ListStatus } from './DocumentsSection'

type DocumentListPanelProps = { documents: DocumentRead[]; status: ListStatus }

function DocumentListPanel({ documents, status }: DocumentListPanelProps) {
    return (<div className="document-list-panel">
        {status.phase === 'loading'
            ? (<div>Loading documents...</div>)
            : (<div></div>)
        }
        {status.phase === 'error' && <div className="error">{status.message}</div>}
        {status.phase === 'done' && (<div className="document-list-area">
            {documents.length === 0
                ? (<div>No Documents yet.</div>)
                : (<div><ul>{documents.map((doc, index) => {
                    const descNumber = documents.length - index
                    return (
                        <li key={doc.id} >
                            <span>{descNumber}</span>
                            <span>{doc.id} </span >
                            <span>{doc.source ?? '(No Source)'}</span>
                            <span>{doc.content.length > 10
                                ? `${doc.content.slice(0, 10)}...`
                                : doc.content}</span>
                            <span>{new Date(doc.created_at).toLocaleString()}</span>
                        </li>
                    )
                })}</ul></div>)
            }</div>)
        }
    </div >)
}

export default DocumentListPanel