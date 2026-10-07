import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/Card'
import { CodeBlock } from '../components/ui/CodeBlock'

const examples = [
  {
    title: 'Wait for a button to appear after API call',
    description: 'Use WAIT_FOR to wait for a button that appears after data loads, then click it.',
    commands: [
      { type: 'WAIT_FOR', payload: { selector: 'button.submit-form', timeout: 10000 } },
      { type: 'CLICK', payload: { selector: 'button.submit-form' } },
    ],
    code: `// Wait up to 10 seconds for the submit button to appear
await sendCommand(iframe, {
  type: 'WAIT_FOR',
  payload: { selector: 'button.submit-form', timeout: 10000 }
})

// Then click it
await sendCommand(iframe, {
  type: 'CLICK',
  payload: { selector: 'button.submit-form' }
})`,
  },
  {
    title: 'Fill a form and submit',
    description: 'Fill out each field in a form, then submit.',
    commands: [
      { type: 'FILL', payload: { selector: 'input[name="email"]', value: 'user@example.com' } },
      { type: 'FILL', payload: { selector: 'input[name="password"]', value: 'secret123' } },
      { type: 'CLICK', payload: { selector: 'button[type="submit"]' } },
    ],
    code: `// Fill email
await sendCommand(iframe, {
  type: 'FILL',
  payload: { selector: 'input[name="email"]', value: 'user@example.com' }
})

// Fill password
await sendCommand(iframe, {
  type: 'FILL',
  payload: { selector: 'input[name="password"]', value: 'secret123' }
})

// Submit
await sendCommand(iframe, {
  type: 'CLICK',
  payload: { selector: 'button[type="submit"]' }
})`,
  },
  {
    title: 'Capture console logs after an action',
    description: 'Perform an action, then read the console logs to see what happened.',
    commands: [
      { type: 'CLICK', payload: { selector: 'button.load-data' } },
      { type: 'GET_CONSOLE_LOGS', payload: { level: ['log', 'error', 'warn'], limit: 50 } },
    ],
    code: `// Click the load data button
await sendCommand(iframe, {
  type: 'CLICK',
  payload: { selector: 'button.load-data' }
})

// Get console logs from the last few seconds
const logs = await sendCommand(iframe, {
  type: 'GET_CONSOLE_LOGS',
  payload: { level: ['log', 'error', 'warn'], limit: 50 }
})

console.log('Captured logs:', logs)`,
  },
  {
    title: 'Take a screenshot of a specific element',
    description: 'Screenshot just the modal dialog after it opens.',
    commands: [
      { type: 'CLICK', payload: { selector: 'button.open-modal' } },
      { type: 'WAIT_FOR', payload: { selector: 'div[role="dialog"]', timeout: 5000 } },
      { type: 'SCREENSHOT', payload: { selector: 'div[role="dialog"]', fullPage: false } },
    ],
    code: `// Open the modal
await sendCommand(iframe, {
  type: 'CLICK',
  payload: { selector: 'button.open-modal' }
})

// Wait for it to appear
await sendCommand(iframe, {
  type: 'WAIT_FOR',
  payload: { selector: 'div[role="dialog"]', timeout: 5000 }
})

// Screenshot just the dialog
const screenshot = await sendCommand(iframe, {
  type: 'SCREENSHOT',
  payload: { selector: 'div[role="dialog"]', fullPage: false }
})

// screenshot.dataUrl contains the base64 PNG
document.getElementById('preview').src = screenshot.dataUrl`,
  },
  {
    title: 'Inspect an element to get its computed styles',
    description: 'Get the actual computed CSS values of an element.',
    commands: [
      { type: 'INSPECT', payload: { selector: 'h1.title' } },
    ],
    code: `const element = await sendCommand(iframe, {
  type: 'INSPECT',
  payload: { selector: 'h1.title' }
})

console.log('Font size:', element.computedStyle['font-size'])
console.log('Color:', element.computedStyle['color'])
console.log('Padding:', element.computedStyle['padding'])`,
  },
  {
    title: 'Read localStorage to check user preferences',
    description: 'See what preferences the user has saved.',
    commands: [
      { type: 'READ_STORAGE', payload: { types: ['localStorage'], keys: ['theme', 'sidebarCollapsed'] } },
    ],
    code: `const storage = await sendCommand(iframe, {
  type: 'READ_STORAGE',
  payload: { types: ['localStorage'], keys: ['theme', 'sidebarCollapsed'] }
})

console.log('Theme:', storage.localStorage.theme)
console.log('Sidebar collapsed:', storage.localStorage.sidebarCollapsed)`,
  },
  {
    title: 'Evaluate React state (for debugging only)',
    description: 'Access React internals via evaluate — only for debugging, not production.',
    commands: [
      { type: 'EVALUATE', payload: { expression: '(function() { return window.__REACT_DEVTOOLS_GLOBAL_HOOK__ ? Object.values(window.__REACT_DEVTOOLS_GLOBAL_HOOK__.renderers)[0] : null; })()' } },
    ],
    code: `// Only works if React DevTools is installed and you're in development
const renderer = await sendCommand(iframe, {
  type: 'EVALUATE',
  payload: { expression: '(function() { return window.__REACT_DEVTOOLS_GLOBAL_HOOK__ ? Object.values(window.__REACT_DEVTOOLS_GLOBAL_HOOK__.renderers)[0] : null; })()' }
})

if (renderer) {
  // Fiber root is available
  const fiberRoot = renderer._internalRoot?.current
  console.log('Fiber root:', fiberRoot)
}`,
  },
  {
    title: 'Monitor network requests for API calls',
    description: 'Capture all network requests and filter for API calls.',
    commands: [
      { type: 'CLICK', payload: { selector: 'button.fetch-user' } },
      { type: 'READ_NETWORK', payload: { filter: { url: '/api/user', method: 'GET' }, limit: 10 } },
    ],
    code: `// Trigger the fetch
await sendCommand(iframe, {
  type: 'CLICK',
  payload: { selector: 'button.fetch-user' }
})

// Get the network requests
const network = await sendCommand(iframe, {
  type: 'READ_NETWORK',
  payload: { filter: { url: '/api/user', method: 'GET' }, limit: 10 }
})

if (network.requests.length > 0) {
  const request = network.requests[0]
  console.log('Status:', request.status)
  console.log('Response:', request.response)
}`,
  },
]

export default function Examples() {
  return (
    <div className="prose space-y-12 max-w-4xl">
      <header className="space-y-4">
        <nav className="flex items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <span aria-current="page">Examples</span>
        </nav>
        <h1 className="font-display font-bold text-4xl">Examples</h1>
        <p className="text-lg text-muted">
          Real-world usage patterns and recipes for common tasks with the pipilot-bridge.
        </p>
      </header>

      <div className="space-y-8">
        {examples.map((example, i) => (
          <Card key={i} className="group hover:border-primary transition-colors">
            <CardHeader>
              <CardTitle className="text-lg font-display font-semibold">{example.title}</CardTitle>
              <CardDescription className="text-muted mt-1">{example.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <CodeBlock language="typescript" code={example.code} />
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-4">
                <Button variant="ghost" asChild size="sm">
                  <Link to="/docs/api">API Reference <ArrowRight className="ml-2" size={14} /></Link>
                </Button>
                <Button variant="outline" asChild size="sm">
                  <Link to="/docs/events">Event System <ArrowRight className="ml-2" size={14} /></Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}