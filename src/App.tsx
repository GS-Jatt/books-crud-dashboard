import { Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/theme-provider"
import { Toaster } from "./components/ui/toaster"
import Dashboard from "./pages/Dashboard"
import "./globals.css"

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="books-dashboard-theme">
      <div className="min-h-screen bg-background font-sans antialiased">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
        <Toaster />
      </div>
    </ThemeProvider>
  )
}

export default App
