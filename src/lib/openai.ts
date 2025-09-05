import OpenAI from 'openai';
import type { Script } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface ScriptGenerationRequest {
  state: string;
  scenario: 'traffic_stop' | 'search' | 'arrest' | 'general';
  language: 'en' | 'es';
  context?: string;
}

export interface ScriptGenerationResponse {
  whatToSay: string[];
  whatNotToSay: string[];
  explanation: string;
  legalBasis: string[];
}

// Generate state-specific scripts for police interactions
export async function generateScript(request: ScriptGenerationRequest): Promise<ScriptGenerationResponse> {
  const { state, scenario, language, context } = request;

  const systemPrompt = `You are a legal expert specializing in civil rights and police interactions in the United States. 
  Generate accurate, state-specific guidance for citizens during police encounters.
  
  CRITICAL REQUIREMENTS:
  - Provide legally accurate information for ${state} state laws
  - Focus on constitutional rights (4th, 5th, 6th amendments)
  - Include specific phrases that are legally protected
  - Warn against statements that could be self-incriminating
  - Consider state-specific variations in law enforcement procedures
  - Prioritize safety and de-escalation
  - Be concise and memorable for high-stress situations
  
  Response language: ${language === 'es' ? 'Spanish' : 'English'}`;

  const userPrompt = `Generate guidance for a ${scenario.replace('_', ' ')} scenario in ${state}. 
  ${context ? `Additional context: ${context}` : ''}
  
  Provide:
  1. What TO say (3-5 key phrases)
  2. What NOT to say (3-5 things to avoid)
  3. Brief explanation of why
  4. Legal basis (relevant laws/amendments)
  
  Format as JSON with keys: whatToSay, whatNotToSay, explanation, legalBasis`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.3, // Lower temperature for more consistent legal advice
      max_tokens: 1000,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No response from OpenAI');
    }

    // Parse JSON response
    const response = JSON.parse(content) as ScriptGenerationResponse;
    
    // Validate response structure
    if (!response.whatToSay || !response.whatNotToSay || !response.explanation) {
      throw new Error('Invalid response structure from OpenAI');
    }

    return response;
  } catch (error) {
    console.error('Error generating script:', error);
    
    // Fallback to default responses
    return getDefaultScript(scenario, language);
  }
}

// Generate incident summary for sharing
export async function generateIncidentSummary(incident: {
  timestamp: string;
  location: { latitude: number; longitude: number; address?: string };
  duration?: number;
  notes?: string;
}): Promise<string> {
  const systemPrompt = `You are an assistant that creates concise, factual incident summaries for legal documentation purposes.
  Focus on objective facts, timestamps, and location information.
  Avoid speculation or emotional language.
  Keep summaries under 200 words.`;

  const userPrompt = `Create a summary for this police interaction incident:
  
  Time: ${incident.timestamp}
  Location: ${incident.location.address || `${incident.location.latitude}, ${incident.location.longitude}`}
  Duration: ${incident.duration ? `${Math.floor(incident.duration / 60)} minutes` : 'Unknown'}
  Notes: ${incident.notes || 'No additional notes'}
  
  Format as a professional incident summary suitable for sharing with legal contacts.`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.2,
      max_tokens: 300,
    });

    return completion.choices[0]?.message?.content || getDefaultIncidentSummary(incident);
  } catch (error) {
    console.error('Error generating incident summary:', error);
    return getDefaultIncidentSummary(incident);
  }
}

// Translate content to Spanish
export async function translateToSpanish(content: string): Promise<string> {
  const systemPrompt = `You are a professional translator specializing in legal and civil rights content.
  Translate accurately while maintaining legal precision and cultural appropriateness for Spanish-speaking communities in the US.`;

  const userPrompt = `Translate this legal guidance to Spanish:
  
  ${content}`;

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ],
      temperature: 0.1,
      max_tokens: 500,
    });

    return completion.choices[0]?.message?.content || content;
  } catch (error) {
    console.error('Error translating content:', error);
    return content;
  }
}

// Default fallback scripts when OpenAI is unavailable
function getDefaultScript(scenario: string, language: 'en' | 'es'): ScriptGenerationResponse {
  const scripts = {
    en: {
      traffic_stop: {
        whatToSay: [
          "I am exercising my right to remain silent.",
          "I do not consent to any searches.",
          "Am I free to leave?",
          "I would like to speak to a lawyer."
        ],
        whatNotToSay: [
          "Don't admit to any wrongdoing",
          "Don't volunteer information",
          "Don't consent to searches",
          "Don't resist physically"
        ],
        explanation: "These phrases invoke your constitutional rights while maintaining respectful communication with law enforcement.",
        legalBasis: ["4th Amendment (search and seizure)", "5th Amendment (right to remain silent)", "6th Amendment (right to counsel)"]
      },
      general: {
        whatToSay: [
          "I am exercising my right to remain silent.",
          "I do not consent to any searches.",
          "Am I being detained or am I free to go?",
          "I want to speak to a lawyer."
        ],
        whatNotToSay: [
          "Don't answer questions without a lawyer",
          "Don't consent to searches",
          "Don't make sudden movements",
          "Don't argue or resist"
        ],
        explanation: "These are your fundamental constitutional rights during any police encounter.",
        legalBasis: ["Miranda Rights", "4th Amendment", "5th Amendment", "6th Amendment"]
      }
    },
    es: {
      traffic_stop: {
        whatToSay: [
          "Estoy ejerciendo mi derecho a permanecer en silencio.",
          "No consiento a ningún registro.",
          "¿Soy libre de irme?",
          "Quiero hablar con un abogado."
        ],
        whatNotToSay: [
          "No admita ninguna falta",
          "No ofrezca información voluntariamente",
          "No consienta a registros",
          "No resista físicamente"
        ],
        explanation: "Estas frases invocan sus derechos constitucionales mientras mantiene comunicación respetuosa con las autoridades.",
        legalBasis: ["4ta Enmienda (registro e incautación)", "5ta Enmienda (derecho a permanecer en silencio)", "6ta Enmienda (derecho a un abogado)"]
      },
      general: {
        whatToSay: [
          "Estoy ejerciendo mi derecho a permanecer en silencio.",
          "No consiento a ningún registro.",
          "¿Estoy detenido o soy libre de irme?",
          "Quiero hablar con un abogado."
        ],
        whatNotToSay: [
          "No responda preguntas sin un abogado",
          "No consienta a registros",
          "No haga movimientos bruscos",
          "No discuta o resista"
        ],
        explanation: "Estos son sus derechos constitucionales fundamentales durante cualquier encuentro policial.",
        legalBasis: ["Derechos Miranda", "4ta Enmienda", "5ta Enmienda", "6ta Enmienda"]
      }
    }
  };

  const script = scripts[language][scenario as keyof typeof scripts[typeof language]] || scripts[language].general;
  return script;
}

// Default incident summary when OpenAI is unavailable
function getDefaultIncidentSummary(incident: {
  timestamp: string;
  location: { latitude: number; longitude: number; address?: string };
  duration?: number;
  notes?: string;
}): string {
  const date = new Date(incident.timestamp).toLocaleString();
  const location = incident.location.address || `${incident.location.latitude}, ${incident.location.longitude}`;
  const duration = incident.duration ? `${Math.floor(incident.duration / 60)} minutes` : 'Unknown duration';
  
  return `Police Interaction Incident Summary

Date/Time: ${date}
Location: ${location}
Duration: ${duration}

${incident.notes ? `Notes: ${incident.notes}` : 'No additional notes provided.'}

This summary was generated automatically for documentation purposes.`;
}
