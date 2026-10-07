import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { Card, CardContent } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { CodeBlock } from '../components/ui/CodeBlock'

interface Command {
  name: string
  description: string
  payload?: Record<string, unknown>
  response: Record<string, unknown>
  category: string
}

const commands: Command[] = [
  {
    name: 'PING',
    description: 'Health check — verify the bridge is loaded and responsive',
    payload: {},
    response: { payload: '"pong"' },
    category: 'System',
  },
  {
    name: 'SNAPSHOT',
    description: 'Capture an accessibility snapshot of the page or a subtree',
    payload: { selector: 'string', root: 'string', maxDepth: 'number' },
    response: { ref: 'string', role: 'string', name: 'string', children: 'SnapshotNode[]' },
    category: 'Inspect',
  },
  {
    name: 'INSPECT',
    description: 'Get detailed information about an element at a point or by selector',
    payload: { selector: 'string', x: 'number', y: 'number' },
    response: { ref: 'string', tagName: 'string', attributes: 'Record<string, string>', computedStyle: 'Record<string, string>', boundingRect: 'DOMRect', role: 'string', name: 'string', description: 'string', children: 'InspectNode[]' },
    category: 'Inspect',
  },
  {
    name: 'CLICK',
    description: 'Perform a realistic click with full pointer event sequence',
    payload: { selector: 'string', options: { button: 'number', count: 'number', modifiers: 'string[]' } },
    response: { success: 'boolean', target: 'InspectNode' },
    category: 'Interact',
  },
  {
    name: 'FILL',
    description: 'Set input value using native setter (triggers React onChange)',
    payload: { selector: 'string', value: 'string', options: { clear: 'boolean', delay: 'number' } },
    response: { success: 'boolean', value: 'string' },
    category: 'Interact',
  },
  {
    name: 'HOVER',
    description: 'Hover over an element to reveal dropdowns, tooltips, menus',
    payload: { selector: 'string', duration: 'number' },
    response: { success: 'boolean', target: 'InspectNode' },
    category: 'Interact',
  },
  {
    name: 'SCROLL',
    description: 'Scroll the page or a specific element',
    payload: { selector: 'string', x: 'number', y: 'number', behavior: '"auto" | "smooth"' },
    response: { success: 'boolean', scrollLeft: 'number', scrollTop: 'number' },
    category: 'Interact',
  },
  {
    name: 'PRESS_KEY',
    description: 'Dispatch keyboard events (keydown, keyup, keypress)',
    payload: { key: 'string', selector: 'string', options: { ctrlKey: 'boolean', shiftKey: 'boolean', altKey: 'boolean', metaKey: 'boolean', repeat: 'boolean' } },
    response: { success: 'boolean' },
    category: 'Interact',
  },
  {
    name: 'WAIT_FOR',
    description: 'Wait until an element appears or text is present',
    payload: { selector: 'string', text: 'string', timeout: 'number', interval: 'number' },
    response: { success: 'boolean', found: 'boolean', element: 'InspectNode' },
    category: 'Interact',
  },
  {
    name: 'EVALUATE',
    description: 'Run arbitrary JavaScript in the page context and return a serializable result',
    payload: { expression: 'string', awaitPromise: 'boolean' },
    response: { result: 'unknown', error: 'string' },
    category: 'Control',
  },
  {
    name: 'READ_NETWORK',
    description: 'Get captured network requests (fetch + XHR) with timing and response data',
    payload: { filter: { url: 'string', method: 'string', status: 'number' }, limit: 'number' },
    response: { requests: 'NetworkRequest[]' },
    category: 'Debug',
  },
  {
    name: 'READ_STORAGE',
    description: 'Read localStorage, sessionStorage, and cookies',
    payload: { types: '("localStorage" | "sessionStorage" | "cookies")[]', keys: 'string[]' },
    response: { localStorage: 'Record<string, string>', sessionStorage: 'Record<string, string>', cookies: 'Record<string, string>' },
    category: 'Debug',
  },
  {
    name: 'GET_CONSOLE_LOGS',
    description: 'Get captured console output and network requests',
    payload: { level: '("log" | "warn" | "error" | "info" | "debug")[]', limit: 'number', includeNetwork: 'boolean' },
    response: { logs: 'ConsoleEntry[]', network: 'NetworkRequest[]' },
    category: 'Debug',
  },
  {
    name: 'SCREENSHOT',
    description: 'Capture a viewport or full-page screenshot as base64 PNG',
    payload: { fullPage: 'boolean', selector: 'string', format: '"png" | "jpeg"', quality: 'number' },
    response: { dataUrl: 'string', width: 'number', height: 'number' },
    category: 'Capture',
  },
  {
    name: 'READ_DOM',
    description: 'Get serialized HTML of the page or a subtree',
    payload: { selector: 'string', outerHTML: 'boolean' },
    response: { html: 'string', doctype: 'string' },
    category: 'Capture',
  },
]

function CommandCard({ command }: { command: Command }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <Card className="group overflow-hidden">
      <div className="flex items-start justify-between gap-4 p-4 border-b border-border">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <code className="font-mono text-sm bg-surface-alt px-2 py-1 rounded border border-border flex-shrink-0">
            PIPILOT:{command.name}
          </code>
          <Badge variant="outline" className="text-xs flex-shrink-0">{command.category}</Badge>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-1 rounded hover:bg-surface-alt flex-shrink-0"
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse' : 'Expand'}
        >
          {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
      </div>

      <div
        style={{
          maxHeight: expanded ? '500px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.3s ease-out',
        }}
      >
        <CardContent className="pb-4 space-y-4">
          <p className="text-sm text-muted">{command.description}</p>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-medium text-muted mb-2 uppercase tracking-wider">Payload</h4>
              <CodeBlock
                language="typescript"
                code={JSON.stringify(command.payload, null, 2)}
                showLineNumbers={false}
              />
            </div>
            <div>
              <h4 className="text-xs font-medium text-muted mb-2 uppercase tracking-wider">Response</h4>
              <CodeBlock
                language="typescript"
                code={JSON.stringify(command.response, null, 2)}
                showLineNumbers={false}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-border">
            <span className="text-xs text-muted">Send via postMessage:</span>
            <CodeBlock
              language="javascript"
              code={`window.postMessage({ type: 'PIPILOT:${command.name}', payload: ${JSON.stringify(command.payload)} }, '*')`}
              showLineNumbers={false}
              className="flex-1"
            />
          </div>
        </CardContent>
      </div>
    </Card>
  )
}

const categories = [...new Set(commands.map(c => c.category))].sort()

export default function APIReference() {
  return (
    <div className="prose space-y-12 max-w-4xl">
      <header className="space-y-4">
        <nav className="flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <span aria-current="page">API Reference</span>
        </nav>
        <h1 className="font-display font-bold text-4xl">API Reference</h1>
        <p className="text-lg text-muted">
          Complete reference for every bridge command — payloads, responses, and usage examples.
        </p>
      </header>

      {/* Overview */}
      <section aria-labelledby="overview-title" className="space-y-4">
        <h2 id="overview-title" className="font-display font-semibold text-2xl">Message Format</h2>
        <div className="prose space-y-4">
          <p>All commands use <code>window.postMessage</code> with a structured payload:</p>
          <CodeBlock
            language="typescript"
            code={`interface CommandMessage {
  type: 'PIPILOT:COMMAND_NAME'
  payload?: Record<string, unknown>
  requestId?: string // optional, for correlation
}

interface ResponseMessage {
  type: 'PIPILOT:COMMAND_NAME:RESULT'
  requestId: string
  payload: unknown
  error?: { message: string; code: string }
}`}
          />
          <p>
            Responses include the same <code>requestId</code> you send (or a generated one) so you can correlate
            requests and responses when sending multiple commands concurrently.
          </p>
        </div>
      </section>

      {/* Commands by Category */}
      {categories.map((category) => (
        <section key={category} aria-labelledby={`cat-${category}`} className="space-y-4">
          <h2 id={`cat-${category}`} className="font-display font-semibold text-2xl flex items-center gap-3">
            {category}
            <span className="text-sm text-muted font-normal">({commands.filter(c => c.category === category).length})</span>
          </h2>
          <div className="space-y-3">
            {commands.filter(c => c.category === category).map((command) => (
              <CommandCard key={command.name} command={command} />
            ))}
          </div>
        </section>
      ))}

      {/* Error Handling */}
      <section aria-labelledby="errors-title" className="space-y-4">
        <h2 id="errors-title" className="font-display font-semibold text-2xl">Error Responses</h2>
        <div className="prose space-y-4">
          <p>When a command fails, the response includes an <code>error</code> object:</p>
          <CodeBlock
            language="typescript"
            code={`interface ErrorResponse {
  type: 'PIPILOT:COMMAND_NAME:RESULT'
  requestId: string
  payload: null
  error: {
    message: string
    code: 'ELEMENT_NOT_FOUND' | 'TIMEOUT' | 'EXECUTION_ERROR' | 'INVALID_PAYLOAD' | 'PERMISSION_DENIED' | 'BRIDGE_NOT_READY'
  }
}`}
          />
          <div className="grid md:grid-cols-2 gap-3">
            {[
              { code: 'ELEMENT_NOT_FOUND', desc: 'Selector matched no element' },
              { code: 'TIMEOUT', desc: 'Operation exceeded timeout (default 30s)' },
              { code: 'EXECUTION_ERROR', desc: 'JavaScript error during command execution' },
              { code: 'INVALID_PAYLOAD', desc: 'Payload validation failed' },
              { code: 'PERMISSION_DENIED', desc: 'Cross-origin or CSP blocked the action' },
              { code: 'BRIDGE_NOT_READY', desc: 'Bridge not fully initialized' },
            ].map((err) => (
              <Card key={err.code}>
                <CardContent className="py-3">
                  <code className="font-mono text-sm text-accent">{err.code}</code>
                  <p className="text-sm text-muted mt-1">{err.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}