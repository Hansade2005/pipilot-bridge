import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { cn } from '../../lib/utils'

interface CodeBlockProps {
  code: string
  language?: string
  showLineNumbers?: boolean
  className?: string
}

export function CodeBlock({ code, language, showLineNumbers, className }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const lines = code.split('\n')

  return (
    <div className={cn('code-block relative', className)}>
      {language && (
        <div className="absolute top-0 left-0 px-3 py-1.5 text-xs text-muted bg-surface-alt rounded-t-md border-b border-border font-mono">
          {language}
        </div>
      )}
      <button
        onClick={handleCopy}
        className={cn(
          'copy-btn absolute right-2 top-2 z-10',
          language && 'top-2'
        )}
        aria-label="Copy code"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      <pre className={cn('overflow-x-auto', language && 'pt-8', showLineNumbers && 'pl-0')}>
        <code>
          {lines.map((line, i) => (
            <span key={i} className="block">
              {showLineNumbers && (
                <span className="inline-block w-10 pr-4 text-right text-muted select-none">
                  {i + 1}
                </span>
              )}
              {line}
            </span>
          ))}
        </code>
      </pre>
    </div>
  )
}