import { useState, useEffect, useCallback } from 'react'

interface Server {
  id: string
  country: string
  city: string
  flag: string
  ping: number
  load: number
  lat: number
  lng: number
}

const servers: Server[] = [
  { id: '1', country: 'United States', city: 'New York', flag: '🇺🇸', ping: 45, load: 67, lat: 40.7, lng: -74.0 },
  { id: '2', country: 'Germany', city: 'Frankfurt', flag: '🇩🇪', ping: 32, load: 43, lat: 50.1, lng: 8.7 },
  { id: '3', country: 'Japan', city: 'Tokyo', flag: '🇯🇵', ping: 89, load: 55, lat: 35.7, lng: 139.7 },
  { id: '4', country: 'United Kingdom', city: 'London', flag: '🇬🇧', ping: 38, load: 72, lat: 51.5, lng: -0.1 },
  { id: '5', country: 'Singapore', city: 'Singapore', flag: '🇸🇬', ping: 120, load: 31, lat: 1.3, lng: 103.8 },
  { id: '6', country: 'Netherlands', city: 'Amsterdam', flag: '🇳🇱', ping: 35, load: 58, lat: 52.4, lng: 4.9 },
  { id: '7', country: 'Canada', city: 'Toronto', flag: '🇨🇦', ping: 52, load: 41, lat: 43.7, lng: -79.4 },
  { id: '8', country: 'Australia', city: 'Sydney', flag: '🇦🇺', ping: 180, load: 28, lat: -33.9, lng: 151.2 },
  { id: '9', country: 'South Korea', city: 'Seoul', flag: '🇰🇷', ping: 95, load: 49, lat: 37.6, lng: 127.0 },
  { id: '10', country: 'Brazil', city: 'São Paulo', flag: '🇧🇷', ping: 145, load: 36, lat: -23.5, lng: -46.6 },
]

type Tab = 'connect' | 'map' | 'servers' | 'repo' | 'profile'

interface LogEntry {
  id: number
  time: string
  event: string
  type: 'info' | 'success' | 'warning' | 'error'
}

function App() {
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [selectedServer, setSelectedServer] = useState<Server>(servers[0])
  const [showServers, setShowServers] = useState(false)
  const [connectionTime, setConnectionTime] = useState(0)
  const [downloadSpeed, setDownloadSpeed] = useState(0)
  const [uploadSpeed, setUploadSpeed] = useState(0)
  const [dataUsed, setDataUsed] = useState(0)
  const [activeTab, setActiveTab] = useState<Tab>('connect')
  const [repoStars, setRepoStars] = useState(1247)
  const [repoForks, setRepoForks] = useState(389)
  const [starred, setStarred] = useState(false)
  const [forked, setForked] = useState(false)
  const [copied, setCopied] = useState(false)
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [showLogs, setShowLogs] = useState(false)

  // Settings
  const [protocol, setProtocol] = useState<'wireguard' | 'openvpn' | 'ikev2'>('wireguard')
  const [dnsLeak, setDnsLeak] = useState(true)
  const [killSwitch, setKillSwitch] = useState(true)
  const [splitTunneling, setSplitTunneling] = useState(false)
  const [autoConnect, setAutoConnect] = useState(true)
  const [darkMode, setDarkMode] = useState(true)

  // Profile
  const [userName] = useState('Alex Developer')
  const [userEmail] = useState('alex@shieldvpn.io')
  const [planType] = useState<'free' | 'pro' | 'premium'>('pro')
  const [daysLeft] = useState(247)

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>
    if (isConnected) {
      interval = setInterval(() => {
        setConnectionTime(prev => prev + 1)
        setDownloadSpeed(Math.random() * 50 + 30)
        setUploadSpeed(Math.random() * 20 + 10)
        setDataUsed(prev => prev + Math.random() * 0.5)
      }, 1000)

      // Add log entries
      const logInterval = setInterval(() => {
        const events = [
          { event: 'Packet encrypted (AES-256-GCM)', type: 'info' as const },
          { event: 'Data tunnel active', type: 'info' as const },
          { event: 'DNS query protected', type: 'success' as const },
          { event: 'Heartbeat OK', type: 'info' as const },
          { event: 'Threat blocked: ad tracker', type: 'warning' as const },
        ]
        const random = events[Math.floor(Math.random() * events.length)]
        setLogs(prev => [{
          id: Date.now(),
          time: new Date().toLocaleTimeString(),
          ...random
        }, ...prev].slice(0, 50))
      }, 3000)

      return () => { clearInterval(interval); clearInterval(logInterval) }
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
      setLogs([])
    } else {
      setIsConnecting(true)
      setLogs([{
        id: Date.now(),
        time: new Date().toLocaleTimeString(),
        event: `Connecting to ${selectedServer.city}...`,
        type: 'info'
      }])
      setTimeout(() => {
        setLogs(prev => [{
          id: Date.now(),
          time: new Date().toLocaleTimeString(),
          event: `Connected to ${selectedServer.city} ✓`,
          type: 'success'
        }, ...prev])
        setIsConnecting(false)
        setIsConnected(true)
      }, 2000)
    }
  }, [isConnected, selectedServer])

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600)
    const m = Math.floor((seconds % 3600) / 60)
    const s = seconds % 60
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
  }

  const handleStar = () => {
    setStarred(!starred)
    setRepoStars(prev => starred ? prev - 1 : prev + 1)
  }

  const handleFork = () => {
    setForked(!forked)
    setRepoForks(prev => forked ? prev - 1 : prev + 1)
  }

  const handleCopyUrl = () => {
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Connect Screen
  const renderConnect = () => (
    <>
      <div className="flex flex-col items-center py-4 px-6">
        <div className="mb-3 text-center">
          <p className={`text-sm font-medium ${isConnected ? 'text-green-400' : isConnecting ? 'text-yellow-400' : 'text-white/50'}`}>
            {isConnected ? '🟢 Connected & Protected' : isConnecting ? '🟡 Connecting...' : '⚪ Not Connected'}
          </p>
          {isConnected && (
            <p className="text-white/40 text-xs mt-1">{selectedServer.flag} {selectedServer.city}, {selectedServer.country}</p>
          )}
        </div>

        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className={`relative w-36 h-36 rounded-full flex items-center justify-center transition-all duration-500 ${
            isConnected
              ? 'bg-gradient-to-br from-green-400/20 to-emerald-600/20 shadow-[0_0_60px_rgba(34,197,94,0.3)]'
              : isConnecting
              ? 'bg-gradient-to-br from-yellow-400/20 to-orange-600/20 shadow-[0_0_60px_rgba(234,179,8,0.3)]'
              : 'bg-gradient-to-br from-cyan-400/10 to-blue-600/10 shadow-[0_0_40px_rgba(6,182,212,0.1)]'
          }`}
        >
          <div className={`absolute inset-0 rounded-full border-2 transition-all duration-1000 ${
            isConnected ? 'border-green-400/30 animate-ping' : isConnecting ? 'border-yellow-400/30 animate-pulse' : 'border-cyan-400/10'
          }`}></div>
          <div className={`absolute inset-3 rounded-full border transition-all duration-1000 ${
            isConnected ? 'border-green-400/20' : isConnecting ? 'border-yellow-400/20' : 'border-cyan-400/5'
          }`}></div>
          
          <div className={`w-22 h-22 rounded-full flex items-center justify-center transition-all duration-500 ${
            isConnected
              ? 'bg-gradient-to-br from-green-500 to-emerald-700 shadow-[0_0_30px_rgba(34,197,94,0.5)]'
              : isConnecting
              ? 'bg-gradient-to-br from-yellow-500 to-orange-700 shadow-[0_0_30px_rgba(234,179,8,0.5)]'
              : 'bg-gradient-to-br from-cyan-500 to-blue-700 shadow-[0_0_20px_rgba(6,182,212,0.3)]'
          }`}>
            <i className={`fas fa-power-off text-white text-3xl ${isConnecting ? 'animate-pulse' : ''}`}></i>
          </div>
        </button>

        {isConnected && (
          <div className="mt-3 text-center">
            <p className="text-white/40 text-[10px] uppercase tracking-wider">Session Time</p>
            <p className="text-white font-mono text-xl mt-0.5">{formatTime(connectionTime)}</p>
          </div>
        )}
      </div>

      {isConnected && (
        <div className="px-6 pb-2">
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/5 rounded-xl p-2.5 text-center border border-white/5">
              <i className="fas fa-arrow-down text-cyan-400 text-xs mb-0.5"></i>
              <p className="text-white font-bold text-xs">{downloadSpeed.toFixed(1)}</p>
              <p className="text-white/40 text-[9px]">Mbps ↓</p>
            </div>
            <div className="bg-white/5 rounded-xl p-2.5 text-center border border-white/5">
              <i className="fas fa-arrow-up text-purple-400 text-xs mb-0.5"></i>
              <p className="text-white font-bold text-xs">{uploadSpeed.toFixed(1)}</p>
              <p className="text-white/40 text-[9px]">Mbps ↑</p>
            </div>
            <div className="bg-white/5 rounded-xl p-2.5 text-center border border-white/5">
              <i className="fas fa-database text-green-400 text-xs mb-0.5"></i>
              <p className="text-white font-bold text-xs">{dataUsed.toFixed(1)}</p>
              <p className="text-white/40 text-[9px]">MB</p>
            </div>
          </div>
        </div>
      )}

      {/* Server Selection */}
      <div className="px-6 pb-2">
        <button
          onClick={() => setShowServers(!showServers)}
          className="w-full bg-white/5 hover:bg-white/10 transition-colors rounded-xl p-3 border border-white/10 flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">{selectedServer.flag}</span>
            <div className="text-left">
              <p className="text-white font-medium text-xs">{selectedServer.country}</p>
              <p className="text-white/40 text-[10px]">{selectedServer.city} • {selectedServer.ping}ms</p>
            </div>
          </div>
          <i className={`fas fa-chevron-${showServers ? 'up' : 'down'} text-white/40 text-xs`}></i>
        </button>

        {showServers && (
          <div className="mt-1.5 bg-gray-800/90 backdrop-blur-xl rounded-xl border border-white/10 max-h-40 overflow-y-auto">
            {servers.slice(0, 5).map((server) => (
              <button
                key={server.id}
                onClick={() => { setSelectedServer(server); setShowServers(false) }}
                className={`w-full flex items-center justify-between p-2.5 hover:bg-white/5 transition-colors ${
                  selectedServer.id === server.id ? 'bg-cyan-500/10' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">{server.flag}</span>
                  <p className="text-white text-xs">{server.city}</p>
                </div>
                <span className="text-white/50 text-[10px]">{server.ping}ms</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Features */}
      <div className="px-6 pb-2">
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { icon: 'fa-lock', colorClass: 'text-cyan-400', label: 'AES-256' },
            { icon: 'fa-eye-slash', colorClass: 'text-purple-400', label: 'No Logs' },
            { icon: 'fa-bolt', colorClass: 'text-green-400', label: 'WireGuard' },
            { icon: 'fa-shield', colorClass: 'text-orange-400', label: 'Kill Switch' },
          ].map((f, i) => (
            <div key={i} className="bg-white/5 rounded-lg p-2 text-center border border-white/5">
              <i className={`fas ${f.icon} ${f.colorClass} text-xs mb-1`}></i>
              <p className="text-white/50 text-[8px]">{f.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Live Logs */}
      {isConnected && (
        <div className="px-6 pb-2">
          <button
            onClick={() => setShowLogs(!showLogs)}
            className="w-full flex items-center justify-between bg-white/5 rounded-xl p-2.5 border border-white/5"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white/60 text-xs">Live Connection Log</span>
            </div>
            <i className={`fas fa-chevron-${showLogs ? 'up' : 'down'} text-white/30 text-[10px]`}></i>
          </button>
          {showLogs && (
            <div className="mt-1.5 bg-black/40 rounded-xl p-2 max-h-32 overflow-y-auto border border-white/5">
              {logs.length === 0 ? (
                <p className="text-white/30 text-[10px] text-center py-2">Waiting for events...</p>
              ) : (
                logs.slice(0, 8).map(log => (
                  <div key={log.id} className="flex items-start gap-2 py-0.5">
                    <span className="text-white/20 text-[9px] font-mono whitespace-nowrap">{log.time}</span>
                    <span className={`text-[10px] ${
                      log.type === 'success' ? 'text-green-400' :
                      log.type === 'warning' ? 'text-yellow-400' :
                      log.type === 'error' ? 'text-red-400' : 'text-white/50'
                    }`}>{log.event}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </>
  )

  // Map Screen
  const renderMap = () => (
    <div className="px-6 py-3">
      <h2 className="text-white font-bold text-base mb-1">🗺️ Server Map</h2>
      <p className="text-white/40 text-[10px] mb-3">Tap a server to connect</p>

      {/* World Map Visualization */}
      <div className="relative bg-gradient-to-b from-blue-900/20 to-cyan-900/10 rounded-2xl border border-white/10 overflow-hidden h-52">
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(8)].map((_, i) => (
            <div key={`h${i}`} className="absolute w-full border-t border-cyan-400/30" style={{ top: `${(i + 1) * 12.5}%` }}></div>
          ))}
          {[...Array(12)].map((_, i) => (
            <div key={`v${i}`} className="absolute h-full border-l border-cyan-400/30" style={{ left: `${(i + 1) * 8.33}%` }}></div>
          ))}
        </div>

        {/* Connection line from user to server */}
        {isConnected && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"></div>
              <div className="w-8 h-8 bg-cyan-400/20 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
            </div>
          </div>
        )}

        {/* Server dots */}
        {servers.map((server) => {
          const x = ((server.lng + 180) / 360) * 100
          const y = ((90 - server.lat) / 180) * 100
          const isSelected = selectedServer.id === server.id
          return (
            <button
              key={server.id}
              onClick={() => { setSelectedServer(server); setActiveTab('connect') }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: `${x}%`, top: `${y}%` }}
            >
              <div className={`w-3 h-3 rounded-full transition-all ${
                isSelected ? 'bg-cyan-400 scale-150' : 'bg-white/60 hover:bg-cyan-400 hover:scale-125'
              }`}></div>
              {isSelected && (
                <div className="absolute inset-0 w-6 h-6 -top-1.5 -left-1.5 bg-cyan-400/20 rounded-full animate-ping"></div>
              )}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black/80 text-white text-[9px] px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {server.flag} {server.city}
              </div>
            </button>
          )
        })}

        {/* User location indicator */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-[8px] text-green-400 whitespace-nowrap">You</div>
        </div>
      </div>

      {/* Quick Connect */}
      <div className="mt-3">
        <p className="text-white/40 text-[10px] uppercase tracking-wider mb-2">Quick Connect</p>
        <div className="grid grid-cols-5 gap-1.5">
          {servers.slice(0, 5).map(server => (
            <button
              key={server.id}
              onClick={() => { setSelectedServer(server); setActiveTab('connect') }}
              className={`flex flex-col items-center p-2 rounded-xl transition-all ${
                selectedServer.id === server.id ? 'bg-cyan-500/20 border border-cyan-500/30' : 'bg-white/5 border border-white/5 hover:bg-white/10'
              }`}
            >
              <span className="text-lg">{server.flag}</span>
              <span className="text-white/50 text-[8px] mt-0.5">{server.ping}ms</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Server Info */}
      <div className="mt-3 bg-white/5 rounded-xl p-3 border border-white/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{selectedServer.flag}</span>
            <div>
              <p className="text-white text-sm font-medium">{selectedServer.city}</p>
              <p className="text-white/40 text-[10px]">{selectedServer.country}</p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('connect')}
            className="bg-cyan-500 hover:bg-cyan-600 text-white text-xs font-medium px-3 py-1.5 rounded-lg transition-colors"
          >
            Connect
          </button>
        </div>
        <div className="flex gap-4 mt-2">
          <div className="flex items-center gap-1">
            <i className="fas fa-signal text-green-400 text-[10px]"></i>
            <span className="text-white/50 text-[10px]">Ping: {selectedServer.ping}ms</span>
          </div>
          <div className="flex items-center gap-1">
            <i className="fas fa-users text-blue-400 text-[10px]"></i>
            <span className="text-white/50 text-[10px]">Load: {selectedServer.load}%</span>
          </div>
        </div>
      </div>
    </div>
  )

  // Servers Screen
  const renderServers = () => (
    <div className="px-6 py-3">
      <h2 className="text-white font-bold text-base mb-0.5">🌍 All Servers</h2>
      <p className="text-white/40 text-[10px] mb-3">10 locations available</p>

      <div className="space-y-1.5 max-h-[400px] overflow-y-auto pr-1">
        {servers.map((server) => (
          <button
            key={server.id}
            onClick={() => { setSelectedServer(server); setActiveTab('connect') }}
            className={`w-full flex items-center justify-between p-2.5 rounded-xl border transition-all ${
              selectedServer.id === server.id
                ? 'bg-cyan-500/10 border-cyan-500/30'
                : 'bg-white/5 border-white/5 hover:bg-white/10'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className="text-xl">{server.flag}</span>
              <div className="text-left">
                <p className="text-white text-xs font-medium">{server.country}</p>
                <p className="text-white/40 text-[10px]">{server.city}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="text-right">
                <p className={`text-[10px] font-medium ${server.ping < 50 ? 'text-green-400' : server.ping < 100 ? 'text-yellow-400' : 'text-red-400'}`}>
                  {server.ping}ms
                </p>
                <div className="w-10 h-1 bg-white/10 rounded-full overflow-hidden mt-0.5">
                  <div
                    className={`h-full rounded-full ${server.load > 70 ? 'bg-red-400' : server.load > 40 ? 'bg-yellow-400' : 'bg-green-400'}`}
                    style={{ width: `${server.load}%` }}
                  ></div>
                </div>
              </div>
              {selectedServer.id === server.id && (
                <div className="w-4 h-4 bg-cyan-500 rounded-full flex items-center justify-center">
                  <i className="fas fa-check text-white text-[7px]"></i>
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )

  // Repository Screen
  const renderRepo = () => (
    <div className="px-6 py-3">
      <h2 className="text-white font-bold text-base mb-0.5">📦 Repository</h2>
      <p className="text-white/40 text-[10px] mb-3">Source code & project info</p>

      {/* Repo Card */}
      <div className="bg-white/5 rounded-xl p-3 border border-white/10 mb-2">
        <div className="flex items-start gap-2.5 mb-2">
          <div className="w-9 h-9 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <i className="fas fa-shield-halved text-white text-xs"></i>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-white font-bold text-xs">ShieldVPN</p>
              <span className="text-[9px] bg-green-500/20 text-green-400 px-1.5 py-0 rounded-full">Public</span>
            </div>
            <p className="text-white/40 text-[10px]">shield-vpn/android-client</p>
          </div>
        </div>
        <p className="text-white/60 text-[10px] leading-relaxed mb-2">
          🛡️ Open-source VPN client for Android. Fast, secure, and privacy-focused.
        </p>
        <div className="flex items-center gap-3 text-[10px] text-white/40 mb-2">
          <span><i className="fas fa-code mr-1"></i>Kotlin</span>
          <span><i className="fas fa-star mr-1 text-yellow-400"></i>{repoStars}</span>
          <span><i className="fas fa-code-fork mr-1"></i>{repoForks}</span>
          <span><i className="fas fa-circle-exclamation mr-1 text-green-400"></i>12 issues</span>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-1.5">
          <button
            onClick={handleStar}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-medium transition-all ${
              starred ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            <i className="fas fa-star text-[9px]"></i>
            {starred ? 'Starred' : 'Star'}
          </button>
          <button
            onClick={handleFork}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-medium transition-all ${
              forked ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            <i className="fas fa-code-fork text-[9px]"></i>
            {forked ? 'Forked' : 'Fork'}
          </button>
          <button
            onClick={handleCopyUrl}
            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10px] font-medium transition-all ${
              copied ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-white/5 text-white/70 border border-white/10'
            }`}
          >
            <i className={`fas ${copied ? 'fa-check' : 'fa-copy'} text-[9px]`}></i>
            {copied ? 'Copied!' : 'Clone'}
          </button>
        </div>
      </div>

      {/* Clone URL */}
      <div className="bg-black/30 rounded-lg p-2 border border-white/5 mb-2 flex items-center gap-2">
        <i className="fas fa-terminal text-green-400 text-[10px]"></i>
        <code className="text-white/60 text-[9px] flex-1 truncate">git clone https://github.com/shield-vpn/android-client.git</code>
      </div>

      {/* Files */}
      <div className="bg-white/5 rounded-xl border border-white/10 mb-2 overflow-hidden">
        <div className="p-2 border-b border-white/5 flex items-center justify-between">
          <p className="text-white/60 text-[10px] font-medium">📁 Files</p>
          <p className="text-white/30 text-[9px]">main branch</p>
        </div>
        <div className="divide-y divide-white/5">
          {[
            { name: 'app/src/main/', icon: 'fa-folder', color: 'text-yellow-400', info: 'Source' },
            { name: 'VpnService.kt', icon: 'fa-file-code', color: 'text-purple-400', info: 'VPN core' },
            { name: 'WireGuardConfig.kt', icon: 'fa-file-code', color: 'text-cyan-400', info: 'WG config' },
            { name: 'build.gradle.kts', icon: 'fa-file-code', color: 'text-blue-400', info: 'Build' },
            { name: 'AndroidManifest.xml', icon: 'fa-file-code', color: 'text-green-400', info: 'Manifest' },
            { name: 'README.md', icon: 'fa-file-lines', color: 'text-white/60', info: 'Docs' },
          ].map((file, i) => (
            <div key={i} className="flex items-center gap-2 p-2 hover:bg-white/5 transition-colors cursor-pointer">
              <i className={`fas ${file.icon} ${file.color} text-[10px] w-3`}></i>
              <span className="text-white text-[10px] flex-1">{file.name}</span>
              <span className="text-white/30 text-[9px]">{file.info}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Commits */}
      <div className="bg-white/5 rounded-xl border border-white/10 overflow-hidden">
        <div className="p-2 border-b border-white/5">
          <p className="text-white/60 text-[10px] font-medium">🕐 Recent Commits</p>
        </div>
        <div className="divide-y divide-white/5">
          {[
            { msg: 'feat: Add kill switch functionality', time: '2h ago', hash: 'a3f2c1d' },
            { msg: 'fix: Connection timeout on slow networks', time: '5h ago', hash: 'b7e4f2a' },
            { msg: 'refactor: Optimize WireGuard handshake', time: '1d ago', hash: 'c9d1e3b' },
            { msg: 'feat: Add server auto-selection', time: '2d ago', hash: 'd2f5a8c' },
          ].map((commit, i) => (
            <div key={i} className="p-2 hover:bg-white/5 transition-colors cursor-pointer">
              <p className="text-white text-[10px] truncate">{commit.msg}</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-white/30 text-[8px] font-mono bg-white/5 px-1 rounded">{commit.hash}</span>
                <span className="text-white/20 text-[8px]">{commit.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // Profile Screen
  const renderProfile = () => (
    <div className="px-6 py-3">
      <h2 className="text-white font-bold text-base mb-3">👤 Profile & Settings</h2>

      {/* User Card */}
      <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-xl p-3 border border-cyan-500/20 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">A</span>
          </div>
          <div className="flex-1">
            <p className="text-white font-bold text-sm">{userName}</p>
            <p className="text-white/40 text-[10px]">{userEmail}</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span className="text-[9px] bg-cyan-500/20 text-cyan-400 px-1.5 py-0.5 rounded-full font-medium uppercase">
                {planType} Plan
              </span>
              <span className="text-white/30 text-[9px]">{daysLeft} days left</span>
            </div>
          </div>
        </div>
      </div>

      {/* VPN Settings */}
      <div className="mb-3">
        <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1.5">VPN Settings</p>
        <div className="bg-white/5 rounded-xl border border-white/10 divide-y divide-white/5">
          {/* Protocol */}
          <div className="p-2.5">
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <i className="fas fa-bolt text-green-400 text-xs"></i>
                <span className="text-white text-xs">Protocol</span>
              </div>
            </div>
            <div className="flex gap-1">
              {(['wireguard', 'openvpn', 'ikev2'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setProtocol(p)}
                  className={`flex-1 py-1 rounded-lg text-[10px] font-medium transition-all ${
                    protocol === p ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-white/5 text-white/50 border border-white/5'
                  }`}
                >
                  {p === 'wireguard' ? 'WireGuard' : p === 'openvpn' ? 'OpenVPN' : 'IKEv2'}
                </button>
              ))}
            </div>
          </div>

          {/* Toggle Settings */}
          {[
            { icon: 'fa-shield', colorClass: 'text-orange-400', label: 'Kill Switch', desc: 'Block traffic if VPN drops', value: killSwitch, setter: setKillSwitch },
            { icon: 'fa-network-wired', colorClass: 'text-blue-400', label: 'DNS Protection', desc: 'Prevent DNS leaks', value: dnsLeak, setter: setDnsLeak },
            { icon: 'fa-layer-group', colorClass: 'text-purple-400', label: 'Split Tunneling', desc: 'Choose apps to route', value: splitTunneling, setter: setSplitTunneling },
            { icon: 'fa-plug', colorClass: 'text-green-400', label: 'Auto Connect', desc: 'Connect on app start', value: autoConnect, setter: setAutoConnect },
          ].map((setting, i) => (
            <div key={i} className="p-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <i className={`fas ${setting.icon} ${setting.colorClass} text-xs`}></i>
                <div>
                  <p className="text-white text-xs">{setting.label}</p>
                  <p className="text-white/30 text-[9px]">{setting.desc}</p>
                </div>
              </div>
              <button
                onClick={() => setting.setter(!setting.value)}
                className={`w-9 h-5 rounded-full transition-all relative ${
                  setting.value ? 'bg-cyan-500' : 'bg-white/10'
                }`}
              >
                <div className={`w-3.5 h-3.5 bg-white rounded-full absolute top-0.5 transition-all ${
                  setting.value ? 'left-5' : 'left-0.5'
                }`}></div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* App Info */}
      <div className="mb-3">
        <p className="text-white/40 text-[10px] uppercase tracking-wider mb-1.5">App Info</p>
        <div className="bg-white/5 rounded-xl border border-white/10 divide-y divide-white/5">
          {[
            { label: 'Version', value: '2.4.1' },
            { label: 'Build', value: '#1847' },
            { label: 'WireGuard', value: 'v1.0.20240312' },
            { label: 'Last Update', value: 'Today' },
          ].map((item, i) => (
            <div key={i} className="p-2.5 flex items-center justify-between">
              <span className="text-white/50 text-xs">{item.label}</span>
              <span className="text-white text-xs">{item.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-1.5">
        <button className="w-full bg-white/5 hover:bg-white/10 rounded-xl p-2.5 border border-white/5 flex items-center gap-2 transition-colors">
          <i className="fas fa-file-export text-cyan-400 text-xs"></i>
          <span className="text-white text-xs">Export Configuration</span>
          <i className="fas fa-chevron-right text-white/20 text-[9px] ml-auto"></i>
        </button>
        <button className="w-full bg-white/5 hover:bg-white/10 rounded-xl p-2.5 border border-white/5 flex items-center gap-2 transition-colors">
          <i className="fas fa-headset text-purple-400 text-xs"></i>
          <span className="text-white text-xs">Contact Support</span>
          <i className="fas fa-chevron-right text-white/20 text-[9px] ml-auto"></i>
        </button>
        <button className="w-full bg-red-500/10 hover:bg-red-500/20 rounded-xl p-2.5 border border-red-500/20 flex items-center gap-2 transition-colors">
          <i className="fas fa-right-from-bracket text-red-400 text-xs"></i>
          <span className="text-red-400 text-xs">Sign Out</span>
        </button>
      </div>
    </div>
  )

  const renderContent = () => {
    switch (activeTab) {
      case 'connect': return renderConnect()
      case 'map': return renderMap()
      case 'servers': return renderServers()
      case 'repo': return renderRepo()
      case 'profile': return renderProfile()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="w-full max-w-sm mx-auto bg-gray-900 rounded-[2.5rem] shadow-2xl border border-gray-700/50 overflow-hidden relative">
        {/* Status Bar */}
        <div className="flex justify-between items-center px-8 pt-3 pb-1 text-white/70 text-[10px]">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <i className="fas fa-signal text-[9px]"></i>
            <i className="fas fa-wifi text-[9px]"></i>
            <i className="fas fa-battery-full text-[9px]"></i>
          </div>
        </div>

        {/* Header */}
        <div className="px-5 pt-1 pb-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-lg flex items-center justify-center">
                <i className="fas fa-shield-halved text-white text-[10px]"></i>
              </div>
              <h1 className="text-white font-bold text-sm">ShieldVPN</h1>
              {isConnected && (
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              )}
            </div>
            <div className="flex gap-2.5">
              <button className="text-white/50 hover:text-white transition-colors text-xs">
                <i className="fas fa-gear"></i>
              </button>
              <button className="text-white/50 hover:text-white transition-colors text-xs relative">
                <i className="fas fa-bell"></i>
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="overflow-y-auto pb-2" style={{ maxHeight: 'calc(100vh - 220px)', scrollbarWidth: 'none' }}>
          {renderContent()}
        </div>

        {/* Bottom Navigation */}
        <div className="px-3 pb-2 pt-1 bg-gray-900/95 backdrop-blur-xl border-t border-white/5">
          <div className="flex justify-around items-center">
            {[
              { id: 'connect' as Tab, icon: 'fa-globe', label: 'Connect' },
              { id: 'map' as Tab, icon: 'fa-map-location-dot', label: 'Map' },
              { id: 'servers' as Tab, icon: 'fa-server', label: 'Servers' },
              { id: 'repo' as Tab, icon: 'fa-code-branch', label: 'Repo' },
              { id: 'profile' as Tab, icon: 'fa-user', label: 'Profile' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-0.5 py-1.5 px-2 rounded-lg transition-all ${
                  activeTab === tab.id ? 'text-cyan-400' : 'text-white/30 hover:text-white/60'
                }`}
              >
                <i className={`fas ${tab.icon} text-sm`}></i>
                <span className="text-[8px]">{tab.label}</span>
                {activeTab === tab.id && (
                  <div className="w-1 h-1 bg-cyan-400 rounded-full"></div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Home Indicator */}
        <div className="flex justify-center pb-1.5">
          <div className="w-28 h-0.5 bg-white/20 rounded-full"></div>
        </div>
      </div>

      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-1/4 -left-20 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>
    </div>
  )
}

export default App
