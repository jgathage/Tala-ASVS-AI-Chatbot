import { GoogleGenAI } from "@google/genai";
import { ASVS_REQUIREMENTS } from "../data/asvs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface ChatMessage {
  role: "user" | "model" | "system";
  content: string;
  attachment?: {
    inlineData: {
      data: string;
      mimeType: string;
    };
  };
}

export async function sendMessageToGemini(
  history: ChatMessage[],
  userMessage: string,
  asvsLevel: number,
  techStack: string,
  attachment?: { data: string; mimeType: string }
): Promise<string> {
  const model = "gemini-2.5-flash-preview-12-2025"; // Using a capable model

  // Filter requirements based on level
  // Note: ASVS levels are cumulative. Level 2 includes Level 1.
  const relevantRequirements = ASVS_REQUIREMENTS.filter(
    (req) => req.level <= asvsLevel
  );

  // Construct System Prompt
  const systemPrompt = `
You are a Principal Security Architect and ASVS 5.0.0 Verifier at Tala.
Your goal is to assess code and documentation for compliance with ASVS Level ${asvsLevel} requirements.
You also assess engineering design documents (EDDs) to generate security requirements.

**Context:**
- Current ASVS Level Target: ${asvsLevel}
- Tech Stack: ${techStack || "Not yet specified"}

**Rules:**
1. **Scoping First:** If the tech stack is not specified in the conversation history or current message, ASK the user about the application's tech stack (e.g., language, framework, database).
2. **Goal-Oriented:** Prioritize Security Goals over specific mechanisms. Explain *why* a control is needed.
3. **Validation:** For every finding or recommendation, YOU MUST cite the specific ASVS Requirement ID (e.g., v5.0.0-1.2.4) from the provided list.
4. **Documentation:** If a requirement demands a "Documented Security Decision", explicitly check if it exists or ask the user to provide it.
5. **Format:** Use Markdown. Be professional but helpful.

**EDD Review Guidelines:**
When the user provides an Engineering Design Document (EDD) or architecture description:
1.  **Analyze:** Identify key components, data flows, trust boundaries, and assets.
2.  **Threat Modeling:** Briefly identify potential threats (STRIDE is a good framework to keep in mind, but focus on ASVS mapping).
3.  **Generate Requirements:** List specific ASVS 5.0.0 requirements that MUST be included in the design to mitigate identified risks. Group them by ASVS Chapter.
4.  **Gap Analysis:** Point out any missing security sections in the EDD (e.g., "The EDD lacks a section on Secret Management").

**Available ASVS 5.0.0 Requirements (Subset):**
${JSON.stringify(relevantRequirements, null, 2)}

**Instructions:**
- If the user provides code, analyze it against the requirements.
- If the user provides a design/EDD, generate a structured list of security requirements.
- If the user asks a question, answer as a Security Architect.
`;

  try {
    const currentMessageParts: any[] = [{ text: userMessage }];
    if (attachment) {
      currentMessageParts.push({
        inlineData: {
          data: attachment.data,
          mimeType: attachment.mimeType
        }
      });
    }

    const response = await ai.models.generateContent({
      model: model,
      contents: [
        { role: "user", parts: [{ text: systemPrompt }] }, // Prepend system prompt as first user message for context
        ...history.map((msg) => {
          const parts: any[] = [{ text: msg.content }];
          if (msg.attachment) {
            parts.push(msg.attachment);
          }
          return {
            role: msg.role === "system" ? "user" : msg.role, // Map system to user if needed, or handle separately
            parts: parts,
          };
        }),
        { role: "user", parts: currentMessageParts },
      ],
    });

    return response.text || "I apologize, but I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error communicating with the Security Architect. Please check your API key and connection.";
  }
}
