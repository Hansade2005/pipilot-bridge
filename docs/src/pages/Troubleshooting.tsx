import { Link } from 'react-router-dom'
import { ArrowRight, Check, X, AlertTriangle, Wifi, Terminal, Search, ExternalLink } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'
import { CodeBlock } from '../components/ui/CodeBlock'

const issues = [
  {
    symptom: 'Bridge not loading — "pipilotBridge is undefined"',
    causes: [
      'Script tag placed after app code that runs immediately',
      'CSP blocking script-src from cdn.jsdelivr.net',
      'Network error loading from jsDelivr',
      'Running on file:// protocol (no HTTP)',
    ],
    solutions: [
      'Move <script> to <head> before any app code',
      'Add "script-src https://cdn.jsdelivr.net" to CSP',
      'Check network tab for failed request; try local copy',
      'Serve via HTTP server (vite preview, http-server, etc.)',
    ],
  },
  {
    symptom: 'Commands timeout — no response received',
    causes: [
      'Bridge not fully initialized when command sent',
      'Cross-origin iframe without proper postMessage target',
      'Selector matches no element (ELEMENT_NOT_FOUND)',
      'Page is frozen or heavy JS blocking main thread',
    ],
    solutions: [
      'Wait for PIPILOT:READY event or ping before sending commands',
      'Ensure iframe.contentWindow.postMessage(target, "*") uses "*" for cross-origin',
      'Verify selector with INSPECT first; use WAIT_FOR for dynamic elements',
      'Increase timeout; check console for page errors',
    ],
  },
  {
    symptom: 'ELEMENT_NOT_FOUND for visible element',
    causes: [
      'Element inside Shadow DOM (bridge cannot pierce shadow boundary)',
      'Element in different iframe (nested iframes not supported)',
      'Selector syntax error or timing issue',
      'Element removed/re-rendered after snapshot',
    ],
    solutions: [
      'Use EVALUATE to query inside shadow root: document.querySelector("my-component").shadowRoot.querySelector("button")',
      'Target the correct iframe; bridge only works in the iframe it loads in',
      'Test selector in DevTools Console first: document.querySelector("...")',
      'Use WAIT_FOR with short interval before interacting',
    ],
  },
  {
    symptom: 'FILL does not trigger React onChange',
    causes: [
      'Input is controlled by React with value prop only (no onChange)',
      'Using custom input component that does not use native value setter',
      'React synthetic event system not receiving native event',
    ],
    solutions: [
      'Ensure input has onChange handler that updates state',
      'Use native <input> / <textarea> / <select> elements',
      'Bridge uses native value setter + input event dispatch — works with standard React patterns',
    ],
  },
  {
    symptom: 'SCREENSHOT returns blank or partial image',
    causes: [
      'Element not in viewport (use fullPage: true or scroll first)',
      'Canvas/WebGL content not captured (security restriction)',
      'Cross-origin iframe content blocked by browser',
      'Animation in progress during capture',
    ],
    solutions: [
      'Use SCROLL to bring element into view first',
      'Canvas/WebGL cannot be captured — known browser limitation',
      'Ensure iframe is same-origin or has proper CORS headers',
      'Add small delay with WAIT_FOR after animations complete',
    ],
  },
  {
    symptom: 'CSP errors in console',
    causes: [
      'script-src does not allow https://cdn.jsdelivr.net',
      'connect-src blocks postMessage (rare)',
      'frame-ancestors prevents embedding',
    ],
    solutions: [
      'Add to CSP: script-src https://cdn.jsdelivr.net; frame-ancestors https://pipilot.dev;',
      'For local dev: script-src \'unsafe-inline\' https://cdn.jsdelivr.net (not for production)',
      'Host bridge locally to avoid external script CSP issues',
    ],
  },
]

const faq = [
  {
    q: 'Can I use the bridge outside of PiPilot?',
    a: 'Yes! The bridge is a standalone script. Load it in any iframe and send commands via postMessage from the parent window. It has no dependency on PiPilot.',
  },
  {
    q: 'Does the bridge work with Shadow DOM?',
    a: 'The bridge runs in the light DOM of the page. It cannot directly query inside shadow roots. Use EVALUATE with shadowRoot.querySelector for shadow DOM access.',
  },
  {
    q: 'Can I run multiple commands in parallel?',
    a: 'Yes. Each command accepts an optional requestId. Send multiple commands with different requestIds and correlate responses by requestId.',
  },
  {
    q: 'What browsers are supported?',
    a: 'Modern browsers with postMessage, Promise, and MutationObserver support: Chrome 80+, Firefox 75+, Safari 14+, Edge 80+. No IE11 support.',
  },
  {
    q: 'How do I update to a new version?',
    a: 'The CDN URL without a version tag (@main) always serves the latest. For production, pin to a version tag (e.g., @v1.0.0) and update the tag when ready.',
  },
  {
    q: 'Is there a TypeScript definition file?',
    a: 'Yes, types are included in the source. For TypeScript projects, install the types package or reference the JSDoc types in the source.',
  },
  {
    q: 'Can the bridge capture WebGL/Canvas content?',
    a: 'No. Browser screenshot APIs cannot capture WebGL or Canvas content due to security restrictions. This is a browser limitation, not a bridge limitation.',
  },
  {
    q: 'How do I report a bug or request a feature?',
    a: 'Open an issue on GitHub: https://github.com/Hansade2005/pipilot-bridge/issues. Include browser version, bridge version, and a minimal reproduction.',
  },
]

export default function Troubleshooting() {
  return (
    <div className="prose space-y-12 max-w-4xl">
      <header className="space-y-4">
        <nav className="flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <span aria-current="page">Troubleshooting</span>
        </nav>
        <h1 className="font-display font-bold text-4xl">Troubleshooting</h1>
        <p className="text-lg text-muted">
          Common issues, causes, and solutions. If your problem isn't here, check the <a href="https://github.com/Hansade2005/pipilot-bridge/issues" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GitHub issues</a>.
        </p>
      </header>

      {/* Quick Diagnostics */}
      <section aria-labelledby="diag-title" className="space-y-4">
        <h2 id="diag-title" className="font-display font-semibold text-2xl">Quick Diagnostics</h2>
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Terminal className="w-5 h-5" /> Console Check</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <CodeBlock language="javascript" code={`// In preview iframe console
window.pipilotBridge?.ping()
window.PIPILOT_BRIDGE_DEBUG = true`} showLineNumbers={false} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Wifi className="w-5 h-5" /> Network Check</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <CodeBlock language="bash" code={`# Check if bridge loads
curl -I https://cdn.jsdelivr.net/gh/Hansade2005/pipilot-bridge@main/pipilot-bridge.js`} showLineNumbers={false} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Search className="w-5 h-5" /> Selector Test</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <CodeBlock language="javascript" code={`// In preview iframe console
document.querySelector('your-selector')
// Returns null if not found`} showLineNumbers={false} />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Common Issues */}
      <section aria-labelledby="issues-title" className="space-y-4">
        <h2 id="issues-title" className="font-display font-semibold text-2xl">Common Issues</h2>
        <div className="space-y-6">
          {issues.map((issue, i) => (
            <Card key={i} className="border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertTriangle className="w-5 h-5 text-accent" />
                  {issue.symptom}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <X className="w-4 h-4 text-red-500" /> Possible Causes
                    </h4>
                    <ul className="space-y-1 text-sm text-muted">
                      {issue.causes.map((cause, ci) => (
                        <li key={ci} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0 mt-2" />
                          {cause}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <Check className="w-4 h-4 text-accent" /> Solutions
                    </h4>
                    <ul className="space-y-1 text-sm text-muted">
                      {issue.solutions.map((solution, si) => (
                        <li key={si} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0 mt-2" />
                          {solution}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="space-y-4">
        <h2 id="faq-title" className="font-display font-semibold text-2xl">FAQ</h2>
        <div className="space-y-3">
          {faq.map((item, i) => (
            <Card key={i}>
              <CardContent className="py-4">
                <p className="font-medium text-foreground">{item.q}</p>
                <p className="text-sm text-muted mt-1">{item.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Debug Checklist */}
      <section aria-labelledby="checklist-title" className="space-y-4">
        <h2 id="checklist-title" className="font-display font-semibold text-2xl">Pre-Report Checklist</h2>
        <p className="text-muted">Before opening an issue, verify:</p>
        <Card>
          <CardContent className="space-y-2">
            {[
              'Bridge script loads without network errors (check Network tab)',
              'PIPILOT:READY event fires or ping returns "pong"',
              'Commands use correct type format: PIPILOT:COMMAND_NAME',
              'requestId is included for response correlation',
              'Timeout is sufficient for the operation (default 30s)',
              'Selector works in DevTools Console: document.querySelector("...")',
              'Iframe is same-origin or cross-origin with postMessage target "*"',
              'CSP allows script-src https://cdn.jsdelivr.net',
              'Page is served over HTTP/HTTPS (not file://)',
              'Browser is supported (see FAQ)',
            ].map((item, i) => (
              <label key={i} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-border text-primary focus:ring-primary" />
                <span className="text-sm text-foreground">{item}</span>
              </label>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Getting Help */}
      <section aria-labelledby="help-title" className="space-y-4">
        <h2 id="help-title" className="font-display font-semibold text-2xl">Still Stuck?</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="group hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub Issues
              </CardTitle>
              <CardDescription>Bug reports, feature requests, discussions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link to="https://github.com/Hansade2005/pipilot-bridge/issues" target="_blank" rel="noopener noreferrer">
                  Open Issue <ArrowRight className="ml-2" size={16} /></Link>
              </Button>
            </CardContent>
          </Card>
          <Card className="group hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="w-5 h-5" /> PiPilot Discord
              </CardTitle>
              <CardDescription>Community help and announcements</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" asChild className="w-full justify-start">
                <Link to="https://discord.gg/pipilot" target="_blank" rel="noopener noreferrer">
                  Join Discord <ArrowRight className="ml-2" size={16} /></Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}