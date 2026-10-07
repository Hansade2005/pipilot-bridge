import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Zap } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { CodeBlock } from '../components/ui/CodeBlock'

const eventTypes = [
  {
    name: 'RESULT',
    suffix: ':RESULT',
    description: 'Standard successful response with payload',
    example: { type: 'PIPILOT:SNAPSHOT:RESULT', requestId: 'req-123', payload: { ref: 'e1', role: 'button' } },
  },
  {
    name: 'ERROR',
    suffix: ':RESULT (with error)',
    description: 'Command failed — error object present, payload is null',
    example: { type: 'PIPILOT:CLICK:RESULT', requestId: 'req-124', payload: null, error: { message: 'Element not found', code: 'ELEMENT_NOT_FOUND' } },
  },
  {
    name: 'PROGRESS',
    suffix: ':PROGRESS',
    description: 'Long-running operations (screenshot, evaluate) emit progress updates',
    example: { type: 'PIPILOT:SCREENSHOT:PROGRESS', requestId: 'req-125', payload: { stage: 'capturing', progress: 0.6 } },
  },
  {
    name: 'LOG',
    suffix: ':LOG',
    description: 'Bridge internal logs (debug mode only)',
    example: { type: 'PIPILOT:SNAPSHOT:LOG', requestId: 'req-126', payload: { level: 'debug', message: 'Snapshot completed in 42ms' } },
  },
  {
    name: 'READY',
    suffix: ':READY',
    description: 'Emitted once when bridge finishes initialization',
    example: { type: 'PIPILOT:READY', payload: { version: '1.0.0', commands: ['PING', 'SNAPSHOT', '...'] } },
  },
]

export default function Events() {
  return (
    <div className="prose space-y-12 max-w-4xl">
      <header className="space-y-4">
        <nav className="flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <span aria-current="page">Events</span>
        </nav>
        <h1 className="font-display font-bold text-4xl">Event System</h1>
        <p className="text-lg text-muted">
          Understand the async response model, progress events, and how to handle errors and timeouts.
        </p>
      </header>

      {/* Response Model */}
      <section aria-labelledby="model-title" className="space-y-4">
        <h2 id="model-title" className="font-display font-semibold text-2xl">Async Response Model</h2>
        <div className="prose space-y-4">
          <p>Every command sent via <code>postMessage</code> returns a response asynchronously. The bridge uses a request/response correlation pattern:</p>
          <CodeBlock
            language="javascript"
            code={`// 1. Send command with optional requestId
const requestId = crypto.randomUUID()
iframe.contentWindow.postMessage({
  type: 'PIPILOT:SNAPSHOT',
  payload: { selector: 'button' },
  requestId
}, '*')

// 2. Listen for response with matching requestId
function handleMessage(e) {
  if (e.data.type === 'PIPILOT:SNAPSHOT:RESULT' && e.data.requestId === requestId) {
    if (e.data.error) {
      console.error('Command failed:', e.data.error)
    } else {
      console.log('Success:', e.data.payload)
    }
    window.removeEventListener('message', handleMessage)
  }
}
window.addEventListener('message', handleMessage)

// 3. Optional: timeout fallback
setTimeout(() => {
  window.removeEventListener('message', handleMessage)
  console.error('Request timed out')
}, 30000)`}
/>
        </div>
      </section>

      {/* Event Types */}
      <section aria-labelledby="types-title" className="space-y-4">
        <h2 id="types-title" className="font-display font-semibold text-2xl">Event Types</h2>
        <div className="space-y-4">
          {eventTypes.map((event) => (
            <Card key={event.name}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <code className="font-mono text-sm bg-surface-alt px-2 py-1 rounded border border-border">
                      PIPILOT:COMMAND{event.suffix}
                    </code>
                    <Badge variant="secondary" className="text-xs">{event.name}</Badge>
                  </div>
                </div>
                <CardDescription>{event.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <CodeBlock
                  language="json"
                  code={JSON.stringify(event.example, null, 2)}
                  showLineNumbers={false}
                />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Response Helper Pattern */}
      <section aria-labelledby="helper-title" className="space-y-4">
        <h2 id="helper-title" className="font-display font-semibold text-2xl">Recommended Helper Pattern</h2>
        <div className="prose space-y-4">
          <p>Wrap the postMessage + listener logic in a reusable function:</p>
          <CodeBlock
            language="typescript"
            code={`type BridgeCommand = {
  type: string
  payload?: Record<string, unknown>
  requestId?: string
}

type BridgeResponse = {
  type: string
  requestId: string
  payload: unknown
  error?: { message: string; code: string }
}

function sendCommand(iframe: HTMLIFrameElement, command: BridgeCommand): Promise<BridgeResponse['payload']> {
  return new Promise((resolve, reject) => {
    const requestId = command.requestId ?? crypto.randomUUID()
    const message: BridgeCommand = { ...command, requestId }

    const timeout = setTimeout(() => {
      cleanup()
      reject(new Error('Command timeout'))
    }, 30000)

    function handleMessage(e: MessageEvent) {
      if (e.data.type === \`PIPILOT:\${command.type.split(':')[1]}:RESULT\` && e.data.requestId === requestId) {
        cleanup()
        if (e.data.error) {
          reject(new Error(\`\${e.data.error.code}: \${e.data.error.message}\`))
        } else {
          resolve(e.data.payload)
        }
      }
    }

    function cleanup() {
      clearTimeout(timeout)
      window.removeEventListener('message', handleMessage)
    }

    window.addEventListener('message', handleMessage)
    iframe.contentWindow?.postMessage(message, '*')
  })
}

// Usage
const snapshot = await sendCommand(iframe, {
  type: 'SNAPSHOT',
  payload: { selector: 'button.submit' }
})`}
/>
        </div>
      </section>

      {/* Timeouts & Retries */}
      <section aria-labelledby="timeouts-title" className="space-y-4">
        <h2 id="timeouts-title" className="font-display font-semibold text-2xl">Timeouts & Retries</h2>
        <div className="prose space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5" /> Default Timeouts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between"><span>Most commands</span><code className="font-mono">30s</code></div>
                <div className="flex justify-between"><span>SCREENSHOT (full page)</span><code className="font-mono">60s</code></div>
                <div className="flex justify-between"><span>EVALUATE (complex)</span><code className="font-mono">30s</code></div>
                <div className="flex justify-between"><span>WAIT_FOR</span><code className="font-mono">Configurable (default 30s)</code></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><Zap className="w-5 h-5" /> Retry Strategy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p className="text-muted">The bridge does not auto-retry. Implement at the caller level:</p>
                <CodeBlock
                  language="typescript"
                  code={`async function withRetry(fn, retries = 2, delay = 1000) {
  try {
    return await fn()
  } catch (e) {
    if (retries === 0) throw e
    await new Promise(r => setTimeout(r, delay))
    return withRetry(fn, retries - 1, delay * 2)
  }
}

// Usage
const result = await withRetry(() => sendCommand(iframe, { type: 'CLICK', payload: { selector: 'button' } }))`}
                  showLineNumbers={false}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Bridge Lifecycle Events */}
      <section aria-labelledby="lifecycle-title" className="space-y-4">
        <h2 id="lifecycle-title" className="font-display font-semibold text-2xl">Bridge Lifecycle</h2>
        <div className="prose space-y-4">
          <p>The bridge emits a <code>PIPILOT:READY</code> event once on load. Listen for it before sending commands:</p>
          <CodeBlock
            language="javascript"
            code={`// Wait for bridge ready
function waitForBridgeReady(iframe, timeout = 5000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Bridge ready timeout')), timeout)

    function onMessage(e) {
      if (e.data.type === 'PIPILOT:READY') {
        clearTimeout(timer)
        window.removeEventListener('message', onMessage)
        resolve(e.data.payload)
      }
    }

    window.addEventListener('message', onMessage)

    // If bridge already ready, ping it
    iframe.contentWindow?.postMessage({ type: 'PIPILOT:PING' }, '*')
  })
}

// Usage
const info = await waitForBridgeReady(iframe)
console.log('Bridge version:', info.version)
console.log('Available commands:', info.commands)`}
/>
        </div>
      </section>

      {/* Debug Mode */}
      <section aria-labelledby="debug-title" className="space-y-4">
        <h2 id="debug-title" className="font-display font-semibold text-2xl">Debug Mode</h2>
        <div className="prose space-y-4">
          <p>Enable verbose logging by setting a flag before the bridge loads:</p>
          <CodeBlock
            language="html"
            code={`<!-- Add before bridge script -->
<script>
  window.PIPILOT_BRIDGE_DEBUG = true
</script>
<script src="https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js"></script>`}
/>
          <p>With debug mode, you'll receive <code>PIPILOT:COMMAND:LOG</code> events for every command execution step.</p>
        </div>
      </section>

      {/* Next Steps */}
      <section className="space-y-4">
        <h2 className="font-display font-semibold text-2xl">Continue Learning</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="group hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">API Reference</CardTitle>
              <CardDescription>Every command with payloads and responses</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link to="/docs/api">View Commands <ArrowRight className="ml-2" size={16} /></Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="group hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">Examples</CardTitle>
              <CardDescription>Real-world usage patterns and recipes</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link to="/docs/examples">See Examples <ArrowRight className="ml-2" size={16} /></Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}