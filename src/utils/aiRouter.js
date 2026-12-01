export function analyzeVoiceQuery(rawText, lang = 'en') {
  const q = rawText.trim().toLowerCase();

  // Critical or ambiguous cases trigger automatic human handoff
  if (
    q.includes('chest pain') ||
    q.includes('snake') ||
    q.includes('breathing') ||
    q.includes('infant') ||
    q.includes('baby') ||
    q.includes('सीने में दर्द') ||
    q.includes('सांस') ||
    q.includes('बच्चे') ||
    q.includes('बाळ')
  ) {
    return {
      domain: 'Health',
      confidence: 44,
      needsHandoff: true,
      expertRole: 'PHC Medical Officer / 108 Triage',
      reason: 'High-risk symptom keywords detected — immediate human clinical escalation.',
      reply:
        lang === 'hi'
          ? 'यह गंभीर स्वास्थ्य लक्षण हो सकता है। मैंने आपका मामला तुरंत PHC डॉक्टर और 108 सहायता कतार में भेज दिया है। तब तक मरीज़ को शांत लिटाएं।'
          : lang === 'mr'
          ? 'हे गंभीर आरोग्य लक्षण असू शकते. मी तुमची तक्रार तातडीने PHC डॉक्टर आणि मानवी मदत रांगेत पाठवली आहे.'
          : 'This may need urgent clinical care. I have automatically escalated your case to the PHC Medical Officer in the Human Handoff Queue.',
    };
  }

  if (q.includes('fever') || q.includes('bukhar') || q.includes('बुखार') || q.includes('ताप') || q.includes('cough')) {
    return {
      domain: 'Health',
      confidence: 86,
      needsHandoff: false,
      expertRole: 'ASHA Worker',
      reason: 'Standard adult mild fever guidance.',
      reply:
        lang === 'hi'
          ? 'सामान्य बुखार के लिए पर्याप्त पानी/ORS पिएं और आराम करें। यदि तापमान 102°F से अधिक हो या 2 दिन से ज़्यादा रहे, तो रामपुर PHC में जांच कराएं।'
          : lang === 'mr'
          ? 'साध्या तापासाठी भरपूर पाणी/ORS घ्या आणि विश्रांती घ्या. ताप 102°F पेक्षा जास्त असल्यास रामपूर PHC ला भेट द्या.'
          : 'For mild fever, stay hydrated with clean water or ORS and rest. Visit Rampur PHC if fever exceeds 102°F or lasts beyond 48 hours.',
    };
  }

  if (q.includes('wheat') || q.includes('mandi') || q.includes('price') || q.includes('गेहूं') || q.includes('भाव') || q.includes('गहू')) {
    return {
      domain: 'Farming',
      confidence: 94,
      needsHandoff: false,
      expertRole: 'KVK Agronomist',
      reason: 'Live Mandi lookup matched.',
      reply:
        lang === 'hi'
          ? 'सीतापुर कृषि मंडी में आज शरबती गेहूं का मॉडल भाव ₹2,460 प्रति क्विंटल है (न्यूनतम ₹2,320 – अधिकतम ₹2,580)।'
          : lang === 'mr'
          ? 'सीतापूर कृषी मंडीमध्ये आज शरबती गव्हाचा सरासरी भाव ₹2,460 प्रति क्विंटल आहे.'
          : 'Today at Sitapur Krishi Mandi, Sharbati Wheat modal price is ₹2,460/quintal (range ₹2,320 – ₹2,580, +3.2%).',
    };
  }

  if (q.includes('water') || q.includes('pump') || q.includes('tds') || q.includes('पानी') || q.includes('पाणी') || q.includes('हैंडपंप')) {
    return {
      domain: 'Water',
      confidence: 88,
      needsHandoff: false,
      expertRole: 'Jal Jeevan Technician',
      reason: 'Matched village water quality telemetry.',
      reply:
        lang === 'hi'
          ? 'रामपुर हैंडपंप #1 सुरक्षित है (TDS 240 ppm), लेकिन सीतापुर हैंडपंप #4 का पानी गंदला (TDS 690 ppm) है — पीने से पहले उबालें।'
          : lang === 'mr'
          ? 'रामपूर हातपंप #1 सुरक्षित आहे (TDS 240 ppm), पण सीतापूर हातपंप #4 चे पाणी अशुद्ध आढळले आहे — उकळून प्या.'
          : 'Rampur Handpump #1 is Safe (TDS 240 ppm). Note: Sitapur Handpump #4 is currently flagged Unsafe (TDS 690 ppm, high turbidity) — boil water or use Tank #1.',
    };
  }

  if (q.includes('interest') || q.includes('math') || q.includes('drip') || q.includes('upi') || q.includes('गणित') || q.includes('ब्याज')) {
    return {
      domain: 'Education',
      confidence: 92,
      needsHandoff: false,
      expertRole: 'School Mentor',
      reason: 'Matched curriculum lesson.',
      reply:
        lang === 'hi'
          ? 'सरल ब्याज (Simple Interest) = (मूलधन × दर × समय) / 100। ₹5,000 पर 8% वार्षिक दर से 1 वर्ष का ब्याज ₹400 होगा।'
          : lang === 'mr'
          ? 'सरळव्याज = (मुद्दल × दर × काळ) / 100. ₹5,000 वर 8% दराने 1 वर्षाचे व्याज ₹400 होईल.'
          : 'Simple Interest = (Principal × Rate × Time) / 100. On a ₹5,000 loan at 8% per year for 1 year, interest is ₹400.',
    };
  }

  if (q.includes('scheme') || q.includes('pm-kisan') || q.includes('ayushman') || q.includes('योजना')) {
    return {
      domain: 'Schemes',
      confidence: 85,
      needsHandoff: false,
      expertRole: 'Gram Rozgar Sevak',
      reason: 'Matched government scheme eligibility rules.',
      reply:
        'PM-KISAN provides ₹6,000/year to eligible landholding farmers, and Ayushman Bharat covers ₹5 Lakh cashless hospital care. Open Schemes & Gram to check eligibility.',
    };
  }

  // Fallback low-confidence query -> automatic human handoff
  return {
    domain: 'General',
    confidence: 54,
    needsHandoff: true,
    expertRole: 'Village Helpdesk Coordinator',
    reason: 'Ambiguous or multi-part local request below 75% AI confidence threshold.',
    reply:
      lang === 'hi'
        ? 'इस विषय में मेरी सटीकता 54% है, इसलिए मैंने इसे आपके गांव के मानव विशेषज्ञ को भेज दिया है जो 5 मिनट में संपर्क करेंगे।'
        : lang === 'mr'
        ? 'या प्रश्नावर माझा विश्वास 54% आहे, म्हणून मी हा प्रश्न गावातील मानवी तज्ज्ञांकडे पाठवला आहे.'
        : 'My confidence on this specific local case is 54%, so I have queued it for a human village coordinator to follow up with you shortly.',
  };
}

export function processSmsCommand(rawCommand) {
  const cmd = rawCommand.trim().toUpperCase();
  if (!cmd) {
    return { reply: 'GAON SAATHI SMS: Send HEALTH <SYMPTOM>, MANDI <CROP>, WATER <PUMP#>, or HELP HUMAN.', createHandoff: false };
  }
  if (cmd.startsWith('HEALTH FEVER')) {
    return {
      reply: 'GAON SAATHI: Drink ORS/boiled water. If fever >102F or >2 days, visit Rampur PHC (Open 24x7). Reply HELP HUMAN for ASHA callback.',
      createHandoff: false,
    };
  }
  if (cmd.startsWith('HEALTH')) {
    return {
      reply: 'GAON SAATHI: Health desk logged your symptom. For urgent help dial 108 or reply HELP HUMAN to connect with Dr. Anjali (Rampur PHC).',
      createHandoff: false,
    };
  }
  if (cmd.startsWith('MANDI WHEAT')) {
    return {
      reply: 'MANDI RATE (Sitapur): Wheat Sharbati Min Rs 2320, Modal Rs 2460, Max Rs 2580/qtl (+3.2%). Market open till 6 PM.',
      createHandoff: false,
    };
  }
  if (cmd.startsWith('MANDI')) {
    return {
      reply: 'MANDI RATES: Wheat Rs 2460/qtl | Onion Rs 1920/qtl | Mustard Rs 5650/qtl | Soybean Rs 4550/qtl.',
      createHandoff: false,
    };
  }
  if (cmd.startsWith('WATER PUMP4')) {
    return {
      reply: 'ALERT: Sitapur Handpump #4 is UNSAFE (TDS 690 ppm, Turbidity 7.8 NTU). Boil water or use Rampur Pump #1 (Safe, TDS 240).',
      createHandoff: false,
    };
  }
  if (cmd.startsWith('WATER')) {
    return {
      reply: 'WATER STATUS: Rampur Pump#1 SAFE (240ppm). Chandpur Tank SAFE (195ppm). Sitapur Pump#4 UNSAFE (690ppm).',
      createHandoff: false,
    };
  }
  if (cmd.includes('HELP HUMAN')) {
    return {
      reply: 'ESCALATED: Ticket created in Human Handoff Queue. ASHA/Village Coordinator will call you within 5 mins. Ref: SMS-2G.',
      createHandoff: true,
    };
  }
  return {
    reply: `RECEIVED "${cmd}". Valid keywords: HEALTH FEVER, MANDI WHEAT, WATER PUMP4, HELP HUMAN.`,
    createHandoff: false,
  };
}
