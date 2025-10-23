import { BrowserRouter, Route, Routes } from "react-router-dom"
import DashboardPage from "./pages/DashboardPage"
import { NavigationProvider } from "./contexts/NavigationContext"

function App() {
  return (
    <NavigationProvider>
      <BrowserRouter>
        <Routes>
          <Route path="*" element={ <DashboardPage /> } />
        </Routes>
      </BrowserRouter>
    </NavigationProvider>
  )
}

export default App
