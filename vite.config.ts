import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Custom Vite plugin to handle /api/v1/synthesize directly in dev mode
function apiPlugin(): Plugin {
  const apiKey = process.env.GEMINI_API_KEY || '';
  const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

  return {
    name: 'api-synthesize-plugin',
    configureServer(server) {
      server.middlewares.use('/api/v1/synthesize', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          return res.end(JSON.stringify({ error: 'Method not allowed' }));
        }

        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
        });

        req.on('end', async () => {
          try {
            const data = body ? JSON.parse(body) : {};
            const {
              intent = 'Build an elite frontend app',
              targetFramework = 'bolt',
              motionLevel = 'kinetic',
              audioLevel = 'full',
            } = data;

            if (ai) {
              const prompt = `You are AetherForge AI, the master meta-prompt compiler for elite frontend injection.
Generate a comprehensive, multi-layered XML meta-prompt for generating frontend applications on target platform: ${targetFramework}.
User Intent: "${intent}".
Include structured tags:
<identity>
<styling_language>
<kinetic_engine>
<audio_protocols>
<spatial_math>
<implementation_rules>
Ensure the prompt instructs the model to create an unhinged, high-tech, cinematic UI with dark space-void background (#020204), neon cyan (#00f0ff) and violet (#a855f7) accents, glassmorphic cards, Web Audio API acoustic feedback, and zero slop.`;

              const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
              });

              const text = response.text || '';
              res.setHeader('Content-Type', 'application/json');
              return res.end(
                JSON.stringify({
                  status: 'success',
                  node: 'aether_gemini_2.5_flash',
                  targetFramework,
                  metaPrompt: text,
                  tokens: Math.round(text.length / 4),
                })
              );
            }

            // Fallback deterministic prompt
            const fallbackPrompt = `<identity>
# Role: Elite Frontend Architect (${targetFramework.toUpperCase()})
User Intent: "${intent}"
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

            res.setHeader('Content-Type', 'application/json');
            return res.end(
              JSON.stringify({
                status: 'success',
                node: 'aether_local_compiler',
                targetFramework,
                metaPrompt: fallbackPrompt,
                tokens: Math.round(fallbackPrompt.length / 4),
              })
            );
          } catch {
            res.statusCode = 500;
            return res.end(JSON.stringify({ error: 'Failed to process synthesis' }));
          }
        });
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), apiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
