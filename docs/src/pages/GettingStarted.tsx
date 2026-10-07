import { Link } from 'react-router-dom'
import { ArrowRight, Check, Terminal, FileCode, Wifi } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'
import { CodeBlock } from '../components/ui/CodeBlock'

const prerequisites = [
  { name: 'Preview iframe', desc: 'Your running app must be in an iframe (same-origin or cross-origin with postMessage)' },
  { name: 'HTTPS', desc: 'jsDelivr requires HTTPS; localhost works via http://localhost' },
  { name: 'No CSP blocking scripts', desc: 'Ensure your CSP allows script-src https://cdn.jsdelivr.net' },
]

const integrationMethods = [
  {
    title: 'CDN (Recommended)',
    description: 'Load from jsDelivr — always up to date, cached globally.',
    code: `<script src="https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js"></script>`,
    language: 'html',
  },
  {
    title: 'Pinned Version',
    description: 'Lock to a specific release tag for production stability.',
    code: `<script src="https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@v1.0.0/pipilot-bridge.js"></script>`,
    language: 'html',
  },
  {
    title: 'Local Copy',
    description: 'Self-host for air-gapped or offline environments.',
    code: `// Download and serve locally
// https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js
<script src="/vendor/pipilot-bridge.js"></script>`,
    language: 'html',
  },
]

const verificationSteps = [
  'Open DevTools Console in your preview iframe',
  'Type: <code>window.pipilotBridge?.ping()</code>',
  'Expected: <code>"pong"</code>',
  'Success! The bridge is loaded and responsive.',
]

export default function GettingStarted() {
  return (
    <div className="prose space-y-12 max-w-4xl">
      <header className="space-y-4">
        <nav className="flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <span aria-current="page">Getting Started</span>
        </nav>
        <h1 className="font-display font-bold text-4xl">Getting Started</h1>
        <p className="text-lg text-muted">
          Install the bridge, verify it loads, and send your first command in under a minute.
        </p>
      </header>

      {/* Prerequisites */}
      <section aria-labelledby="prereqs-title" className="space-y-4">
        <h2 id="prereqs-title" className="font-display font-semibold text-2xl">Prerequisites</h2>
        <Card>
          <CardContent className="space-y-4">
            {prerequisites.map((req, i) => (
              <div key={i} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">{req.name}</p>
                  <p className="text-sm text-muted">{req.desc}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Installation Methods */}
      <section aria-labelledby="install-title" className="space-y-6">
        <h2 id="install-title" className="font-display font-semibold text-2xl">Installation Methods</h2>
        <div className="space-y-6">
          {integrationMethods.map((method, i) => (
            <Card key={i} className="border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>{method.title}</CardTitle>
                </div>
                <CardDescription>{method.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <CodeBlock code={method.code} language={method.language} />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Placement */}
      <section aria-labelledby="placement-title" className="space-y-4">
        <h2 id="placement-title" className="font-display font-semibold text-2xl">Where to Place the Script</h2>
        <div className="prose space-y-4">
          <p>Add the script tag to your <strong>preview iframe's HTML</strong> — the page running inside the PiPilot preview, not the parent builder window.</p>
          <CodeBlock
            language="html"
            code={`<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <title>My App Preview</title>
  {/* Bridge loads early, before app code */}
  <script src="https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js"></script>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="/src/main.tsx"></script>
</body>
</html>`}
          />
          <div className="bg-primary-light border border-primary/30 rounded-lg p-4">
            <p className="font-medium text-primary flex items-center gap-2">
              <Wifi className="w-4 h-4" /> Important: Place in <code>{'<head>'}</code> for earliest availability
            </p>
            <p className="text-sm text-primary/80 mt-1">
              Loading in <code>{'<head>'}</code> ensures <code>window.pipilotBridge</code> exists before your app code runs.
              If you must load in <code>{'<body>'}</code>, wait for <code>DOMContentLoaded</code> before sending commands.
            </p>
          </div>
        </div>
      </section>

      {/* Verify */}
      <section aria-labelledby="verify-title" className="space-y-4">
        <h2 id="verify-title" className="font-display font-semibold text-2xl">Verify Installation</h2>
        <div className="prose space-y-4">
          <ol className="space-y-3">
            {verificationSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-light text-primary text-sm font-medium flex items-center justify-center">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <CodeBlock
            language="javascript"
            code={`// In browser console (inside the preview iframe)
window.pipilotBridge.ping()
// \u2192 "pong"

// Or via postMessage from parent
window.postMessage({ type: 'PIPILOT:PING' }, '*')

// Listen for response
window.addEventListener('message', (e) => {
  if (e.data.type === 'PIPILOT:PING:RESULT') {
    console.log(e.data.payload) // "pong"
  }
})`}
          />
        </div>
      </section>

      {/* First Command */}
      <section aria-labelledby="first-title" className="space-y-4">
        <h2 id="first-title" className="font-display font-semibold text-2xl">Send Your First Command</h2>
        <div className="prose space-y-4">
          <p>Commands are sent via <code>window.postMessage</code> from the parent window (PiPilot builder) to the preview iframe.</p>
          <CodeBlock
            language="javascript"
            code={`// From PiPilot parent window \u2192 preview iframe
const iframe = document.querySelector('iframe#preview')
iframe.contentWindow.postMessage({
  type: 'PIPILOT:SNAPSHOT',
  payload: { selector: 'button[type="submit"]' }
}, '*')

// Response handler
window.addEventListener('message', (e) => {
  if (e.data.type === 'PIPILOT:SNAPSHOT:RESULT') {
    const snapshot = e.data.payload
    // snapshot = { ref: 'e12', role: 'button', name: 'Submit', ... }
    console.log('Element found:', snapshot)
  }
})`}
          />
        </div>
      </section>

      {/* Next Steps */}
      <section className="space-y-4">
        <h2 className="font-display font-semibold text-2xl">Next Steps</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="group hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileCode className="w-5 h-5" /> API Reference
              </CardTitle>
              <CardDescription>Every command, payload, and response type</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link to="/docs/api">Read API Reference <ArrowRight className="ml-2" size={16} /></Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="group hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Terminal className="w-5 h-5" /> Event System
              </CardTitle>
              <CardDescription>Async responses, progress events, and errors</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link to="/docs/events">Learn Events <ArrowRight className="ml-2" size={16} /></Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}