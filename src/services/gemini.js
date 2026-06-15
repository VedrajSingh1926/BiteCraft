import { GoogleGenAI } from '@google/genai';

const MOCK_RECIPE = [
  {
    title: "Emerald Glass Noodles",
    prepTime: "15 mins",
    difficulty: "Easy",
    calories: "450 kcal",
    ingredients: [
      "1 packet Noodles",
      "2 tbsp Soy Sauce",
      "1 cup Water"
    ],
    missingIngredients: ["Soy Sauce"],
    macros: {
      protein: "12g",
      carbs: "55g",
      fats: "18g",
      calories: "450"
    },
    steps: [
      "Boil noodles in water.",
      "Add soy sauce.",
      "Serve in a glass bowl."
    ]
  }
];

const MOCK_DISH_ANALYSIS = {
  calories: "650",
  protein: "32g",
  carbs: "85g",
  fats: "22g",
  allergens: ["Gluten", "Dairy"]
};

const getAIClient = () => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') return null;
  return new GoogleGenAI({ apiKey });
};

const parseBase64DataURI = (dataURI) => {
  const parts = dataURI.split(',');
  const mimeType = parts[0].split(':')[1].split(';')[0];
  const base64 = parts[1];
  return {
    inlineData: {
      data: base64,
      mimeType: mimeType
    }
  };
};

export const identifyIngredientFromImage = async (dataURI) => {
  try {
    const ai = getAIClient();
    if (!ai) return { id: Date.now().toString(), name: 'Mock Scanned Ingredient', qty: '1 unit', req: '' };
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [
        "Identify the primary food ingredient in this image. Return a JSON object with 'name' (the ingredient name), 'qty' (an estimated quantity if visible, else '1 unit').",
        parseBase64DataURI(dataURI)
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: "object",
          properties: { name: { type: "string" }, qty: { type: "string" } },
          required: ["name", "qty"]
        }
      }
    });
    const data = JSON.parse(response.text);
    return { id: Date.now().toString(), name: data.name, qty: data.qty, req: '' };
  } catch (error) {
    console.error("Error identifying ingredient:", error);
    return { id: Date.now().toString(), name: 'Unknown Item', qty: '1 unit', req: '' };
  }
};

export const analyzeDish = async (dataURI) => {
  try {
    const ai = getAIClient();
    if (!ai) return MOCK_DISH_ANALYSIS;
    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: [
        "Analyze this food dish and estimate its nutritional breakdown. Also identify any common allergens (e.g. Nuts, Dairy, Gluten, Soy). Return the exact JSON schema provided.",
        parseBase64DataURI(dataURI)
      ],
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: "object",
          properties: {
            calories: { type: "string" },
            protein: { type: "string" },
            carbs: { type: "string" },
            fats: { type: "string" },
            allergens: { type: "array", items: { type: "string" } }
          },
          required: ["calories", "protein", "carbs", "fats", "allergens"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error analyzing dish:", error);
    return MOCK_DISH_ANALYSIS;
  }
};

export const fetchRecipes = async (ingredients, mood, time) => {
  try {
    const ai = getAIClient();
    if (!ai) return MOCK_RECIPE;

    // Create a strict markdown table for the prompt context
    let markdownTable = `| Name | Quantity | Requirement |\n| --- | --- | --- |\n`;
    ingredients.forEach(ing => {
      markdownTable += `| ${ing.name} | ${ing.qty || 'N/A'} | ${ing.req || 'N/A'} |\n`;
    });

    const prompt = `Create exactly 3 distinct recipe options using the following ingredients mapped below:

${markdownTable}

The mood/style should be ${mood}, and the preparation time should be around ${time}. 
Include basic pantry items if necessary.
Calculate the estimated macros and identify which ingredients the user needs to buy from outside (missingIngredients).
You must return the response as a JSON array of recipe objects.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.0-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: { type: "string" },
              prepTime: { type: "string" },
              difficulty: { type: "string" },
              calories: { type: "string" },
              ingredients: { type: "array", items: { type: "string" } },
              missingIngredients: { type: "array", items: { type: "string" } },
              macros: {
                type: "object",
                properties: {
                  protein: { type: "string" },
                  carbs: { type: "string" },
                  fats: { type: "string" },
                  calories: { type: "string" }
                },
                required: ["protein", "carbs", "fats", "calories"]
              },
              steps: { type: "array", items: { type: "string" } }
            },
            required: ["title", "prepTime", "difficulty", "calories", "ingredients", "missingIngredients", "macros", "steps"]
          }
        }
      }
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Error fetching recipes:", error);
    return MOCK_RECIPE;
  }
};
