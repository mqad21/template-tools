import React, { useState, useEffect } from 'react'
import { Download, RefreshCw, Sliders } from 'lucide-react'
import { useStore } from '../store/useStore'
import { Modal } from './Modal'

interface LoadAssignmentDialogProps {
  isOpen: boolean
  onClose: () => void
}

export const LoadAssignmentDialog: React.FC<LoadAssignmentDialogProps> = ({ isOpen, onClose }) => {
  const [inputData, setInputData] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const fetchAssignmentData = useStore(s => s.fetchAssignmentData)
  const setPreset = useStore(s => s.setPreset)
  const setResponse = useStore(s => s.setResponse)
  const setAssignmentId = useStore(s => s.setAssignmentId)
  const downloadAssignmentJson = useStore(s => s.downloadAssignmentJson)
  const lastAssignmentRaw = useStore(s => s.lastAssignmentRaw)
  const assignmentId = useStore(s => s.assignmentId)

  const hasActiveAssignment = Boolean(assignmentId && assignmentId !== 'preview')

  useEffect(() => {
    if (isOpen) {
      setStatus('idle')
      setErrorMsg('')
      if (hasActiveAssignment && !inputData) {
        setInputData(assignmentId)
      }
    }
  }, [isOpen, hasActiveAssignment, assignmentId])

  const handleRefetchCurrent = async (withDetail = false) => {
    if (!hasActiveAssignment) return
    setStatus('loading')
    setErrorMsg('')
    try {
      await fetchAssignmentData(assignmentId, { withDetail })
      setStatus('success')
      setTimeout(() => {
        setStatus('idle')
        onClose()
      }, 700)
    } catch (e: any) {
      setStatus('error')
      setErrorMsg(e.message || 'Failed to refetch assignment')
    }
  }

  const handleLoad = async (e: React.FormEvent) => {
    e.preventDefault()
    const input = inputData.trim()
    if (!input) return

    setStatus('loading')
    setErrorMsg('')
    try {
      if (input.startsWith('{') || input.startsWith('[')) {
        const parsed = JSON.parse(input)
        let found = false
        if (parsed?.data?.pre_defined_data) {
          setPreset(JSON.parse(parsed.data.pre_defined_data))
          found = true
        }
        if (parsed?.data?.data) {
          setResponse(JSON.parse(parsed.data.data))
          found = true
        }

        if (!found) {
          throw new Error('No pre_defined_data or data field found in JSON payload')
        }

        if (parsed?.data) {
          useStore.setState({ lastAssignmentRaw: parsed })
          if (parsed.data.listing !== undefined || parsed.data.mode !== undefined) {
            const listing = parsed.data.listing === true || parsed.data.listing === 'true'
            const rawMode: string = String(parsed.data.mode ?? '')
            const modeMatch = rawMode.match(/\[([A-Z]+)\]/)
            const mode = modeMatch ? modeMatch[1] : rawMode || 'CAPI'
            useStore.setState({ assignmentMeta: { listing, mode } })
          }
        }

        if (parsed?.data?.assignmentId) {
          setAssignmentId(parsed.data.assignmentId)
        } else if (parsed?.data?.id) {
          setAssignmentId(parsed.data.id)
        }

        setStatus('success')
        setTimeout(() => {
          setStatus('idle')
          setInputData('')
          onClose()
        }, 700)
        return
      }

      let assignmentIdToFetch = input
      if (input.startsWith('curl')) {
        const match = input.match(/assignmentId=([a-zA-Z0-9-]+)/)
        if (match && match[1]) {
          assignmentIdToFetch = match[1]
        } else {
          throw new Error('Could not find assignmentId in the cURL command')
        }
      }

      await fetchAssignmentData(assignmentIdToFetch)
      setStatus('success')
      setTimeout(() => {
        setStatus('idle')
        setInputData('')
        onClose()
      }, 700)
    } catch (e: any) {
      setStatus('error')
      setErrorMsg(e.message || 'Failed to load assignment data')
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Load Assignment Data"
      subtitle="Import preset and response from Assignment ID, cURL, or raw JSON"
      size="md"
    >
      <form onSubmit={handleLoad} className="p-4 space-y-4 overflow-y-auto custom-scrollbar">
        {hasActiveAssignment && (
          <div className="p-3 rounded border border-border bg-inset/60 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="block text-xs font-medium text-muted-foreground">Active Assignment</span>
                <span className="block text-xs font-mono text-foreground truncate">{assignmentId}</span>
              </div>
              {lastAssignmentRaw && (
                <button
                  type="button"
                  onClick={downloadAssignmentJson}
                  className="min-h-[36px] px-2.5 py-1.5 rounded border border-border-control bg-surface text-foreground hover:bg-inset text-xs font-medium flex items-center gap-1.5 shrink-0"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Export JSON
                </button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-border">
              <button
                type="button"
                onClick={() => handleRefetchCurrent(false)}
                disabled={status === 'loading'}
                className="min-h-[40px] px-3 py-1.5 bg-inset border border-border-control hover:border-primary text-foreground text-xs font-medium rounded flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                Refetch Data Only
              </button>
              <button
                type="button"
                onClick={() => handleRefetchCurrent(true)}
                disabled={status === 'loading'}
                className="min-h-[40px] px-3 py-1.5 bg-inset border border-border-control hover:border-primary text-foreground text-xs font-medium rounded flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Sliders className="w-3.5 h-3.5" aria-hidden="true" />
                Refetch With Mode & Listing
              </button>
            </div>
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="assignment-input" className="block text-xs font-semibold text-foreground">
            Assignment ID, cURL, or JSON
          </label>
          <textarea
            id="assignment-input"
            data-autofocus
            placeholder="Paste Assignment ID, cURL command, or raw assignment JSON..."
            className="w-full px-3 py-2.5 bg-canvas border border-border-control rounded text-xs font-mono text-foreground placeholder:text-muted-foreground/70 min-h-[140px] resize-y"
            value={inputData}
            onChange={(e) => setInputData(e.target.value)}
            spellCheck={false}
          />
        </div>

        {status === 'error' && (
          <div role="alert" className="p-3 bg-danger-bg border border-danger/40 text-danger rounded text-xs break-words">
            {errorMsg}
          </div>
        )}

        {status === 'success' && (
          <div role="status" className="p-3 bg-success-bg border border-success/40 text-success rounded text-xs font-medium">
            Assignment data loaded into preset and response.
          </div>
        )}

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-4 py-2 text-xs font-medium border border-border-control bg-inset text-foreground hover:bg-surface rounded"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={status === 'loading' || !inputData.trim()}
            className="min-h-[40px] px-4 py-2 text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary-hover rounded disabled:bg-inset disabled:text-muted-foreground disabled:border disabled:border-border"
          >
            {status === 'loading' ? 'Loading...' : 'Load Assignment'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
