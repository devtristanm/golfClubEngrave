'use client'

import { useCallback, useState } from 'react'
import { useDropzone, type FileRejection } from 'react-dropzone'
import { cn } from '@/lib/utils'

interface FileUploadProps {
  value: File | null
  onChange: (file: File | null) => void
  error?: string
}

const ACCEPTED_TYPES = {
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
  'image/heic': ['.heic'],
  'application/pdf': ['.pdf'],
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/**
 * FileUpload
 *
 * react-dropzone zone with gold dashed border.
 * Drag-active state: solid gold border, subtle background.
 * Accepted: JPG, PNG, HEIC, PDF.
 */
export function FileUpload({ value, onChange, error }: FileUploadProps) {
  const [dragError, setDragError] = useState<string | null>(null)

  const onDrop = useCallback(
    (accepted: File[], rejected: FileRejection[]) => {
      setDragError(null)
      if (rejected.length > 0) {
        setDragError('File type not accepted. Use JPG, PNG, HEIC, or PDF.')
        return
      }
      if (accepted.length > 0) {
        onChange(accepted[0])
      }
    },
    [onChange],
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPTED_TYPES,
    maxFiles: 1,
    maxSize: 20 * 1024 * 1024, // 20 MB
  })

  const displayError = error || dragError

  return (
    <div>
      <p className="font-sans text-[0.6875rem] uppercase tracking-[0.12em] text-platinum/60 mb-4">
        Inspiration Image{' '}
        <span className="normal-case tracking-normal text-platinum/35">(optional)</span>
      </p>

      <div
        {...getRootProps()}
        className={cn(
          'relative flex flex-col items-center justify-center min-h-[120px] px-6 py-8 cursor-pointer',
          'border border-dashed transition-all duration-300 text-center',
          isDragActive
            ? 'border-gold bg-gold/5'
            : value
              ? 'border-gold/40 bg-gold/[0.03]'
              : 'border-fog hover:border-platinum/30',
        )}
        aria-label="Upload inspiration image"
      >
        <input {...getInputProps()} aria-label="File upload input" />

        {value ? (
          /* File selected state */
          <div className="flex flex-col items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M10 2v12M4 8l6 6 6-6" stroke="#C9A84C" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="font-sans text-sm text-silver/80">{value.name}</p>
            <p className="font-sans text-xs text-platinum/40">{formatBytes(value.size)}</p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onChange(null)
              }}
              className="mt-1 font-sans text-[0.6875rem] text-platinum/40 hover:text-red-400/60 transition-colors duration-200 underline underline-offset-2"
            >
              Remove
            </button>
          </div>
        ) : (
          /* Empty state */
          <div className="flex flex-col items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke={isDragActive ? '#C9A84C' : '#606060'} strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <p className="font-sans text-sm text-platinum/60">
                {isDragActive
                  ? 'Drop your image here'
                  : 'Drop an inspiration image or click to browse'}
              </p>
              <p className="font-sans text-xs text-platinum/30 mt-1">
                JPG, PNG, HEIC, PDF · Max 20 MB
              </p>
            </div>
          </div>
        )}
      </div>

      {displayError && (
        <p className="mt-2 font-sans text-xs text-red-400/80" role="alert">
          {displayError}
        </p>
      )}
    </div>
  )
}
