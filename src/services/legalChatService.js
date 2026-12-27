const CLIENT_TIMEOUT_MS = 13000

const LOCAL_KNOWLEDGE_BASE = [
  {
    keywords: ['property', 'title', 'due diligence', '7/12', 'ferfar', 'encumbrance', 'search', '30 year', 'land', 'plot', 'flat', 'registry', 'jameen', 'dp plan', 'zoning', 'pcmc', 'hinjewadi', 'wakad', 'baner', 'kharadi'],
    replies: [
      `Pune aur PCMC mein hum 5–7 working days mein detailed Property Title Search & Due Diligence Report (35+ checks) dete hain:\n• **Title & Chain Audit:** 30+ year ownership chain, 7/12 / Property Card, EC aur litigation check.\n• **Project & Zoning:** Sanctioned plans, promoter track record, DP zoning aur agreement review.\n\nProperty flat, plot ya resale hai?`,
      `Adv. Vivek Wankhade provides a 35+ point Property Due Diligence Report across Pune & PCMC covering 30+ year title chain, 7/12 extracts, DP zoning, and promoter litigation, delivered in 5–7 days. Are you verifying a flat, resale unit, or plot?`,
    ],
  },
  {
    keywords: ['document', 'paper', 'checklist', 'mother deed', 'index ii', 'tax receipt', 'na order'],
    replies: [
      `Title search ke liye generally yeh documents lagte hain:\n• Current & previous Sale Deeds / Mother Deed\n• 7/12 Extract, Property Card & Mutation (Ferfar)\n• Encumbrance / Index II, Tax receipts, NA order & Sanctioned Plan.\n\nAapke paas inme se kaunse papers available hain?`,
      `Typically we review the Sale Deed, chain/Mother Deed, 7/12 or Property Card, mutation records, Encumbrance/Index II, tax receipts, and sanctioned plans/NA orders. Which property type are you checking?`,
    ],
  },
  {
    keywords: ['rera', 'maharera', 'builder', 'delay', 'possession', 'refund', 'developer', 'project', 'form m', 'form n', 'carpet area', 'conveyance', 'defect', 'section 18', 'section 12', 'section 14'],
    replies: [
      `MahaRERA mein hum 9 major grounds handle karte hain—possession delay (Sec 18), false promises (Sec 12), 5-year defect liability (Sec 14(3)), carpet area mismatch aur society conveyance.\n• **Form M:** RERA Authority ke samne possession/interest ke liye.\n• **Form N:** Adjudicating Officer ke samne compensation ke liye.\n\nAapka builder kis stage par delay kar raha hai?`,
      `Under MahaRERA, Adv. Vivek Wankhade handles possession delay refunds/interest (Sec 18), misleading ads (Sec 12), structural defects (Sec 14(3)), unauthorized plan changes, and Conveyance Deed delays via **Form M** and **Form N** filings. What issue are you facing?`,
    ],
  },
  {
    keywords: ['bail', 'anticipatory', 'fir', 'arrest', 'criminal', 'police', '138', 'cheque', 'bns', 'crpc', 'session court', 'quashing'],
    replies: [
      `Criminal aur bail matters mein quick action zaroori hota hai. Adv. Vivek Wankhade Session Court Pune mein regular bail, anticipatory bail, FIR quashing aur Sec 138 cheque bounce cases dekhte hain. Urgent matter ho toh +91 74997 68417 par call karein.`,
      `For anticipatory bail, regular bail, or Section 138 cheque bounce matters at Session Court Pune, timely filing is critical. Has an FIR or legal notice already been issued, or are you seeking preventive legal advice?`,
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
    keywords: ['rent', 'lease', 'agreement', 'notary', 'affidavit', 'sale deed', 'gift deed', 'will', 'poa', 'power of attorney', 'drafting'],
    replies: [
      `Hum Registered Rent Agreement, Agreement to Sale, Sale Deed, Affidavits, Notary aur Power of Attorney drafting ke saath Pune Sub-Registrar registration bhi karwate hain. Aapko kaunsa document chahiye?`,
      `Our documentation desk manages drafting, stamp duty, e-filing, and Sub-Registrar registration for rent agreements, sale deeds, affidavits, wills, and POAs in Pune. Which document do you need?`,
    ],
  },
  {
    keywords: ['company', 'llp', 'society', 'housing', 'trust', 'ngo', 'opc', 'partnership', 'incorporation', 'registration'],
    replies: [
      `Hum Pvt Ltd, LLP, OPC ke saath Co-operative Housing Society aur Charitable Trust registration aur bye-laws drafting bhi karte hain. Aap kis entity ke liye inquiry kar rahe hain?`,
      `From Pvt Ltd and LLP incorporation to Co-operative Housing Society and Trust registrations, Adv. Vivek Wankhade's chamber handles end-to-end filings. What entity are you setting up?`,
    ],
  },
  {
    keywords: ['civil', 'litigation', 'suit', 'injunction', 'stay', 'recovery', 'contract', 'partition', 'consumer', 'dispute', 'court', 'advocate', 'lawyer', 'kanoon', 'legal'],
    replies: [
      `Adv. Vivek Wankhade District & Session Court Pune mein property due diligence, MahaRERA, civil suits, stay/injunction orders, criminal defence aur documentation dekhte hain. Apna matter thoda detail mein batayein.`,
      `At District & Session Court Pune, Adv. Vivek Wankhade handles property due diligence, MahaRERA, civil litigation, criminal defence, cyber law, and legal documentation. Share a brief summary of your issue.`,
    ],
  },
  {
    keywords: ['contact', 'phone', 'number', 'address', 'office', 'fee', 'fees', 'appointment', 'book', 'consult', 'location', 'time', 'vivek', 'wankhade', 'home solutions', 'email', 'callback'],
    replies: [
      `Aap kisi bhi service page par "Fill Callback Form" button se direct WhatsApp inquiry bhej sakte hain, ya seedhe +91 74997 68417 par call/WhatsApp kar sakte hain. Email: advvivekwankhade@gmail.com.`,
      `You can reach Adv. Vivek Wankhade at +91 74997 68417 (Call/WhatsApp), email advvivekwankhade@gmail.com, or click "Fill Callback Form" on any service page. Chamber: District & Session Court, Shivajinagar, Pune.`,
    ],
  },
  {
    keywords: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening', 'hii'],
    replies: [
      `Namaste! Main Adv. Vivek Wankhade ke Legal Home Solutions desk se baat kar raha hoon. Property due diligence, MahaRERA, bail ya kisi aur legal matter mein help chahiye?`,
      `Hello! Welcome to Adv. Vivek Wankhade's chamber desk. Ask me anything about Property Title Search, MahaRERA, court litigation, or legal documentation.`,
    ],
  },
]

const OFF_TOPIC_REFUSALS = [
  `Haha, iske baare mein toh mujhe idea nahi hai—yahan hum sirf Adv. Vivek Wankhade ke legal, court aur property-related kaam hi dekhte hain. Koi legal sawal ho toh zaroor poochein!`,
  `I can only assist with legal matters and services at Adv. Vivek Wankhade's chamber (Legal Home Solutions). Let me know if you have any property, court, RERA, or documentation question!`,
  `Is topic par main help nahi kar paunga kyunki main sirf legal consultations aur kanooni sawalon ke liye hoon. Property verification, court case ya document se juda koi sawal ho toh batayein.`,
]

function pickVaried(list, seedStr) {
  const idx = (Date.now() + seedStr.length) % list.length
  return list[idx]
}

function matchesKeyword(lowerText, kw) {
  if (kw.includes(' ') || kw.includes('/')) {
    return lowerText.includes(kw)
  }
  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`\\b${escaped}\\b`, 'i').test(lowerText)
}

export function getLocalLegalReply(userMessage) {
  const lower = String(userMessage ?? '').toLowerCase().trim()
  let bestMatch = null
  let bestScore = 0

  for (const entry of LOCAL_KNOWLEDGE_BASE) {
    let score = 0
    for (const kw of entry.keywords) {
      if (matchesKeyword(lower, kw)) score += kw.length > 5 ? 2 : 1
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
