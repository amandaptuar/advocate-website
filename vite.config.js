import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { handleChatRequest } from './api/chat.js'

function legalChatMiddleware(env) {
  return async (req, res, next) => {
    if (req.url === '/api/chat' || req.url?.startsWith('/api/chat?')) {
      await handleChatRequest(req, res, env.GEMINI_API_KEY)
      return
    }
    next()
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      {
        name: 'legal-chat-api-proxy',
        configureServer(server) {
          server.middlewares.use(legalChatMiddleware(env))
        },
        configurePreviewServer(server) {
          server.middlewares.use(legalChatMiddleware(env))
        },
      },
    ],
  }
})
