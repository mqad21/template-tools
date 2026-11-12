import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

import { loader } from '@monaco-editor/react'
import * as monaco from 'monaco-editor'

import editorWorker from 'monaco-editor/esm/vs/editor/editor.worker?worker'
import jsonWorker from 'monaco-editor/esm/vs/language/json/json.worker?worker'

// Only initialize lightweight workers needed for JSON studio editing (skips 8.5MB of unused TS/CSS/HTML workers)
// @ts-ignore
self.MonacoEnvironment = {
  getWorker(_, label) {
    if (label === 'json') return new jsonWorker()
    return new editorWorker()
  },
}

loader.config({ monaco })

ReactDOM.createRoot(document.getElementById('root')!).render(<App />)
