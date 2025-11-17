'use client'

import { useState, useRef, useEffect } from 'react'
import { X, Send, Database } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '안녕하세요! DevOps, AI Ops, ML Ops 관련 문의사항이 있으시면 말씀해주세요.',
    },
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = { role: 'user', content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // TODO: Python RAG API 연동
    // const response = await fetch('http://localhost:8000/api/chat', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ message: input }),
    // })
    // const data = await response.json()

    // 임시 응답 (나중에 RAG API로 대체)
    setTimeout(() => {
      const assistantMessage: Message = {
        role: 'assistant',
        content: '답변 준비중입니다. Python RAG API를 연동하면 실제 답변이 제공됩니다.',
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
          {/* RAG Label */}
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/80 border border-cyan-500/40 backdrop-blur-sm animate-in slide-in-from-right-4 duration-500">
            <Database className="h-4 w-4 text-cyan-400" />
            <span className="text-sm font-medium text-cyan-400">RAG AI 챗봇</span>
            <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          </div>

          {/* Floating Chat Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="h-16 w-16 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400 shadow-lg shadow-cyan-500/50 transition-all hover:scale-110 hover:shadow-xl hover:shadow-cyan-500/70 animate-pulse"
            aria-label="Open RAG chat"
          >
            <div className="relative flex h-full w-full items-center justify-center">
              <svg
                className="h-8 w-8 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                />
              </svg>
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 animate-ping" />
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500" />
            </div>
          </button>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[600px] w-[400px] flex-col rounded-2xl border border-cyan-500/30 bg-black shadow-2xl shadow-cyan-500/20 animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 to-cyan-400/10 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400 flex items-center justify-center">
                <svg
                  className="h-6 w-6 text-black"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-cyan-400">RAG AI Assistant</h3>
                  <span className="px-2 py-0.5 text-[10px] font-medium bg-gradient-to-r from-cyan-500/20 to-cyan-400/20 border border-cyan-500/40 rounded-full text-cyan-300">
                    RAG
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <Database className="h-3 w-3 text-cyan-400/70" />
                  <p className="text-xs text-gray-400">문서 기반 지능형 검색</p>
                </div>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8 text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-cyan-500 to-cyan-400 text-black'
                      : 'bg-gray-900 text-gray-100 border border-cyan-500/20'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="max-w-[80%] rounded-2xl px-4 py-3 bg-gray-900 border border-cyan-500/20">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce" />
                    <span
                      className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce"
                      style={{ animationDelay: '0.1s' }}
                    />
                    <span
                      className="h-2 w-2 rounded-full bg-cyan-400 animate-bounce"
                      style={{ animationDelay: '0.2s' }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-cyan-500/30 bg-gradient-to-r from-cyan-500/5 to-cyan-400/5 p-4">
            <div className="flex gap-2">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="메시지를 입력하세요..."
                className="flex-1 bg-gray-900 border-cyan-500/30 text-white placeholder:text-gray-500 focus-visible:border-cyan-400 focus-visible:ring-cyan-400/20"
                disabled={isLoading}
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="bg-gradient-to-r from-cyan-500 to-cyan-400 text-black hover:from-cyan-400 hover:to-cyan-300 disabled:opacity-50"
              >
                <Send className="h-5 w-5" />
              </Button>
            </div>
            <div className="mt-2 flex items-center justify-center gap-1.5">
              <Database className="h-3 w-3 text-cyan-400/70" />
              <p className="text-xs text-gray-500">
                RAG 기반 · Python API 연동 준비중
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
