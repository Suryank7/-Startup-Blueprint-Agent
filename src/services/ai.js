import JSON5 from 'json5';

const HF_API_TOKEN = import.meta.env.VITE_HF_API_TOKEN;
const MODEL = "meta-llama/Meta-Llama-3-8B-Instruct"; 

// ... (rest of imports/constants)

/**
 * Generates a startup blueprint using Hugging Face Inference API.
 * @param {string} idea - The user's startup idea.
 */
export const generateBlueprint = async (idea) => {
    if (!HF_API_TOKEN) {
        throw new Error("Missing Hugging Face API Token. Please add VITE_HF_API_TOKEN to your .env file.");
    }

    const systemInstruction = `You are an elite Startup Consultant & Product Architect (Steve Jobs meets Sam Altman). 
    Analyze the following startup idea and generate a "Magnum Opus" strategic blueprint. 
    your goal is DEPTH. Do not be brief. Write detailed, essay-length analyses for every section.
    Total content should aim for significantly high detail (approx. 3000 words equivalent in depth).
    
    You MUST return the info as a valid JSON object. Do not include markdown formatting (like \`\`\`json). Just the raw JSON object.
    
    The JSON structure must be:
    {
      "executive_summary": "string (A massive, multi-paragraph visionary summary that details the problem, solution, and future impact in extreme depth.)",
      "viability_score": number (0-100),
      "risk_level": "Low" | "Medium" | "High" | "Critical",
      "time_to_mvp": "string",
      "market_analysis": {
         "tam": number (in millions),
         "sam": number (in millions),
         "som": number (in millions),
         "competitors": ["string (Detailed analysis of competitor)"],
         "target_audience": "string (Deep psychological profile of the user)"
      },
      "tech_stack": {
         "frontend": ["string (specific frameworks, e.g., Next.js 14)"],
         "backend": ["string (e.g., Node.js, Go)"],
         "database": ["string (e.g., PostgreSQL, Redis)"],
         "infrastructure": ["string (specific AWS/GCP services, e.g., AWS Lambda, Fargate)"],
         "ai_features": ["string"]
      },
      "system_architecture": {
         "diagram_steps": ["string (e.g., 'User -> CDN -> LB -> API')"],
         "key_components": [
             {"name": "string", "type": "Frontend|Backend|DB|AI", "description": "string"}
         ]
      },
      "scaling_strategy": {
         "phase_1_mvp": "string (0-10k users)",
         "phase_2_growth": "string (10k-1M users)"
      },
      "roadmap": {
          "twist": "Write this as a 'Prophecy' or 'Future History'. Describe these milestones in the PAST TENSE, as if they have already happened and you are recounting the legendary rise of this company.",
          "timeline": [
              {
                  "phase": "string (e.g., 'The Awakening - Months 0-3')",
                  "milestone": "string (e.g., 'You launched the MVP and secured the first 100 die-hard users...')",
                  "critical_event": "string (e.g., 'The Viral Spark')"
              }
          ]
      },
      "financial_projections": {
         "revenue_year_1": "string",
         "break_even": "string",
         "monetization_strategy": ["string"]
      },
      "gtm_strategy": {
         "viral_loops": ["string"],
         "marketing_channels": ["string"],
         "launch_plan": "string"
      },
      "team_structure": {
         "key_hires": ["string"]
      }
    }`;

    try {
        // Use local proxy /api/hf (mapped to /v1) to avoid CORS
        const response = await fetch(`/api/hf/chat/completions`, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${HF_API_TOKEN}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: MODEL,
                messages: [
                    { role: "system", content: systemInstruction },
                    { role: "user", content: `Startup Idea: "${idea}"` }
                ],
                max_tokens: 3000, // Increased to prevent cutoffs
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            const errText = await response.text();
            if (response.status === 503) {
                throw new Error("Model is currently loading (cold start). Play wait 30s and try again.");
            }
            throw new Error(`Hugging Face API Error: ${response.status} ${errText}`);
        }

        const result = await response.json();
        
        // OpenAI format: choices[0].message.content
        let generatedText = result.choices?.[0]?.message?.content || "";

        // CLEANUP: Find the valid JSON block
        const firstBrace = generatedText.indexOf('{');
        const lastBrace = generatedText.lastIndexOf('}');

        if (firstBrace !== -1 && lastBrace !== -1) {
            generatedText = generatedText.substring(firstBrace, lastBrace + 1);
        } else {
             console.warn("Could not find JSON brackets, attempting raw parse.");
        }

        // Attempt to parse with JSON5 (more robust)
        try {
            const parsedData = JSON5.parse(generatedText);
            return parsedData;
        } catch (e) {
            console.error("JSON Parse Error. Data:", generatedText);
            throw new Error("Failed to parse AI response. The model may have returned invalid JSON. Please try again.");
        }

    } catch (error) {
        console.error("Blueprint generation error:", error);
        throw error;
    }
};
