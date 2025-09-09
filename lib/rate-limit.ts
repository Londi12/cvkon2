import { NextRequest } from 'next/server'

const rateLimitMap = new Map()

export default function rateLimit(request: NextRequest) {
  const ip = request.ip ?? '127.0.0.1'
  const limit = 10 // requests per minute
  const windowMs = 60 * 1000 // 1 minute

  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, {
      count: 0,
      lastReset: Date.now(),
    })
  }

  const ipData = rateLimitMap.get(ip)

  if (Date.now() - ipData.lastReset > windowMs) {
    ipData.count = 0
    ipData.lastReset = Date.now()
  }

  if (ipData.count >= limit) {
    return false
  }

  ipData.count += 1
  return true
}