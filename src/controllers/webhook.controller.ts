import { Request, Response } from 'express'
import { sendMessage } from '../services/whatsapp.service'

export const verifyWebhook = (req: Request, res: Response) => {
  const VERIFY_TOKEN = process.env.WEBHOOK_VERIFY_TOKEN?.trim()

  const mode = req.query['hub.mode'] as string
  const token = req.query['hub.verify_token'] as string
  const challenge = req.query['hub.challenge'] as string

  console.log('🔍 Webhook verification request:')
  console.log('  Mode:', mode)
  console.log('  Token received:', token)
  console.log('  Token expected:', VERIFY_TOKEN)
  console.log('  Challenge:', challenge)

  if (!VERIFY_TOKEN) {
    console.log('⚠️  WEBHOOK_VERIFY_TOKEN is NOT set in environment variables')
  }

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('✅ Webhook verified successfully!')
    return res.status(200).send(challenge)
  }

  console.log('❌ Webhook verification failed')
  return res.sendStatus(403)
}


export const handleWebhook = async (req: Request, res: Response) => {
  try {
    const entry = req.body.entry?.[0]
    const change = entry?.changes?.[0]
    const value = change?.value
    const message = value?.messages?.[0]

    console.log('📩 Incoming webhook:', JSON.stringify(message, null, 2))

    // ✅ Only reply if text message exists
    if (message?.text?.body) {
      await sendMessage({
        messaging_product: 'whatsapp',
        to: message.from,
        type: 'text',
        text: {
          body: 'Hi 👋 I received your message',
        },
      })

      console.log('✅ Auto-reply sent')
    }

    res.sendStatus(200)
  } catch (error) {
    console.error('❌ Webhook error:', error)
    res.sendStatus(500)
  }
}
