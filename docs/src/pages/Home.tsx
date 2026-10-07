import { Link } from 'react-router-dom'
import { Terminal, Eye, MousePointer, Shield, ArrowRight, ExternalLink } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { CodeBlock } from '../components/ui/CodeBlock'

const features = [
  {
    icon: Terminal,
    title: 'Console Capture',
    description: 'Stream console.log, errors, warnings, and network requests in real-time to the PiPilot AI builder.',
  },
  {
    icon: Eye,
    title: 'DOM & Snapshot Access',
    description: 'Read the rendered HTML, take full-page screenshots, and capture accessibility snapshots with stable refs.',
  },
  {
    icon: MousePointer,
    title: 'Real Interactions',
    description: 'Click, fill, hover, scroll, press keys — deterministic user simulation that React onChange handlers respect.',
  },
  {
    icon: Shield,
    title: 'Sandboxed & Safe',
    description: 'Runs in the preview iframe only. No access to parent origin, no eval, no cookies — just postMessage commands.',
  },
]

const installSteps = [
  { label: 'Add to HTML', code: '<script src="https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js"></script>' },
  { label: 'Verify Load', code: 'window.pipilotBridge?.ping() // \u2192 "pong"' },
  { label: 'Send Commands', code: 'window.postMessage({ type: "PIPILOT:SNAPSHOT" }, "*")' },
]

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="text-center space-y-8" aria-labelledby="hero-title">
        <h1 id="hero-title" className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl tracking-tight">
          pipilot-bridge
          <span className="text-primary">.js</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto">
          The live-preview bridge that gives the <strong>PiPilot AI app builder</strong> eyes and hands inside running apps — console capture, DOM read, screenshots, accessibility snapshots, and real user interactions over postMessage.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link to="/docs/getting-started">Get Started <ArrowRight className="ml-2" size={18} /></Link>
          </Button>
          <Button variant="ghost" size="lg" asChild>
            <Link to="https://github.com/Hansade2005/pipilot-bridge" target="_blank" rel="noopener noreferrer">
              <svg width={18} height={18} viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              View on GitHub
            </Link>
          </Button>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
          <Badge variant="primary">Zero Dependencies</Badge>
          <Badge variant="accent">~3KB Gzipped</Badge>
          <Badge variant="secondary">ESM + IIFE</Badge>
          <Badge variant="outline">MIT License</Badge>
        </div>
      </section>

      {/* Quick Install */}
      <section aria-labelledby="install-title" className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 id="install-title" className="font-display font-semibold text-2xl">Quick Install</h2>
          <Badge variant="primary">30 seconds</Badge>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {installSteps.map((step, i) => (
            <Card key={step.label} className="relative">
              <Badge variant="secondary" className="absolute -top-2 -left-2 text-xs bg-background border-border">
                Step {i + 1}
              </Badge>
              <CardHeader>
                <CardTitle className="text-base">{step.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <CodeBlock code={step.code} language="html" showLineNumbers={false} />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" className="space-y-6">
        <h2 id="features-title" className="font-display font-semibold text-2xl">What It Does</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => (
            <Card key={feature.title} className="group">
              <CardHeader>
                <div className="w-10 h-10 rounded-lg bg-primary-light text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <feature.icon size={20} />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-title" className="space-y-6">
        <h2 id="how-title" className="font-display font-semibold text-2xl">How It Works</h2>
        <div className="prose space-y-6">
          <p>
            The bridge loads as a single <code>{'<script>'}</code> from jsDelivr. Once loaded, it exposes
            <code>window.pipilotBridge</code> and listens for commands on <code>window.postMessage</code>.
            Every command returns a Promise that resolves with structured data — no callbacks, no event listeners to manage.
          </p>
          <div className="bg-surface border border-border rounded-xl p-6 space-y-4">
            <h3 className="font-display font-medium text-foreground">Architecture</h3>
            <CodeBlock
              language="typescript"
              code={`// In the preview iframe (your running app)
<script src="https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js"></script>

// From PiPilot (parent window)
window.postMessage({
  type: 'PIPILOT:SNAPSHOT',
  payload: { selector: 'button.submit' }
}, '*')

// Response comes back via postMessage
window.addEventListener('message', (e) => {
  if (e.data.type === 'PIPILOT:SNAPSHOT:RESULT') {
    console.log(e.data.payload) // { ref: 'e12', role: 'button', name: 'Submit', ... }
  }
})`}
/>
          </div>
        </div>
      </section>

      {/* Command Overview */}
      <section aria-labelledby="commands-title" className="space-y-6">
        <h2 id="commands-title" className="font-display font-semibold text-2xl">Available Commands</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { name: 'SNAPSHOT', desc: 'Accessibility tree with stable refs', category: 'Inspect' },
            { name: 'INSPECT', desc: 'Element details at a point', category: 'Inspect' },
            { name: 'CLICK', desc: 'Real click with pointer sequence', category: 'Interact' },
            { name: 'FILL', desc: 'Native input setter (fires onChange)', category: 'Interact' },
            { name: 'HOVER', desc: 'Hover to reveal dropdowns/tooltips', category: 'Interact' },
            { name: 'SCROLL', desc: 'Scroll page or element', category: 'Interact' },
            { name: 'PRESS_KEY', desc: 'Dispatch keyboard events', category: 'Interact' },
            { name: 'WAIT_FOR', desc: 'Wait for element or text', category: 'Interact' },
            { name: 'EVALUATE', desc: 'Run JS in page context', category: 'Control' },
            { name: 'READ_NETWORK', desc: 'Fetch/XHR log capture', category: 'Debug' },
            { name: 'READ_STORAGE', desc: 'localStorage, sessionStorage, cookies', category: 'Debug' },
            { name: 'GET_CONSOLE_LOGS', desc: 'Console output + network', category: 'Debug' },
            { name: 'SCREENSHOT', desc: 'Viewport or full-page capture', category: 'Capture' },
            { name: 'READ_DOM', desc: 'Serialized HTML', category: 'Capture' },
            { name: 'PING', desc: 'Health check', category: 'System' },
          ].map((cmd) => (
            <Card key={cmd.name} className="text-center">
              <CardContent className="py-4">
                <code className="font-mono text-sm bg-surface-alt px-2 py-1 rounded">{cmd.name}</code>
                <Badge variant="outline" className="mt-2 text-xs">{cmd.category}</Badge>
                <p className="text-sm text-muted mt-2">{cmd.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center space-y-6 bg-surface border border-border rounded-2xl p-8 sm:p-12">
        <h2 className="font-display font-semibold text-2xl">Ready to Give PiPilot Eyes?</h2>
        <p className="text-muted max-w-xl mx-auto">
          Drop the script into your preview iframe and start sending commands. The bridge handles retries, timeouts, and serialization automatically.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" asChild>
            <Link to="/docs/getting-started">Read the Docs <ArrowRight className="ml-2" size={18} /></Link>
          </Button>
          <Button variant="accent" size="lg" asChild>
            <Link to="https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js" target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2" size={18} /> View Source on jsDelivr
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}