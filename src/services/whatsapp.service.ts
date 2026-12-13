import axios from 'axios'
import { env } from '../config/env'

const WHATSAPP_API_URL = `https://graph.facebook.com/v22.0/${env.WHATSAPP_PHONE_NUMBER_ID}/messages`

export const sendMessage = async (payload: any) => {
  return axios.post(WHATSAPP_API_URL, payload, {
    headers: {
      Authorization: `Bearer ${env.WHATSAPP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
  })
}
