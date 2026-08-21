import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY || '';
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

// API Route: Synthesize Meta-Prompt
app.post('/api/v1/synthesize', async (req, res) => {
  try {
    const {
      intent,
      targetFramework = 'bolt',
      aesthetic = 'space_void',
      motionLevel = 'kinetic',
      audioLevel = 'full',
      density = 'matrix',
    } = req.body;

    if (ai) {
      const systemInstruction = `You are AetherForge AI, the master meta-prompt compiler for elite frontend injection.
Your job is to generate a pristine, multi-layered XML-formatted meta-prompt for generating frontend applications on target platform: ${targetFramework}.
The user wants to build: "${intent}".
Include structured tags:
<identity>
<styling_language>
<kinetic_engine>
<audio_protocols>
<spatial_math>
<implementation_rules>

Ensure the prompt instructs the AI model to create an unhinged, high-tech, cinematic UI with dark space-void background (#020204), neon cyan (#00f0ff) and violet (#a855f7) accents, glassmorphic cards, Web Audio API acoustic feedback, and zero slop.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: systemInstruction,
      });

      const text = response.text || '';
      return res.json({
        status: 'success',
        node: 'aether_gemini_2.5_flash',
        targetFramework,
        metaPrompt: text,
        tokens: Math.round(text.length / 4),
      });
    }

    // Deterministic fallback if GEMINI_API_KEY not configured
    const fallbackPrompt = `<identity>
# Role: Elite Frontend Architect (${targetFramework.toUpperCase()})
User Intent: "${intent || 'Build a futuristic web application'}"
</identity>

<styling_language>
- Master background: #020204 (Space Void Black)
- Neon Cyan (#00f0ff) & Ultraviolet (#a855f7) glassmorphic panels
- High contrast, crisp typography using Chakra Petch & JetBrains Mono
</styling_language>

<kinetic_engine>
- Motion Level: ${motionLevel.toUpperCase()}
- Interactive HTML5 Canvas background with 150 repulsive geometric particles
- Magnetic spring buttons (45px cursor threshold)
</kinetic_engine>

<audio_protocols>
- Spatial Audio Level: ${audioLevel.toUpperCase()}
- Web Audio API controller: hover clicks, 70Hz card hums, and command sweeps
</audio_protocols>`;

    return res.json({
      status: 'success',
      node: 'aether_deterministic_engine',
      targetFramework,
      metaPrompt: fallbackPrompt,
      tokens: Math.round(fallbackPrompt.length / 4),
    });
  } catch (error) {
    console.error('API Synthesis error:', error);
    return res.status(500).json({ error: 'Failed to synthesize meta-prompt' });
  }
});

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`AetherForge AI Server running on port ${PORT}`);
});
