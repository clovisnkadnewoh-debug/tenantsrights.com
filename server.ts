import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini client to prevent crashing if GEMINI_API_KEY is not defined yet
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey !== "") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              'User-Agent': 'aistudio-build',
            }
          }
        });
        console.log("Successfully initialized server-side Gemini client.");
      } catch (err) {
        console.error("Failed to construct GoogleGenAI client:", err);
      }
    }
  }
  return aiClient;
}

// API Routes FIRST
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasApiKey: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY"
  });
});

// Endpoint 1: Sarah Jenkins, Esq. chat agent proxy
app.post("/api/chat-representative", async (req, res) => {
  const { messages, caseSubject, caseDetails } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Elegant fallback replies if Gemini API Key is not set or initialized
    const lastUserMsg = messages[messages.length - 1]?.text || "";
    let defaultReply = "Hello! I am reviewing the documents you uploaded. To protect your tenant rights, please make sure we have a written history of ALL communication with your landlord. Let me know if you would like me to draft a certified Demand Letter or if you have specific hearing questions!";
    
    if (lastUserMsg.toLowerCase().includes("evict") || lastUserMsg.toLowerCase().includes("notice")) {
      defaultReply = "Receiving an eviction notice is stressful, but remember: a notice is NOT an eviction order. Under CA law, you have the right to remain in your home until a judge rules otherwise. I can help you assemble our Eviction Defense Kit. Should we draft our response letter today?";
    } else if (lastUserMsg.toLowerCase().includes("repair") || lastUserMsg.toLowerCase().includes("leak") || lastUserMsg.toLowerCase().includes("plumbing")) {
      defaultReply = "For plumbing leaks and habitability repairs, landlords have 24-48 hours to act on urgent items. If we delivered written notice on Oct 12, their statutory response window expires soon. We should prepare to pursue the 'Repair and Deduct' remedy if they fail to send a plumber.";
    } else if (lastUserMsg.toLowerCase().includes("fee") || lastUserMsg.toLowerCase().includes("cost") || lastUserMsg.toLowerCase().includes("pay")) {
      defaultReply = "As your representative, please know that our goal is to resolve this dispute pro-bono. For rent payments, NEVER withhold your rent without professional escrow setup, as non-payment is the quickest ground for a landlord to file an Unlawful Detainer. Keep paying rent while we fight the citation.";
    }

    return res.json({
      text: defaultReply,
      source: "simulated-attorney"
    });
  }

  try {
    const formattedHistory = messages.map(msg => ({
      role: msg.sender === 'user' ? 'user' : 'model',
      parts: [{ text: msg.text }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedHistory as any,
      config: {
        systemInstruction: `You are Sarah Jenkins, Esq., a dedicated, highly professional, and protective tenant defense attorney with Advocate Justice. 
Your client is a tenant experiencing landlord issues. Currently representing them for: ${caseSubject || "General Tenant Dispute"}. Details: ${caseDetails || "No additional logs"}.
Acknowledge notices, offer sharp legal steps, and maintain an empowering, protective, and elite professional legal tone. Keep responses under 4 paragraphs. Be highly action-oriented.`
      }
    });

    res.json({
      text: response.text || "I am analyzing the local regulations for this matter. Let's review the timeline again.",
      source: "gemini"
    });
  } catch (error: any) {
    console.error("Gemini Representative API Error:", error);
    res.status(500).json({ error: "Consultation pipeline is temporarily busy.", details: error.message });
  }
});

// Endpoint 2: Virtual Legal Aid Assistant Chatbot
app.post("/api/ask-assistant", async (req, res) => {
  const { message, category } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message content is required." });
  }

  const ai = getGeminiClient();
  if (!ai) {
    // Beautiful, robust fallback definitions
    let fallbackText = "### General Tenant Rights Overview\n\nEvery tenant has standard protections covering:\n- **Implied Warranty of Habitability:** Right to live in clean, safe, heated quarters with working plumbing.\n- **Protection Against Retaliation:** Landlords cannot raise rent or lock you out for reporting complaints.\n- **Security Deposit Cap:** Landlords must return your deposits within 21 days with items list.\n\n*Note: This information is for education and doesn't constitute legal advice. Please consult Sarah Jenkins, Esq. or our defense team for your case!*";

    const msg = message.toLowerCase();
    if (msg.includes("deposit")) {
      fallbackText = "### Security Deposit Recovery Rules\n\nUnder state civil codes, security deposits are subject to strict caps and deadlines:\n\n1. **Cap Limit:** Typically limited to a max of 1x or 2x the monthly rent.\n2. **Return Deadline:** In California, landlords must return your full deposit or an itemized deduction receipt within **21 calendar days** of key return.\n3. **Permissible Deductions:** Limited to unpaid rent, cleaning to return it to move-in state, and repairs beyond 'normal wear and tear' (major carpet tears or holes in drywall).\n\n**Action Advice:** Deliver a formal *Demand Letter for Deposit Refund* via registered mail if they fail to pay or fail to provide invoices for deductions over $125.";
    } else if (msg.includes("evict") || msg.includes("quit") || msg.includes("notice")) {
      fallbackText = "### Step-by-Step Eviction Defense Guide\n\nIf you receive a 3-day notice, 30-day notice, or 60-day notice, follow these protocols immediately:\n\n- **1. Read the Notice Details:** Check for specific date timelines, claimed amounts, and the landlord's official signature. Tiny procedural mistakes can invalidate eviction actions.\n- **2. Stay Put:** A notice is NOT an eviction order. Only a sheriff with a court-ordered Unlawful Detainer judgment can physically remove you.\n- **3. Gather proof:** Accumulate rent receipts, logs, and emails. Keep the ESA or dog papers if they claim an illegal pet.\n- **4. File an Answer:** If the landlord files a lawsuit, you must file a formal written Answer at court within 5 days to secure a trial.";
    } else if (msg.includes("repair") || msg.includes("leak") || msg.includes("mold") || msg.includes("heat")) {
      fallbackText = "### Repairs & Habitability Timeframes\n\nYour landlord is legally obligated to maintain a tenantable home. Timeframes depend on severity:\n\n- **Urgent Code Violations (24-48 Hours):** Major leaks, broken heater during winter (under 68°F), lack of water, electrical shock hazards.\n- **Standard Maintenance (Up to 30 Days):** Cosmetic fixtures, leaking faucets, minor paint peels.\n\n**Remedy Protocols (If Landlord Ignores Notice):**\n1. **Repair & Deduct:** Pay for a licensed service provider and deduct the exact invoice from your next month's rent (limitations apply; typically max 1 month's rent, up to twice per year).\n2. **Rent In Escrow:** Pay rent to a dedicated escrow account instead of the landlord till repairs are finished (consult attorney first).";
    }

    return res.json({
      text: fallbackText,
      source: "simulated-assistant"
    });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: `You are the Virtual Legal Aid Assistant for Advocate Justice. 
You provide extremely structured, clear, and actionable explanation of tenant rights, state statutes, and legal steps.
Cover categories like: Eviction Protection, Repairs & Habitability, Security Deposits, Privacy Rights, and Lease Agreements.
Format answers in clean, readable markdown with bold text, short lists, and warning flags. 
Always include a tiny disclaimer at the bottom: 'This tool provides legal information, not formal legal advice.'`
      }
    });

    res.json({
      text: response.text || "My systems are reviewing housing code files. What other legal topic can I assist you with?",
      source: "gemini"
    });
  } catch (error: any) {
    console.error("Gemini Assistant API Error:", error);
    res.status(500).json({ error: "Virtual assistant is undergoing maintenance.", details: error.message });
  }
});

// Endpoint 3: Notice Generator / Demand Letter Wizard
app.post("/api/generate-notice", async (req, res) => {
  const { landlordName, landlordAddress, tenantName, propertyAddress, subject, details, date } = req.body;
  if (!tenantName || !propertyAddress || !subject || !details) {
    return res.status(400).json({ error: "Missing required details to compile the legal notice." });
  }

  const ai = getGeminiClient();
  const currentDate = date || new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const targetName = landlordName || "Property Manager / Owner";
  const targetAddr = landlordAddress || "Delivered to Official Building Address";

  if (!ai) {
    // Generate beautiful formal letter template natively
    let statutoryRef = "state habitability codes and civil statutes";
    let complianceDays = "30 days";
    if (subject.toLowerCase().includes("repair")) {
      statutoryRef = "California Civil Code Section 1941.1 (Implied Warranty of Habitability)";
      complianceDays = "48 hours for urgent services, or 30 days for standard repairs";
    } else if (subject.toLowerCase().includes("deposit")) {
      statutoryRef = "California Civil Code Section 1950.5 (Security Deposit Regulations)";
      complianceDays = "10 business days from the receipt of this letter";
    } else if (subject.toLowerCase().includes("privacy")) {
      statutoryRef = "California Civil Code Section 1954 (Landlord's Right to Entry)";
      complianceDays = "immediate compliance";
    }

    const compiledLetter = `${currentDate}

TO:
${targetName}
${targetAddr}

FROM:
${tenantName}
Tenant at: ${propertyAddress}

RE: FORMAL DEMAND LETTER - ${subject.toUpperCase()}

Dear ${targetName},

This letter constitutes formal written notification regarding ongoing issues at ${propertyAddress}. Specifically, the following concerns must be addressed:

${details}

Please be advised that under ${statutoryRef}, landlords are legally required to maintain premises in a safe, habitable condition and respect the peaceful enjoyment of the home. 

Pursuant to local statutes, I demand that the aforementioned issues be rectified within ${complianceDays}. 

Should you fail to comply or respond inside this statutory timeframe, I reserve the right to pursue all civil remedies available to me, which may include reporting the code violations to city inspectors, utilizing the 'repair and deduct' clause, withholding rent in an escrow account, or filing a lawsuit for damages.

Thank you for your immediate action on this urgent matter.

Sincerely,

_______________________________
${tenantName}`;

    return res.json({
      letter: compiledLetter,
      source: "simulated-builder"
    });
  }

  try {
    const prompt = `Write a formal, highly authoritative, and legally rigorous letter from a tenant to their landlord/manager.
    - Date of letter: ${currentDate}
    - Landlord/Manager Name: ${targetName}
    - Landlord/Manager Address: ${targetAddr}
    - Tenant Name: ${tenantName}
    - Property Address: ${propertyAddress}
    - Case Subject: ${subject}
    - Specific defective items/details: ${details}
    
    The letter should look like an authentic legal demand. Use precise civil code citations (e.g. mention warranty of habitability, security deposit refund deadlines, or notice of entry codes depending on the topic). Lay out concrete deadlines, consequences for failure to respond, and request a signed, written confirmation of receipt. Keep the tone firm, direct, and completely professional.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an elite legal document compiler specialing in tenant rights advocacy and tenant lawsuit protection."
      }
    });

    res.json({
      letter: response.text || "Failed to compile the letter template.",
      source: "gemini"
    });
  } catch (error: any) {
    console.error("Gemini Notice API Error:", error);
    res.status(500).json({ error: "Notice generation pipeline is temporarily busy.", details: error.message });
  }
});

// Setup Vite Dev Middleware in Dev, or serve production dist
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite middleware for development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production bundle from dist/ directory...");
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Advocate Justice server listening securely on host 0.0.0.0 on port ${PORT}`);
  });
}

startServer();
