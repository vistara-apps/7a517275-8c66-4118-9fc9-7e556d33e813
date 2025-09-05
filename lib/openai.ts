import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY || process.env.OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateRightsScript(
  scenario: string,
  state: string,
  language: 'en' | 'es'
): Promise<string> {
  try {
    const prompt = `Generate a concise, legally accurate script for someone to use during a police interaction in ${state}. 
    Scenario: ${scenario}
    Language: ${language === 'en' ? 'English' : 'Spanish'}
    
    The script should:
    - Be respectful and non-confrontational
    - Clearly assert constitutional rights
    - Be appropriate for the specific scenario
    - Be easy to remember under stress
    - Be legally sound for ${state}
    
    Provide only the script text, no additional explanation.`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a legal expert specializing in constitutional rights during police interactions. Provide accurate, helpful scripts that protect citizens while maintaining respect for law enforcement.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 200,
      temperature: 0.3,
    });

    return completion.choices[0]?.message?.content || 'I am exercising my right to remain silent and want to speak to a lawyer.';
  } catch (error) {
    console.error('Error generating script:', error);
    // Fallback to default script
    return language === 'en' 
      ? 'I am exercising my right to remain silent and want to speak to a lawyer.'
      : 'Estoy ejerciendo mi derecho a permanecer en silencio y quiero hablar con un abogado.';
  }
}

export async function generateIncidentSummary(
  incident: any,
  language: 'en' | 'es'
): Promise<string> {
  try {
    const prompt = `Generate a professional incident summary for a police interaction.
    
    Details:
    - Time: ${new Date(incident.timestamp).toLocaleString()}
    - Location: ${incident.location.address || 'Location recorded'}
    - Duration: ${incident.duration || 'Unknown'}
    - Language: ${language === 'en' ? 'English' : 'Spanish'}
    
    Create a factual, objective summary suitable for sharing with legal counsel or trusted contacts.
    Include standard disclaimers about seeking legal advice.`;

    const completion = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a legal documentation assistant. Create professional, factual incident summaries for legal purposes.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 300,
      temperature: 0.1,
    });

    return completion.choices[0]?.message?.content || 'Incident summary could not be generated. Please contact legal counsel.';
  } catch (error) {
    console.error('Error generating summary:', error);
    return 'Incident summary could not be generated. Please contact legal counsel.';
  }
}
