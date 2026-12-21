import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages では https://bitweb163.github.io/<リポジトリ名>/ で公開されるため，
// ワークフローから BASE_PATH を渡す．ローカルでは '/' のまま．
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH ?? '/',
})
