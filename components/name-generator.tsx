'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Copy } from 'lucide-react'

export default function NameGenerator() {
  const [description, setDescription] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedNames, setGeneratedNames] = useState<string[]>([])

  const generateNames = async () => {
    if (!description.trim()) return
    
    setIsGenerating(true)
    
    setTimeout(() => {
      const names = ['星辰', 'Luna', 'Sakura', 'Aurora', 'Phoenix']
      setGeneratedNames(names)
      setIsGenerating(false)
    }, 2000)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
          AI 智能起名
        </h1>
        <p className="text-xl text-muted-foreground">
          基于人工智能技术，为您生成独特、有意义的名字
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>描述您想要的名字</CardTitle>
          <CardDescription>
            请详细描述您希望的名字特点
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Input
              placeholder="例如：希望给女儿起一个温柔优雅的中文名..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="flex-1"
            />
            <Button 
              onClick={generateNames} 
              disabled={isGenerating || !description.trim()}
            >
              {isGenerating ? '生成中...' : '生成名字'}
            </Button>
          </div>
        </CardContent>
      </Card>

      {generatedNames.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {generatedNames.map((name, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle>{name}</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  onClick={() => copyToClipboard(name)}
                  className="w-full"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  复制名字
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
