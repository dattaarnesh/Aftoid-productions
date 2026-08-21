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
      domain = 'website',
      targetFramework = 'bolt',
      aesthetic = 'space_void',
      motionLevel = 'kinetic',
      audioLevel = 'full',
      density = 'matrix',
    } = req.body;

    if (ai) {
      const systemInstruction = `You are PromptX AI, the master multi-domain prompt compiler.
Domain Target: ${domain.toUpperCase()}
Target AI Platform/Model: ${targetFramework}
User Idea/Concept: "${intent}"

Generate a pristine, production-grade, highly structured master prompt specially optimized for ${domain.toUpperCase()} on ${targetFramework}.
If domain is website/app: Include identity, brand specs, UX geometry, kinetic motion physics, audio feedback rules, and 100% bug-free React+Tailwind code specs.
If domain is image: Include /imagine prompt syntax with lighting, camera lens, octane render, 8k details, and negative prompt flags.
If domain is video: Include scene action, camera movement, frame rate, cinematic lighting, duration, and audio direction.
If domain is advertisement: Include headlines, UVP, AIDA copywriting structure, primary body copy, video script, and high-CTR CTA.
If domain is content/article: Include SEO keywords, H1-H3 outline, authoritative tone, and bullet point summaries.
If domain is code/script: Include function signature, input/output spec, language/framework, error handling, and unit test requirements.
If domain is pitch: Include market size, UVP, competitive moat, financial projections, and 10-slide deck outline.`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: systemInstruction,
      });

      const text = response.text || '';
      return res.json({
        status: 'success',
        node: 'promptx_gemini_2.5_flash',
        domain,
        targetFramework,
        metaPrompt: text,
        tokens: Math.round(text.length / 4),
      });
    }

    // Deterministic fallback
    const fallbackPrompt = `<promptx_master_spec domain="${domain}">
# Role: Lead Prompt Architect for ${domain.toUpperCase()} (${targetFramework})
Concept Intent: "${intent || 'High performance prompt directive'}"

## Execution Parameters
- Target Builder/Tool: ${targetFramework}
- Aesthetic Preset: ${aesthetic}
- Motion / Detail Intensity: ${motionLevel.toUpperCase()}
- Web Audio SFX Integration: ${audioLevel.toUpperCase()}
</promptx_master_spec>`;

    return res.json({
      status: 'success',
      node: 'promptx_deterministic_engine',
      domain,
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
