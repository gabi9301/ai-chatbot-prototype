import { useState, useRef, type ChangeEvent } from 'react'
import { ingestDocument } from '../api/rag'

type IngestPanelProps = { onIngested: () => void }
function IngestPanel({ onIngested }: IngestPanelProps) {
    const [content, setContent] = useState('')
    const [source, setSource] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const [ingestDocId, setIngestDocId] = useState<number | null>(null)

    const fileRef = useRef<HTMLInputElement>(null);

    const ALLOWED_EXTENSIONS = ['txt']

    const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.files?.[0]
        setError('No file selected.')
        if (!selected) return

        const extension = selected.name.split('.').pop()?.toLowerCase()
        if (!extension || !ALLOWED_EXTENSIONS.includes(extension)) {
            e.target.value = ''
            setError('File extension not allowed.')
            return
        }

        try {
            const text = await selected.text()
            if (text.trim() === '') return
            setError('')
            setContent(text)
            setSource(selected.name)
        } catch (err) {
            setError("An error occured while extracting texts from file")
        }
    }

    const handleSubmit = async () => {
        if (content.trim() === '') return
        setError('')
        setIsLoading(true)

        try {
            const data = await ingestDocument({ content, ...(source.trim() && { source: source.trim() }) })
            setIngestDocId(data.id)
            onIngested()
        } catch (err) {
            setError("An error occured while ingesting document")
        } finally {
            setIsLoading(false)
        }
        setContent('')
        setSource('')

        if (fileRef.current) {
            fileRef.current.value = '';
        }
    }

    return (
        <div className="ingest-panel">
            <input
                type="file"
                ref={fileRef}
                accept={ALLOWED_EXTENSIONS.map((ext) => `.${ext}`).join(',')}
                onChange={handleFileChange}
                disabled={isLoading}
            />
            <input type='text' value={source} onChange={(e) => setSource(e.target.value)} placeholder="Source (optional)" />
            <textarea
                id="ingestTextarea"
                readOnly={true}
                value={content}
            />
            {isLoading
                ? (<div>Ingesting in process...</div>)
                : (ingestDocId
                    ? (<div>Ingested as document #{ingestDocId}</div>)
                    : (<div></div>))}
            <button
                onClick={handleSubmit}
                disabled={isLoading || !content}
            >Submit
            </button>
            {error && <div className="error">{error}</div>}
        </div>
    )
}

export default IngestPanel