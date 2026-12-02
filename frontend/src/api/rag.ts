import { API_URL, apiFetch } from "./client"

export interface DocumentIngest {
    content: string
    source?: string
    language?: Language
}

export interface DocumentRead {
    id: number
    source: string | null
    content: string
    created_at: string
}

export interface AskRequest {
    query: string
    language?: Language
    k?: number
}

export interface AskResponse {
    answer: string
}

export const LANGUAGE_LIST = ["en", "ja", "ko"] as const

export type Language = (typeof LANGUAGE_LIST)[number]

export async function ingestDocument(document: DocumentIngest): Promise<DocumentRead> {
    const data = await apiFetch<DocumentRead>('/ingest', {
        method: 'POST',
        body: JSON.stringify(document),
    })
    return data
}

export async function askQuestion(request: AskRequest): Promise<AskResponse> {
    const data = await apiFetch<AskResponse>('/ask', {
        method: 'POST',
        body: JSON.stringify(request)
    })

    return data
}

export async function askQuestionStream(request: AskRequest, onDelta: (text: string) => void): Promise<void> {
    const response = await fetch(`${API_URL}/ask/stream`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
    })
    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
    }

    const reader = response.body!.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
        const { value, done } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })

        let sep: number
        while ((sep = buffer.indexOf('\n\n')) !== -1) {
            const frame = buffer.slice(0, sep)
            buffer = buffer.slice(sep + 2)

            if (!frame.startsWith('data: ')) continue
            const payload = JSON.parse(frame.slice(6))

            if (payload.type === 'done') return
            if (payload.type === 'error') {
                throw new Error(`Stream failed with an error message: ${payload.detail}`)
            }
            if (payload.type === 'delta') {
                onDelta(payload.text)
            }
        }
    }
}

export async function listDocuments(): Promise<DocumentRead[]> {
    const paramsString = new URLSearchParams({ skip: "0", limit: "50" }).toString()
    const data = await apiFetch<DocumentRead[]>(`/documents?${paramsString}`)
    return data
}
