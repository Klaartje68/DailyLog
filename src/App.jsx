import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomeScreen from './screens/HomeScreen'
import HabitScreen from './screens/HabitScreen'
import LogScreen from './screens/LogScreen'
import RewardScreen from './screens/RewardScreen'

export default function App() {
  return (
    <HashRouter>
      <div className="h-full bg-cream">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/habits/:date" element={<HabitScreen />} />
          <Route path="/log/:date" element={<LogScreen />} />
          <Route path="/reward/:date" element={<RewardScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
