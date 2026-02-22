import { CATEGORIES, type Category } from '../types.js';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';
const FALLBACK_CATEGORY: Category = 'אחר';

/**
 * Classifies an expense description into one of the predefined Hebrew categories
 * using a free LLM via OpenRouter.
 */
export async function classifyExpense(description: string): Promise<Category> {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
    console.warn('⚠️  OpenRouter API key not configured. Falling back to default category.');
    return FALLBACK_CATEGORY;
  }

  const categoriesList = CATEGORIES.join(', ');

  const prompt = `You are an expense categorization assistant. Classify the following expense description into exactly one of these Hebrew categories: ${categoriesList}.

Expense description: "${description}"

Rules:
- Return ONLY the category name in Hebrew, nothing else.
- The category MUST be one of: ${categoriesList}
- Do not add any explanation, punctuation, or extra text.`;

  try {
    const response = await fetch(OPENROUTER_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.FRONTEND_URL || 'http://localhost:5173',
        'X-Title': 'Horviz Expense Tracker',
      },
      body: JSON.stringify({
        model: 'qwen/qwen3-vl-235b-a22b-thinking',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful assistant that categorizes expenses. You respond with only the category name in Hebrew.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        max_tokens: 20,
        temperature: 0.1,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ OpenRouter API error (${response.status}):`, errorText);
      return FALLBACK_CATEGORY;
    }

    const data = await response.json();
    console.log("🚀 ~ classifyExpense ~ data:", data)

    const aiResponse = data?.choices?.[0]?.message?.content?.trim();
    console.log("🚀 ~ classifyExpense ~ aiResponse:", aiResponse)

    if (!aiResponse) {
      console.warn('⚠️  Empty AI response. Falling back to default category.');
      return FALLBACK_CATEGORY;
    }

    // Validate: the AI response must be one of the allowed categories (exact match)
    const matchedCategory = CATEGORIES.find(
      (cat) => aiResponse === cat || aiResponse.includes(cat)
    );

    if (matchedCategory) {
      console.log(`🤖 AI classified "${description}" → ${matchedCategory}`);
      return matchedCategory;
    }

    console.warn(`⚠️  AI returned invalid category: "${aiResponse}". Falling back.`);
    return FALLBACK_CATEGORY;
  } catch (error) {
    console.error('❌ AI classification error:', error);
    return FALLBACK_CATEGORY;
  }
}
