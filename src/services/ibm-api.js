const API_KEY = import.meta.env.VITE_IBM_API_KEY;
const IAM_URL = "https://iam.cloud.ibm.com/identity/token";
const SCORING_URL = "https://us-south.ml.cloud.ibm.com/ml/v4/deployments/fdd08196-8af8-44f0-8549-2644a020e61a/ai_service_stream?version=2021-05-01";

// Simple in-memory cache for token
let cachedToken = null;
let tokenExpiry = 0;

/**
 * Fetches the IAM access token using the API Key.
 * Caches the token to avoid redundant requests.
 */
export const getToken = async () => {
    // Return API Key directly if we are in a mode that bypasses full auth, 
    // but here we follow the IBM flow.
    
    if (cachedToken && Date.now() < tokenExpiry) {
        return cachedToken;
    }

    if (!API_KEY) {
        console.warn("VITE_IBM_API_KEY is missing. API calls will fail.");
        // We might want to throw here, but let's allow the UI to handle the error gracefully
        throw new Error("API configuration missing. Please check settings.");
    }

    const params = new URLSearchParams();
    params.append('grant_type', 'urn:ibm:params:oauth:grant-type:apikey');
    params.append('apikey', API_KEY);

    try {
        const response = await fetch(IAM_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Accept': 'application/json'
            },
            body: params
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Failed to get token: ${response.status} ${text}`);
        }

        const data = await response.json();
        cachedToken = data.access_token;
        // Set expiry (expires_in is usually seconds), safety buffer of 5 mins
        tokenExpiry = Date.now() + ((data.expires_in || 3600) - 300) * 1000;
        return cachedToken;
    } catch (error) {
        console.error("Token fetch error:", error);
        throw error;
    }
};

/**
 * Generates a startup blueprint based on the provided idea.
 * @param {string} idea - The user's startup idea.
 */
export const generateBlueprint = async (idea) => {
    const token = await getToken();
    
    // Construct payload as per requirement
    const payload = {
        messages: [
            {
                role: "user",
                content: idea
            }
        ]
    };

    try {
        const response = await fetch(SCORING_URL, {
            method: 'POST',
            headers: {
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json;charset=UTF-8'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Scoring failed: ${response.status} ${text}`);
        }

        // The endpoint says 'stream', but the user code handled it as a single JSON response.
        // We will assume JSON first. If it's actual SSE, this will need a different reader.
        const data = await response.json();
        return data; 
    } catch (error) {
        console.error("Blueprint generation error:", error);
        throw error;
    }
};
