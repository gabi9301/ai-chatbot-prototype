import { useState, useEffect } from 'react'
import { listDocuments, type DocumentRead } from '../api/rag'
import DocumentListPanel from './DocumentListPanel'
import IngestPanel from './IngestPanel'

export type ListStatus =
    { phase: 'idle' }
    | { phase: 'loading' }
    | { phase: 'error'; message: string }
    | { phase: 'done' }
function DocumentsSection() {


    const [documents, setDocuments] = useState<DocumentRead[]>([])
    const [status, setStatus] = useState<ListStatus>({ phase: 'idle' })

    const loadList = async () => {
        setStatus({ phase: 'loading' })
        try {
            const docList: DocumentRead[] = await listDocuments()
            setDocuments(docList)
            setStatus({ phase: 'done' })
        } catch (err) {
            setStatus({ phase: 'error', message: `An error occured while fetching documents. ${err}` })
        }
    }

    useEffect(() => {
        loadList()
    }, [])

    return (<div className="rag-workspace">
        <IngestPanel onIngested={loadList} />
        <DocumentListPanel documents={documents} status={status} />
    </div>)
}

export default DocumentsSection