import { useState } from 'react'
import App from './App'
import Admin from './Admin'
import { Button } from '@/components/ui/button.jsx'
import { UserCircle, Shield } from 'lucide-react'

function Router() {
  const [currentView, setCurrentView] = useState('form')

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <Button
          onClick={() => setCurrentView('form')}
          variant={currentView === 'form' ? 'default' : 'outline'}
          className="gap-2 shadow-lg"
        >
          <UserCircle className="w-4 h-4" />
          Formulário
        </Button>
        <Button
          onClick={() => setCurrentView('admin')}
          variant={currentView === 'admin' ? 'default' : 'outline'}
          className="gap-2 shadow-lg"
        >
          <Shield className="w-4 h-4" />
          Admin
        </Button>
      </div>

      {currentView === 'form' ? <App /> : <Admin />}
    </div>
  )
}

export default Router
