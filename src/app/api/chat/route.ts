import Groq from 'groq-sdk'
import { NextRequest, NextResponse } from 'next/server'
import { CHATBOT_SYSTEM_PROMPT } from '@/lib/data'

let _groq: Groq | null = null
function getGroq() {
  if (!_groq && process.env.GROQ_API_KEY) {
    _groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
  }
  return _groq
}

const NAV_SYSTEM_ADDENDUM = `

NAVIGATION CAPABILITY:
When the user asks to see, show, or navigate to a section of the portfolio, include a JSON action block at the END of your message in this exact format:
[NAV:sectionId]

Valid section IDs: hero, about, work, insights, contact
Also support: "resume" (opens PDF), "xai" or "xai-forensics" (scrolls to work), "projects" (same as work)

Examples:
- "show me your projects" → "Here are my projects! Each one tackles a different ML challenge." then [NAV:projects]
- "take me to experience" → "Let me show you where I've worked!" then [NAV:experience]
- "open resume" → "Opening the resume now!" then [NAV:resume]
- "show XAI work" → "Here's the XAI Forensics project — the core of my research work." then [NAV:projects]

Only add [NAV:...] when the user clearly wants to navigate. Normal questions get normal answers with no nav block.`

export async function POST(req: NextRequest) {
  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json({ error: 'Chat not configured' }, { status: 503 })
  }

  let body: { messages?: Array<{ role: 'user' | 'assistant'; content: string }> }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 })
  }

  const messages = body.messages
  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return NextResponse.json({ error: 'messages required' }, { status: 422 })
  }

  const lastMessage = messages[messages.length - 1]
  if (!lastMessage?.content || lastMessage.content.length > 500) {
    return NextResponse.json({ error: 'Message too long or empty' }, { status: 422 })
  }

  const MODELS = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'] as const

  for (const model of MODELS) {
    try {
      const completion = await getGroq()!.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: CHATBOT_SYSTEM_PROMPT + NAV_SYSTEM_ADDENDUM },
          ...messages.slice(-6),
        ],
        max_tokens: 300,
        temperature: 0.6,
      })

      const text = completion.choices[0]?.message?.content ?? ''

      const navMatch = text.match(/\[NAV:(\w[\w-]*)\]/)
      const reply = text.replace(/\[NAV:\w[\w-]*\]/g, '').trim()
      const action = navMatch
        ? { type: 'navigate' as const, target: navMatch[1] }
        : undefined

      return NextResponse.json({ reply, action })
    } catch (err) {
      console.error(`Chat API error (${model}):`, err)
      continue
    }
  }

  return NextResponse.json({ error: 'Failed to get response' }, { status: 500 })
}
