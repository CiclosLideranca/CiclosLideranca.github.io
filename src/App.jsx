import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { CheckCircle2, Loader2 } from 'lucide-react'
import './App.css'

function App() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    cargo: '',
    empresa: '',
    tempoLideranca: '',
    maiorQueixa: '',
    maiorDesafio: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSelectChange = (value) => {
    setFormData(prev => ({
      ...prev,
      tempoLideranca: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulação de envio - aqui você pode integrar com uma API real
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Salvar dados no localStorage para demonstração
    const submissions = JSON.parse(localStorage.getItem('ciclos-submissions') || '[]')
    submissions.push({
      ...formData,
      timestamp: new Date().toISOString()
    })
    localStorage.setItem('ciclos-submissions', JSON.stringify(submissions))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const handleReset = () => {
    setFormData({
      nome: '',
      email: '',
      telefone: '',
      cargo: '',
      empresa: '',
      tempoLideranca: '',
      maiorQueixa: '',
      maiorDesafio: ''
    })
    setIsSubmitted(false)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-2xl animate-fade-in">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="flex justify-center mb-6">
              <CheckCircle2 className="w-20 h-20 text-green-500 animate-bounce-in" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Inscrição Recebida com Sucesso!
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Obrigado por se inscrever no programa de mentoria <strong>Ciclos Liderança</strong>. 
              Nossa equipe entrará em contato em breve para dar continuidade ao processo.
            </p>
            <Button 
              onClick={handleReset}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
            >
              Nova Inscrição
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-down">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-4">
            Ciclos Liderança
          </h1>
          <p className="text-xl text-gray-600">
            Programa de Mentoria para Novos Líderes
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <Card className="shadow-2xl animate-fade-in">
          <CardHeader className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-t-lg">
            <CardTitle className="text-2xl">Inscrição para Mentoria</CardTitle>
            <CardDescription className="text-purple-50">
              Preencha o formulário abaixo para iniciar sua jornada de desenvolvimento em liderança
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Dados Pessoais */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  Dados Pessoais
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome Completo *</Label>
                    <Input
                      id="nome"
                      name="nome"
                      value={formData.nome}
                      onChange={handleChange}
                      placeholder="Seu nome completo"
                      required
                      className="transition-all focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">E-mail *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="seu.email@exemplo.com"
                      required
                      className="transition-all focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telefone">Telefone *</Label>
                  <Input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    value={formData.telefone}
                    onChange={handleChange}
                    placeholder="(00) 00000-0000"
                    required
                    className="transition-all focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Dados Profissionais */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  Dados Profissionais
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cargo">Cargo Atual *</Label>
                    <Input
                      id="cargo"
                      name="cargo"
                      value={formData.cargo}
                      onChange={handleChange}
                      placeholder="Ex: Gerente de Projetos"
                      required
                      className="transition-all focus:ring-2 focus:ring-purple-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="empresa">Empresa *</Label>
                    <Input
                      id="empresa"
                      name="empresa"
                      value={formData.empresa}
                      onChange={handleChange}
                      placeholder="Nome da empresa"
                      required
                      className="transition-all focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tempoLideranca">Tempo na Liderança *</Label>
                  <Select onValueChange={handleSelectChange} required>
                    <SelectTrigger className="transition-all focus:ring-2 focus:ring-purple-500">
                      <SelectValue placeholder="Selecione o tempo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="menos-6-meses">Menos de 6 meses</SelectItem>
                      <SelectItem value="6-12-meses">6 a 12 meses</SelectItem>
                      <SelectItem value="1-2-anos">1 a 2 anos</SelectItem>
                      <SelectItem value="2-3-anos">2 a 3 anos</SelectItem>
                      <SelectItem value="mais-3-anos">Mais de 3 anos</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Desafios e Expectativas */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                  Desafios e Expectativas
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="maiorQueixa">Qual a sua maior queixa/dificuldade atual na liderança? *</Label>
                  <Textarea
                    id="maiorQueixa"
                    name="maiorQueixa"
                    value={formData.maiorQueixa}
                    onChange={handleChange}
                    placeholder="Descreva sua principal dificuldade no dia a dia da liderança..."
                    required
                    rows={4}
                    className="transition-all focus:ring-2 focus:ring-purple-500 resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="maiorDesafio">Qual o maior desafio que você espera superar com a mentoria? *</Label>
                  <Textarea
                    id="maiorDesafio"
                    name="maiorDesafio"
                    value={formData.maiorDesafio}
                    onChange={handleChange}
                    placeholder="Descreva o que você espera alcançar com o programa de mentoria..."
                    required
                    rows={4}
                    className="transition-all focus:ring-2 focus:ring-purple-500 resize-none"
                  />
                </div>
              </div>

              <div className="pt-6">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-6 text-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    'Enviar Inscrição'
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-gray-600 animate-fade-in">
          <p className="text-sm">
            Ao enviar este formulário, você concorda em compartilhar suas informações com a equipe Ciclos Liderança.
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
