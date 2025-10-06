import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Users, Download, Trash2, RefreshCw } from 'lucide-react'
import './App.css'

function Admin() {
  const [submissions, setSubmissions] = useState([])

  const loadSubmissions = () => {
    const data = JSON.parse(localStorage.getItem('ciclos-submissions') || '[]')
    setSubmissions(data.reverse()) // Mais recentes primeiro
  }

  useEffect(() => {
    loadSubmissions()
  }, [])

  const clearSubmissions = () => {
    if (window.confirm('Tem certeza que deseja limpar todas as inscrições?')) {
      localStorage.removeItem('ciclos-submissions')
      setSubmissions([])
    }
  }

  const exportToCSV = () => {
    if (submissions.length === 0) {
      alert('Não há inscrições para exportar')
      return
    }

    const headers = ['Nome', 'E-mail', 'Telefone', 'Cargo', 'Empresa', 'Tempo na Liderança', 'Maior Queixa', 'Maior Desafio', 'Data/Hora']
    const rows = submissions.map(sub => [
      sub.nome,
      sub.email,
      sub.telefone,
      sub.cargo,
      sub.empresa,
      sub.tempoLideranca,
      sub.maiorQueixa,
      sub.maiorDesafio,
      new Date(sub.timestamp).toLocaleString('pt-BR')
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `inscricoes-ciclos-lideranca-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
  }

  const getTempoLabel = (value) => {
    const labels = {
      'menos-6-meses': 'Menos de 6 meses',
      '6-12-meses': '6 a 12 meses',
      '1-2-anos': '1 a 2 anos',
      '2-3-anos': '2 a 3 anos',
      'mais-3-anos': 'Mais de 3 anos'
    }
    return labels[value] || value
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-down">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-4">
            Painel Administrativo
          </h1>
          <p className="text-xl text-gray-600">
            Ciclos Liderança - Gestão de Inscrições
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="mb-8 flex flex-wrap gap-4 justify-between items-center">
          <div className="flex items-center gap-2 text-gray-700">
            <Users className="w-6 h-6 text-purple-600" />
            <span className="text-lg font-semibold">
              Total de Inscrições: {submissions.length}
            </span>
          </div>
          
          <div className="flex gap-3">
            <Button
              onClick={loadSubmissions}
              variant="outline"
              className="gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Atualizar
            </Button>
            <Button
              onClick={exportToCSV}
              disabled={submissions.length === 0}
              className="gap-2 bg-green-600 hover:bg-green-700"
            >
              <Download className="w-4 h-4" />
              Exportar CSV
            </Button>
            <Button
              onClick={clearSubmissions}
              disabled={submissions.length === 0}
              variant="destructive"
              className="gap-2"
            >
              <Trash2 className="w-4 h-4" />
              Limpar Dados
            </Button>
          </div>
        </div>

        {submissions.length === 0 ? (
          <Card className="shadow-lg">
            <CardContent className="py-12 text-center">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-xl text-gray-600">
                Nenhuma inscrição recebida ainda
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {submissions.map((submission, index) => (
              <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow animate-fade-in">
                <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-2xl text-gray-900">
                        {submission.nome}
                      </CardTitle>
                      <CardDescription className="text-base mt-2">
                        {submission.cargo} • {submission.empresa}
                      </CardDescription>
                    </div>
                    <div className="text-right text-sm text-gray-600">
                      <div>{new Date(submission.timestamp).toLocaleDateString('pt-BR')}</div>
                      <div>{new Date(submission.timestamp).toLocaleTimeString('pt-BR')}</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Informações de Contato</h4>
                      <div className="space-y-2 text-gray-700">
                        <div>
                          <span className="font-medium">E-mail:</span>{' '}
                          <a href={`mailto:${submission.email}`} className="text-blue-600 hover:underline">
                            {submission.email}
                          </a>
                        </div>
                        <div>
                          <span className="font-medium">Telefone:</span>{' '}
                          <a href={`tel:${submission.telefone}`} className="text-blue-600 hover:underline">
                            {submission.telefone}
                          </a>
                        </div>
                        <div>
                          <span className="font-medium">Tempo na Liderança:</span>{' '}
                          <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                            {getTempoLabel(submission.tempoLideranca)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Maior Queixa/Dificuldade</h4>
                      <p className="text-gray-700 bg-orange-50 p-3 rounded-lg border-l-4 border-orange-400">
                        {submission.maiorQueixa}
                      </p>
                    </div>

                    <div className="md:col-span-2">
                      <h4 className="font-semibold text-gray-900 mb-2">Maior Desafio a Superar</h4>
                      <p className="text-gray-700 bg-blue-50 p-3 rounded-lg border-l-4 border-blue-400">
                        {submission.maiorDesafio}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Admin
