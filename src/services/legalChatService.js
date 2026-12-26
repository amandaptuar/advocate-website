const CLIENT_TIMEOUT_MS = 13000

const LOCAL_KNOWLEDGE_BASE = [
  {
    keywords: ['property', 'title', 'due diligence', '7/12', 'ferfar', 'encumbrance', 'search', '30 year', 'land', 'plot', 'flat', 'registry', 'jameen'],
    replies: [
      `Property lene se pehle 30-year title search zaroori hota hai. Hum Pune aur baaki major cities mein Index II, 7/12 extract, ferfar, aur encumbrance verify karke bank-accepted report dete hain. Property kis area mein hai?`,
      `Adv. Viveak Wankhade's chamber conducts a 30+ year title chain check covering Index II, 7/12 extracts, encumbrance certificates, and pending litigation across Pune and major Indian cities. Are you checking a flat, plot, or land?`,
    ],
  },
  {
    keywords: ['rera', 'maharera', 'builder', 'delay', 'possession', 'refund', 'developer', 'project'],
    replies: [
      `MahaRERA mein agar builder possession delay kar raha hai, toh aap interest, compensation ya refund ke liye complaint file kar sakte hain. Kya aapka RERA agreement register ho chuka hai?`,
      `We represent homebuyers and developers before MahaRERA for delayed possession compensation, refunds, and project compliance. What stage is your project currently stuck at?`,
    ],
  },
  {
    keywords: ['bail', 'anticipatory', 'fir', 'arrest', 'criminal', 'police', '138', 'cheque', 'bns', 'crpc', 'session court', 'quashing'],
    replies: [
      `Criminal aur bail matters mein quick action zaroori hota hai. Adv. Viveak Wankhade Session Court Pune mein regular bail, anticipatory bail, FIR quashing aur Sec 138 cheque bounce cases dekhte hain. Urgent matter ho toh +91 74997 68417 par call karein.`,
      `For anticipatory bail, regular bail, or Section 138 cheque bounce matters at Session Court Pune, timely filing is critical. Has an FIR or legal notice already been issued?`,
    ],
  },
  {
    keywords: ['cyber', 'upi', 'fraud', 'scam', 'hack', 'bank', 'online', 'phishing', 'identity', 'defamation', 'it act', 'account freeze'],
    replies: [
      `Online fraud ya bank account freeze ke case mein transaction IDs aur chats save rakhein. Hum Cyber Cell complaint aur bank unfreeze ke legal remedies mein help karte hain—kya transaction abhi recently hua hai?`,
      `We handle UPI/banking fraud, account freezes, cyberstalking, and IT Act complaints with Cyber Cell representation. Keep your transaction screenshots safe and share briefly what happened.`,
    ],
  },
  {
    keywords: ['divorce', 'family', 'custody', 'maintenance', '125', 'domestic violence', 'dowry', 'marriage', 'matrimonial', 'alimony'],
    replies: [
      `Family matters hum poori privacy ke saath handle karte hain—mutual consent divorce, child custody, ya Sec 125 maintenance. Confidential consultation ke liye aap +91 74997 68417 par contact kar sakte hain.`,
      `We handle mutual and contested divorce, child custody, maintenance claims, and domestic violence matters with complete discretion. How may our chamber assist you?`,
    ],
  },
  {
    keywords: ['rent', 'lease', 'agreement', 'notary', 'affidavit', 'sale deed', 'gift deed', 'will', 'poa', 'power of attorney', 'drafting', 'document'],
    replies: [
      `Hum Registered Rent Agreement, Agreement to Sale, Sale Deed, Affidavits, Notary aur Power of Attorney drafting ke saath Pune Sub-Registrar registration bhi karwate hain. Aapko kaunsa document chahiye?`,
      `Our documentation desk manages drafting, stamp duty, e-filing, and Sub-Registrar registration for rent agreements, sale deeds, affidavits, wills, and POAs in Pune. Which document do you need?`,
    ],
  },
  {
    keywords: ['company', 'llp', 'society', 'housing', 'trust', 'ngo', 'opc', 'partnership', 'incorporation', 'registration'],
    replies: [
      `Hum Pvt Ltd, LLP, OPC ke saath Co-operative Housing Society aur Charitable Trust registration aur bye-laws drafting bhi karte hain. Aap kis entity ke liye inquiry kar rahe hain?`,
      `From Pvt Ltd and LLP incorporation to Co-operative Housing Society and Trust registrations, Adv. Viveak Wankhade's chamber handles end-to-end filings. What entity are you setting up?`,
    ],
  },
  {
    keywords: ['civil', 'litigation', 'suit', 'injunction', 'stay', 'recovery', 'contract', 'partition', 'consumer', 'dispute', 'court', 'advocate', 'lawyer', 'kanoon', 'legal'],
    replies: [
      `Adv. Viveak Wankhade District & Session Court Pune mein civil suits, stay/injunction orders, property disputes, MahaRERA aur cyber matters dekhte hain. Apna matter thoda detail mein batayein.`,
      `At District & Session Court Pune, Adv. Viveak Wankhade handles civil suits, injunctions, property disputes, criminal defence, RERA, and legal documentation. Share a brief summary of your issue.`,
    ],
  },
  {
    keywords: ['contact', 'phone', 'number', 'address', 'office', 'fee', 'fees', 'appointment', 'book', 'consult', 'location', 'time', 'viveak', 'wankhade', 'home solutions'],
    replies: [
      `Aap Adv. Viveak Wankhade se District & Session Court, Shivajinagar, Pune mein mil sakte hain, ya +91 74997 68417 par call/WhatsApp karke consultation book kar sakte hain.`,
      `You can reach Adv. Viveak Wankhade at +91 74997 68417 (Call/WhatsApp) or adv.viveakwankhade@gmail.com. Chamber: District & Session Court, Shivajinagar, Pune.`,
    ],
  },
  {
    keywords: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening', 'hii'],
    replies: [
      `Namaste! Main Adv. Viveak Wankhade ke Legal Home Solutions desk se baat kar raha hoon. Bataiye, aaj kis legal ya property matter mein help chahiye?`,
      `Hello! Welcome to Adv. Viveak Wankhade's chamber desk. Feel free to ask any legal, property, RERA, or documentation question.`,
    ],
  },
]

const OFF_TOPIC_REFUSALS = [
  `Haha, iske baare mein toh mujhe idea nahi hai—yahan hum sirf Adv. Viveak Wankhade ke legal, court aur property-related kaam hi dekhte hain. Koi legal sawal ho toh zaroor poochein!`,
  `I can only assist with legal matters and services at Adv. Viveak Wankhade's chamber (Legal Home Solutions). Let me know if you have any property, court, RERA, or documentation question!`,
  `Is topic par main help nahi kar paunga kyunki main sirf legal consultations aur kanooni sawalon ke liye hoon. Property verification, court case ya document se juda koi sawal ho toh batayein.`,
]

function pickVaried(list, seedStr) {
  const idx = (Date.now() + seedStr.length) % list.length
  return list[idx]
}

export function getLocalLegalReply(userMessage) {
  const lower = String(userMessage ?? '').toLowerCase().trim()
  let bestMatch = null
  let bestScore = 0

  for (const entry of LOCAL_KNOWLEDGE_BASE) {
    let score = 0
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) score += kw.length > 5 ? 2 : 1
    }
    if (score > bestScore) {
      bestScore = score
      bestMatch = entry.replies
    }
  }

  if (bestMatch) return pickVaried(bestMatch, lower)
  return pickVaried(OFF_TOPIC_REFUSALS, lower)
}

export async function askAdvocateAssistant(history, userMessage) {
  const cleanMsg = String(userMessage ?? '').trim().slice(0, 500)
  if (!cleanMsg) {
    return { text: getLocalLegalReply('hello'), source: 'chamber-desk' }
  }

  const sanitizedHistory = Array.isArray(history)
    ? history
        .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string')
        .slice(-10)
        .map((m) => ({ role: m.role, text: m.text.slice(0, 1200) }))
    : []

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), CLIENT_TIMEOUT_MS)

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        history: sanitizedHistory,
        message: cleanMsg,
      }),
      signal: controller.signal,
    })

    if (response.ok) {
      const data = await response.json()
      if (typeof data?.text === 'string' && data.text.trim()) {
        return { text: data.text.trim(), source: data.source || 'chamber-live' }
      }
    }
  } catch {
    // Graceful fallback to local chamber knowledge engine when /api/chat is unreachable or times out
  } finally {
    clearTimeout(timer)
  }

  return {
    text: getLocalLegalReply(cleanMsg),
    source: 'chamber-desk',
  }
}
