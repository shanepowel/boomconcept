'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'

/** Copies text to the clipboard and announces the result to screen readers. */
export function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  return (
    <>
      <Button
        type="button"
        variant="outlineBrand"
        size="sm"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text)
            setStatus('copied')
          } catch {
            setStatus('failed')
          }
          window.setTimeout(() => setStatus('idle'), 2500)
        }}
      >
        {status === 'copied' ? <Check aria-hidden /> : <Copy aria-hidden />}
        {status === 'copied' ? 'Copied' : label}
      </Button>
      <span role="status" className="sr-only">
        {status === 'copied' ? 'Copied to the clipboard' : status === 'failed' ? 'Copying failed. Select the text and copy it instead.' : ''}
      </span>
    </>
  )
}
