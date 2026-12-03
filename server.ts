import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { buildAskSystemInstruction, resolveRelatedLinks } from './src/utils/askHelpers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface AskHistoryMessage {
  role: 'user' | 'assistant';
  text: string;
}

interface AskRequestBody {
  question?: unknown;
  history?: unknown;
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

function sanitizeHistory(raw: unknown): AskHistoryMessage[] {
  if (!Array.isArray(raw)) {
    return [];
  }
  return raw
    .filter(
      (item): item is AskHistoryMessage =>
        Boolean(item) &&
        typeof item === 'object' &&
        ((item as AskHistoryMessage).role === 'user' ||
          (item as AskHistoryMessage).role === 'assistant') &&
        typeof (item as AskHistoryMessage).text === 'string' &&
        (item as AskHistoryMessage).text.trim().length > 0
    )
    .slice(-6)
    .map((item) => ({
      role: item.role,
      text: item.text.trim().slice(0, 600),
    }));
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  app.post('/api/ask', async (req: Request, res: Response) => {
    const body = (req.body ?? {}) as AskRequestBody;
    const rawQuestion = typeof body.question === 'string' ? body.question.trim() : '';

    if (!rawQuestion) {
      res.status(400).json({ error: 'Please enter a question about Manya Babbar.' });
      return;
    }

    if (rawQuestion.length > 500) {
      res.status(400).json({ error: 'Questions must be 500 characters or fewer.' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'The Ask assistant is currently unavailable because the Gemini API key is not configured on the server.',
      });
      return;
    }

    const history = sanitizeHistory(body.history);
    const contents = [
      ...history.map((msg) => ({
        role: msg.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: msg.text }],
      })),
      {
        role: 'user',
        parts: [{ text: rawQuestion }],
      },
    ];

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const writeEvent = (payload: Record<string, unknown>) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };

    try {
      let stream: AsyncGenerator<{ text?: string }> | null = null;
      let lastErr: unknown = null;

      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          stream = await ai.models.generateContentStream({
            model: 'gemini-4-hydrogen',
            contents,
            config: {
              systemInstruction: buildAskSystemInstruction(),
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.LOW,
              },
            },
          });
          break;
        } catch (err) {
          lastErr = err;
          const status = (err as { status?: number })?.status;
          if (attempt === 0 && (status === 429 || status === 503 || status === 500 || !status)) {
            await new Promise((resolve) => setTimeout(resolve, 600));
            continue;
          }
          throw err;
        }
      }

      if (!stream) {
        throw lastErr ?? new Error('Failed to open Gemini stream.');
      }

      let fullText = '';
      for await (const chunk of stream) {
        const piece = chunk.text;
        if (piece) {
          fullText += piece;
          writeEvent({ type: 'chunk', text: piece });
        }
      }

      const finalText = fullText.trim();
      if (!finalText) {
        writeEvent({
          type: 'error',
          error: 'No response was returned. Please try asking again.',
        });
      } else {
        const links = resolveRelatedLinks(rawQuestion, finalText);
        writeEvent({ type: 'done', links });
      }
      res.end();
    } catch (error) {
      const errObj = error as { status?: number; message?: string };
      console.error('Gemini /api/ask error:', errObj?.status, errObj?.message ?? error);

      let friendlyMessage =
        'Unable to generate an answer right now. Please try again shortly or reach out via the Contact page.';
      if (errObj?.status === 429) {
        friendlyMessage =
          'The Ask service is temporarily rate-limited. Please wait a moment and try again.';
      } else if (errObj?.status === 400 || errObj?.status === 401 || errObj?.status === 403) {
        friendlyMessage =
          'The server Gemini API key could not be verified. Please check server configuration or contact Manya directly.';
      }

      writeEvent({ type: 'error', error: friendlyMessage, status: errObj?.status ?? 500 });
      res.end();
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use(async (req: Request, res: Response, next) => {
      if (req.method !== 'GET' || req.originalUrl.startsWith('/api/')) {
        next();
        return;
      }

      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(template);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { maxAge: '1h' }));

    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio server running at http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
