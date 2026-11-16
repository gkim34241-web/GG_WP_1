import { useState, useEffect, useCallback } from 'react'

interface Server {
  id: string
  country: string
  city: string
  flag: string
  ping: number
  load: number
}

const servers: Server[] = [
  { id: '1', country: 'United States', city: 'New York', flag: '🇺🇸', ping: 45, load: 67 },
  { id: '2', country: 'Germany', city: 'Frankfurt', flag: '🇩🇪', ping: 32, load: 43 },
  { id: '3', country: 'Japan', city: 'Tokyo', flag: '🇯🇵', ping: 89, load: 55 },
  { id: '4', country: 'United Kingdom', city: 'London', flag: '🇬🇧', ping: 38, load: 72 },
  { id: '5', country: 'Singapore', city: 'Singapore', flag: '🇸🇬', ping: 120, load: 31 },
  { id: '6', country: 'Netherlands', city: 'Amsterdam', flag: '🇳🇱', ping: 35, load: 58 },
  { id: '7', country: 'Canada', city: 'Toronto', flag: '🇨🇦', ping: 52, load: 41 },
  { id: '8', country: 'Australia', city: 'Sydney', flag: '🇦🇺', ping: 180, load: 28 },
  { id: '9', country: 'South Korea', city: 'Seoul', flag: '🇰🇷', ping: 95, load: 49 },
  { id: '10', country: 'Brazil', city: 'São Paulo', flag: '🇧🇷', ping: 145, load: 36 },
]

function App() {
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [selectedServer, setSelectedServer] = useState<Server>(servers[0])
  const [showServers, setShowServers] = useState(false)
  const [connectionTime, setConnectionTime] = useState(0)
  const [downloadSpeed, setDownloadSpeed] = useState(0)
  const [uploadSpeed, setUploadSpeed] = useState(0)
  const [dataUsed, setDataUsed] = useState(0)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    if (isConnected) {
      interval = setInterval(() => {
        setConnectionTime(prev => prev + 1)
        setDownloadSpeed(Math.random() * 50 + 30)
        setUploadSpeed(Math.random() * 20 + 10)
        setDataUsed(prev => prev + Math.random() * 0.5)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isConnected])

  const handleConnect = useCallback(() => {
    if (isConnected) {
      setIsConnected(false)
      setConnectionTime(0)
      setDownloadSpeed(0)
      setUploadSpeed(0)
      setDataUsed(0)
    } else {
      setIsConnecting(true)
      setTimeout(() => {
        setIsConnecting(false)
        setIsConnected(true)
      }, 2000)
    }
  }, [isConnected])

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="w-full max-w-sm mx-auto bg-gray-900 rounded-[3rem] shadow-2xl border border-gray-700/50 overflow-hidden relative">
        {/* Status Bar */}
        <div className="flex justify-between items-center px-8 pt-4 pb-2 text-white/70 text-xs">
          <span>9:41</span>
          <div className="flex gap-2 items-center">
            <i className="fas fa-signal text-xs"></i>
            <i className="fas fa-wifi text-xs"></i>
            <i className="fas fa-battery-full text-xs"></i>
          </div>
        </div>

        {/* Header */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-shield-halved text-white text-sm"></i>
              </div>
              <h1 className="text-white font-bold text-lg">ShieldVPN</h1>
            </div>
            <div className="flex gap-3">
              <button className="text-white/60 hover:text-white transition-colors">
                <i className="fas fa-gear"></i>
              </button>
              <button className="text-white/60 hover:text-white transition-colors">
                <i className="fas fa-bell"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Main VPN Button */}
        <div className="flex flex-col items-center py-8 px-6">
          {/* Connection Status */}
          <div className="mb-6 text-center">
            <p className={`text-sm font-medium ${isConnected ? 'text-green-400' : isConnecting ? 'text-yellow-400' : 'text-white/50'}`}>
              {isConnected ? '🟢 Connected & Protected' : isConnecting ? '🟡 Connecting...' : '⚪ Not Connected'}
            </p>
            {isConnected && (
              <p className="text-white/40 text-xs mt-1">{selectedServer.city}, {selectedServer.country}</p>
            )}
          </div>

          {/* Power Button */}
          <button
            onClick={handleConnect}
            disabled={isConnecting}
            className={`relative w-44 h-44 rounded-full flex items-center justify-center transition-all duration-500 ${
              isConnected
                ? 'bg-gradient-to-br from-green-400/20 to-emerald-600/20 shadow-[0_0_60px_rgba(34,197,94,0.3)]'
                : isConnecting
                ? 'bg-gradient-to-br from-yellow-400/20 to-orange-600/20 shadow-[0_0_60px_rgba(234,179,8,0.3)]'
                : 'bg-gradient-to-br from-cyan-400/10 to-blue-600/10 shadow-[0_0_40px_rgba(6,182,212,0.1)]'
            }`}
          >
            {/* Animated rings */}
            <div className={`absolute inset-0 rounded-full border-2 transition-all duration-1000 ${
              isConnected ? 'border-green-400/30 animate-ping' : isConnecting ? 'border-yellow-400/30 animate-pulse' : 'border-cyan-400/10'
            }`}></div>
            <div className={`absolute inset-3 rounded-full border transition-all duration-1000 ${
              isConnected ? 'border-green-400/20' : isConnecting ? 'border-yellow-400/20' : 'border-cyan-400/5'
            }`}></div>
            
            {/* Inner circle */}
            <div className={`w-28 h-28 rounded-full flex items-center justify-center transition-all duration-500 ${
              isConnected
                ? 'bg-gradient-to-br from-green-500 to-emerald-700 shadow-[0_0_30px_rgba(34,197,94,0.5)]'
                : isConnecting
                ? 'bg-gradient-to-br from-yellow-500 to-orange-700 shadow-[0_0_30px_rgba(234,179,8,0.5)]'
                : 'bg-gradient-to-br from-cyan-500 to-blue-700 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
            }`}>
              <i className={`fas fa-power-off text-white text-4xl ${isConnecting ? 'animate-pulse' : ''}`}></i>
            </div>
          </button>

          {/* Connection Time */}
          {isConnected && (
            <div className="mt-6 text-center">
              <p className="text-white/40 text-xs uppercase tracking-wider">Session Time</p>
              <p className="text-white font-mono text-2xl mt-1">{formatTime(connectionTime)}</p>
            </div>
          )}
        </div>

        {/* Stats */}
        {isConnected && (
          <div className="px-6 pb-4">
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/5 rounded-2xl p-3 text-center border border-white/5">
                <i className="fas fa-arrow-down text-cyan-400 text-sm mb-1"></i>
                <p className="text-white font-bold text-sm">{downloadSpeed.toFixed(1)}</p>
                <p className="text-white/40 text-[10px]">Mbps ↓</p>
              </div>
              <div className="bg-white/5 rounded-2xl p-3 text-center border border-white/5">
                <i className="fas fa-arrow-up text-purple-400 text-sm mb-1"></i>
                <p className="text-white font-bold text-sm">{uploadSpeed.toFixed(1)}</p>
                <p className="text-white/40 text-[10px]">Mbps ↑</p>
              </div>
              <div className="bg-white/5 rounded-2xl p-3 text-center border border-white/5">
                <i className="fas fa-database text-green-400 text-sm mb-1"></i>
                <p className="text-white font-bold text-sm">{dataUsed.toFixed(1)}</p>
                <p className="text-white/40 text-[10px]">MB Used</p>
              </div>
            </div>
          </div>
        )}

        {/* Server Selection */}
        <div className="px-6 pb-4">
          <button
            onClick={() => setShowServers(!showServers)}
            className="w-full bg-white/5 hover:bg-white/10 transition-colors rounded-2xl p-4 border border-white/10 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{selectedServer.flag}</span>
              <div className="text-left">
                <p className="text-white font-medium text-sm">{selectedServer.country}</p>
                <p className="text-white/40 text-xs">{selectedServer.city}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-white/60 text-xs">{selectedServer.ping}ms</p>
                <div className="flex items-center gap-1">
                  <div className="w-12 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${selectedServer.load > 70 ? 'bg-red-400' : selectedServer.load > 40 ? 'bg-yellow-400' : 'bg-green-400'}`}
                      style={{ width: `${selectedServer.load}%` }}
                    ></div>
                  </div>
                  <span className="text-white/40 text-[10px]">{selectedServer.load}%</span>
                </div>
              </div>
              <i className={`fas fa-chevron-${showServers ? 'up' : 'down'} text-white/40 text-sm`}></i>
            </div>
          </button>

          {/* Server List */}
          {showServers && (
            <div className="mt-2 bg-gray-800/90 backdrop-blur-xl rounded-2xl border border-white/10 max-h-60 overflow-y-auto">
              {servers.map((server) => (
                <button
                  key={server.id}
                  onClick={() => {
                    setSelectedServer(server)
                    setShowServers(false)
                  }}
                  className={`w-full flex items-center justify-between p-3 hover:bg-white/5 transition-colors ${
                    selectedServer.id === server.id ? 'bg-cyan-500/10' : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{server.flag}</span>
                    <div className="text-left">
                      <p className="text-white text-sm">{server.country}</p>
                      <p className="text-white/40 text-xs">{server.city}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-white/50 text-xs">{server.ping}ms</span>
                    <div className="flex items-center gap-1">
                      <div className="w-10 h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${server.load > 70 ? 'bg-red-400' : server.load > 40 ? 'bg-yellow-400' : 'bg-green-400'}`}
                          style={{ width: `${server.load}%` }}
                        ></div>
                      </div>
                    </div>
                    {selectedServer.id === server.id && (
                      <i className="fas fa-check text-cyan-400 text-xs"></i>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Features */}
        <div className="px-6 pb-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-lock text-cyan-400 text-xs"></i>
                </div>
                <span className="text-white text-xs font-medium">Encryption</span>
              </div>
              <p className="text-white/40 text-[10px]">AES-256-GCM</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-eye-slash text-purple-400 text-xs"></i>
                </div>
                <span className="text-white text-xs font-medium">No Logs</span>
              </div>
              <p className="text-white/40 text-[10px]">Zero policy logs</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-bolt text-green-400 text-xs"></i>
                </div>
                <span className="text-white text-xs font-medium">Protocol</span>
              </div>
              <p className="text-white/40 text-[10px]">WireGuard®</p>
            </div>
            <div className="bg-white/5 rounded-2xl p-3 border border-white/5">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 bg-orange-500/20 rounded-lg flex items-center justify-center">
                  <i className="fas fa-shield text-orange-400 text-xs"></i>
                </div>
                <span className="text-white text-xs font-medium">Kill Switch</span>
              </div>
              <p className="text-white/40 text-[10px]">Auto disconnect</p>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="px-6 pb-6 pt-2">
          <div className="flex justify-around items-center bg-white/5 rounded-2xl p-3 border border-white/5">
            <button className="flex flex-col items-center gap-1 text-cyan-400">
              <i className="fas fa-globe text-lg"></i>
              <span className="text-[10px]">Connect</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors">
              <i className="fas fa-chart-line text-lg"></i>
              <span className="text-[10px]">Stats</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors">
              <i className="fas fa-map text-lg"></i>
              <span className="text-[10px]">Servers</span>
            </button>
            <button className="flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors">
              <i className="fas fa-user text-lg"></i>
              <span className="text-[10px]">Profile</span>
            </button>
          </div>
        </div>

        {/* Home Indicator */}
        <div className="flex justify-center pb-3">
          <div className="w-32 h-1 bg-white/20 rounded-full"></div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  )
}

export default App
