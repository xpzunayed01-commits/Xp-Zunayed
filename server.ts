import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini SDK to prevent crashes if key is undefined on startup
let geminiAiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!geminiAiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      // Return a dummy client or throw clear error when route is requested
      throw new Error("GEMINI_API_KEY is not defined. Please add it to your environment secrets.");
    }
    geminiAiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return geminiAiClient;
}

// ------------------------- API ROUTES -------------------------

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Server-side Gemini Sensitivity Generator API
app.post("/api/gemini/sensitivity", async (req, res) => {
  const { deviceType, pcSpecs, emulatorVersion, mouseDpi, gamingStyle } = req.body;
  
  try {
    const ai = getGeminiClient();
    
    const prompt = `Generate a highly optimized, professional Garena Free Fire sensitivity configuration file and setting guidelines based on the following hardware/software query:
    - Device Type: ${deviceType}
    - PC Specification Level: ${pcSpecs || "N/A (Mobile)"}
    - Emulator Platform & Version: ${emulatorVersion || "N/A (Mobile)"}
    - Mouse DPI capability: ${mouseDpi || "Standard Auto"}
    - Headshot / Weapon Gaming Style: ${gamingStyle || "Drag Headshot"}
    
    Please compute precise gaming-grade sensitivities (from 0 to 100) for general, redDot, 2x scope, 4x scope, awmScope, and freeLook.
    Also generate optimal emulator settings (Resolution, Cores to assign, RAM value, and rendering profiles) and 3 premium, highly advanced optimization tips in Bengali/English for maximum FPS stability and aim assist drag.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are XP ZUNAYED, the legendary Bangladeshi Free Fire and Emulator optimizer specialist. Your voice is supportive, concise, professional, and knowledgeable. You use Bengali/English mixed terminology common in competitive Discord clusters. Respond only with structured JSON data matching the requested schema.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            general: { type: Type.INTEGER, description: "Sensitivity value from 0 to 100" },
            redDot: { type: Type.INTEGER, description: "Sensitivity value from 0 to 100" },
            scope2x: { type: Type.INTEGER, description: "Sensitivity value from 0 to 100" },
            scope4x: { type: Type.INTEGER, description: "Sensitivity value from 0 to 100" },
            awmScope: { type: Type.INTEGER, description: "Sensitivity value from 0 to 100" },
            freeLook: { type: Type.INTEGER, description: "Sensitivity value from 0 to 100" },
            dpiRecommended: { type: Type.STRING, description: "Recommended Mouse DPI or mobile width DPI value" },
            emulatorSettings: {
              type: Type.OBJECT,
              properties: {
                resolution: { type: Type.STRING, description: "Optimal screen resolution (e.g., '1920x1080 (Recommended)' or '1600x900')" },
                cores: { type: Type.STRING, description: "How many CPU cores to allocate" },
                ram: { type: Type.STRING, description: "RAM limit allocation (e.g. '4GB' or '8GB')" },
                graphicsEngine: { type: Type.STRING, description: "OpenGL, DirectX, or Vulkan config recommendation" },
                interfaceRenderer: { type: Type.STRING, description: "Interface renderer recommendation" },
                astcTexture: { type: Type.STRING, description: "ASTC Texture status (Disabled, Software, or Hardware decoding)" }
              },
              required: ["resolution", "cores", "ram", "graphicsEngine", "interfaceRenderer", "astcTexture"]
            },
            additionalTweaks: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of 3 advanced specific optimization files or rules to configure in Bengali gamer terms"
            }
          },
          required: ["general", "redDot", "scope2x", "scope4x", "awmScope", "freeLook", "dpiRecommended", "emulatorSettings", "additionalTweaks"]
        }
      }
    });

    const textOutput = response.text;
    if (!textOutput) {
      throw new Error("Unable to retrieve structured text response from gaming model.");
    }
    
    const parsedData = JSON.parse(textOutput.trim());
    return res.json(parsedData);

  } catch (error: any) {
    console.error("Gemini Sensitivity API Failure:", error);
    
    // Provide a highly realistic fallback config if API key is not present or limit hit.
    // This maintains zero downtime of the preview experience for the user.
    const is低Spec = pcSpecs === "Low-end";
    const recommendedDpi = mouseDpi ? `${mouseDpi} DPI` : (deviceType === "PC" ? "800 DPI" : "410 Default DPI");
    
    const fallbackResponse = {
      general: deviceType === "PC" ? 82 : 98,
      redDot: deviceType === "PC" ? 78 : 95,
      scope2x: deviceType === "PC" ? 84 : 92,
      scope4x: deviceType === "PC" ? 80 : 90,
      awmScope: 45,
      freeLook: 50,
      dpiRecommended: recommendedDpi,
      emulatorSettings: {
        resolution: is低Spec ? "1280x720 (High-Speed)" : "1920x1080 (HD Crisp)",
        cores: is低Spec ? "2 Cores Assigned" : "4 Cores (Highly Recomended)",
        ram: is低Spec ? "2048 MB (Medium)" : "4096 MB (High Profile)",
        graphicsEngine: "OpenGL rendering profile",
        interfaceRenderer: "Software auto renderer",
        astcTexture: is低Spec ? "Disabled entirely (Saves VRAM)" : "Hardware Decoding enabled"
      },
      additionalTweaks: [
        "Windows Settings: 'Enhance Pointer Precision' অপশনটি অবশ্যই আনচেক রাখুন মাউস এক্সিলারেটর অফ রাখতে।",
        "Free Fire sensitivity parameters: Red Dot-কে ৮৮ এবং ২X-কে ৮২ এর কাছাকাছি ফাইন-টিউন করুন নিখুঁত ওয়ান-ট্যাপের জন্য।",
        "সবচেয়ে কম ল্যাগ পেতে এমুলেটরে LDPlayer 9 অথবা BlueStacks 5.12-এর লাইট সংস্করণ ব্যবহার করুন।"
      ],
      isFallback: true,
      errorMessage: error.message
    };
    
    return res.json(fallbackResponse);
  }
});

// ------------------------- SERVER ENTRY -------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`XP ZUNAYED Server booting on http://0.0.0.0:${PORT}`);
  });
}

startServer();
