import React, { useState, useEffect } from 'react';
import { Leaf, Recycle, Coins, TrendingUp, Award, ShoppingCart, QrCode, ArrowRight, Users, Factory, Wallet, Gift, BarChart3, CheckCircle } from 'lucide-react';

const AgroPlastApp = () => {
  const [screen, setScreen] = useState('welcome');
  const [userType, setUserType] = useState(null);
  const [tokens, setTokens] = useState(0);
  const [recycledKg, setRecycledKg] = useState(0);
  const [activeTab, setActiveTab] = useState('home');
  const [animate, setAnimate] = useState(false);
  const [selectedReward, setSelectedReward] = useState(null);
  const [scanAnimation, setScanAnimation] = useState(false);

  useEffect(() => {
    setAnimate(true);
  }, [screen]);

  const recycleHistory = [
    { id: 1, date: '15 Nov', kg: 45, tokens: 225, type: 'Polietileno' },
    { id: 2, date: '10 Nov', kg: 32, tokens: 160, type: 'PVC' },
    { id: 3, date: '05 Nov', kg: 58, tokens: 290, type: 'Polietileno' },
    { id: 4, date: '01 Nov', kg: 41, tokens: 205, type: 'Polipropileno' }
  ];

  const rewards = [
    { id: 1, name: 'Plástico Mulching 100m', tokens: 500, discount: '15%', img: '🌿' },
    { id: 2, name: 'Sistema Riego 50m', tokens: 800, discount: '20%', img: '💧' },
    { id: 3, name: 'Cubierta Invernadero', tokens: 1200, discount: '25%', img: '🏠' },
    { id: 4, name: 'Kit Herramientas', tokens: 350, discount: '10%', img: '🔧' }
  ];

  const companies = [
    { name: 'PlastiFarm', volume: '2,450 kg', rating: 4.8 },
    { name: 'EcoTransform', volume: '1,890 kg', rating: 4.6 },
    { name: 'GreenCycle', volume: '3,120 kg', rating: 4.9 }
  ];

  const handleRecycle = () => {
    setScanAnimation(true);
    setTimeout(() => {
      const newKg = Math.floor(Math.random() * 30) + 20;
      const newTokens = newKg * 5;
      setRecycledKg(prev => prev + newKg);
      setTokens(prev => prev + newTokens);
      setScanAnimation(false);
      setScreen('success');
    }, 2000);
  };

  const WelcomeScreen = () => (
    <div className={`min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 p-6 flex flex-col items-center justify-center transition-all duration-700 ${animate ? 'opacity-100' : 'opacity-0'}`}>
      <div className="text-center mb-12 animate-bounce">
        <div className="bg-white rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4 shadow-2xl">
          <Recycle className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-5xl font-bold text-white mb-2">AgroPlast</h1>
        <p className="text-green-100 text-lg">Recicla. Gana. Transforma.</p>
      </div>

      <div className="w-full max-w-md space-y-4">
        <button 
          onClick={() => { setUserType('farmer'); setScreen('login'); }}
          className="w-full bg-white text-green-600 py-6 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-between px-6"
        >
          <div className="flex items-center">
            <Leaf className="w-8 h-8 mr-3" />
            <span>Soy Agricultor</span>
          </div>
          <ArrowRight className="w-6 h-6" />
        </button>

        <button 
          onClick={() => { setUserType('company'); setScreen('login'); }}
          className="w-full bg-white text-teal-600 py-6 rounded-2xl font-bold text-xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 flex items-center justify-between px-6"
        >
          <div className="flex items-center">
            <Factory className="w-8 h-8 mr-3" />
            <span>Soy Empresa</span>
          </div>
          <ArrowRight className="w-6 h-6" />
        </button>
      </div>

      <div className="mt-12 text-center text-white text-sm">
        <p>🔒 Blockchain certificado</p>
        <p>🌍 +15,000 kg reciclados este mes</p>
      </div>
    </div>
  );

  const LoginScreen = () => (
    <div className={`min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6 transition-all duration-700 ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      <button onClick={() => setScreen('welcome')} className="text-green-600 mb-8 flex items-center">
        ← Volver
      </button>

      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          {userType === 'farmer' ? <Leaf className="w-16 h-16 text-green-600 mx-auto mb-4" /> : <Factory className="w-16 h-16 text-teal-600 mx-auto mb-4" />}
          <h2 className="text-3xl font-bold text-gray-800">Bienvenido</h2>
          <p className="text-gray-500">{userType === 'farmer' ? 'Acceso Agricultor' : 'Acceso Empresa'}</p>
        </div>

        <div className="space-y-4">
          <input 
            type="email" 
            placeholder="Correo electrónico"
            className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
          />
          <input 
            type="password" 
            placeholder="Contraseña"
            className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none transition-all"
          />
          <button 
            onClick={() => setScreen('dashboard')}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Iniciar Sesión
          </button>
        </div>

        <p className="text-center text-gray-500 mt-6 text-sm">
          ¿No tienes cuenta? <span className="text-green-600 font-bold cursor-pointer">Regístrate</span>
        </p>
      </div>
    </div>
  );

  const DashboardScreen = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 pb-24 rounded-b-3xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-green-100 text-sm">Hola, Juan</p>
            <h1 className="text-white text-2xl font-bold">Finca El Progreso</h1>
          </div>
          <div className="bg-white/20 backdrop-blur-lg rounded-full p-3">
            <Wallet className="text-white w-6 h-6" />
          </div>
        </div>

        {/* Tokens Card */}
        <div className="bg-white rounded-3xl p-6 shadow-2xl transform hover:scale-105 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-gray-500 text-sm mb-1">Balance Total</p>
              <h2 className="text-4xl font-bold text-gray-800">{tokens}</h2>
              <p className="text-green-600 font-bold">AGRO Tokens</p>
            </div>
            <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-3">
              <Coins className="text-white w-8 h-8" />
            </div>
          </div>
          <div className="flex items-center text-green-600 text-sm">
            <TrendingUp className="w-4 h-4 mr-1" />
            <span>+{tokens > 0 ? '22%' : '0%'} este mes</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 -mt-12 mb-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <Recycle className="text-green-600 w-8 h-8 mb-2" />
            <p className="text-2xl font-bold text-gray-800">{recycledKg} kg</p>
            <p className="text-gray-500 text-sm">Reciclados</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-lg">
            <Award className="text-yellow-600 w-8 h-8 mb-2" />
            <p className="text-2xl font-bold text-gray-800">{recycleHistory.length}</p>
            <p className="text-gray-500 text-sm">Entregas</p>
          </div>
        </div>
      </div>

      {/* Content based on active tab */}
      <div className="px-6 pb-24">
        {activeTab === 'home' && (
          <>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gray-800">Historial Reciente</h3>
              <button className="text-green-600 text-sm font-bold">Ver todo</button>
            </div>
            <div className="space-y-3">
              {recycleHistory.map(item => (
                <div key={item.id} className="bg-white rounded-2xl p-4 shadow-md flex justify-between items-center transform hover:scale-105 transition-all">
                  <div className="flex items-center">
                    <div className="bg-green-100 rounded-full p-3 mr-4">
                      <Recycle className="text-green-600 w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">{item.type}</p>
                      <p className="text-sm text-gray-500">{item.date} • {item.kg} kg</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600 font-bold">+{item.tokens}</p>
                    <p className="text-xs text-gray-400">tokens</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'recycle' && (
          <div className="text-center">
            <div className="bg-white rounded-3xl p-8 shadow-2xl mb-6">
              <div className={`mb-6 ${scanAnimation ? 'animate-pulse' : ''}`}>
                <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-full w-32 h-32 flex items-center justify-center mx-auto">
                  <QrCode className="text-white w-16 h-16" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Escanear código QR</h3>
              <p className="text-gray-500 mb-6">Escanea el código del centro de reciclaje</p>
              <button 
                onClick={handleRecycle}
                disabled={scanAnimation}
                className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all disabled:opacity-50"
              >
                {scanAnimation ? 'Procesando...' : 'Iniciar Escaneo'}
              </button>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6">
              <h4 className="font-bold text-gray-800 mb-3">Tasas de conversión</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Polietileno</span>
                  <span className="font-bold text-green-600">5 tokens/kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">PVC</span>
                  <span className="font-bold text-green-600">5 tokens/kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Polipropileno</span>
                  <span className="font-bold text-green-600">5 tokens/kg</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rewards' && (
          <>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Marketplace de Recompensas</h3>
            <div className="grid grid-cols-2 gap-4">
              {rewards.map(reward => (
                <div 
                  key={reward.id}
                  onClick={() => setSelectedReward(reward)}
                  className="bg-white rounded-2xl p-4 shadow-lg transform hover:scale-105 transition-all cursor-pointer"
                >
                  <div className="text-5xl mb-3 text-center">{reward.img}</div>
                  <p className="font-bold text-gray-800 text-sm mb-2">{reward.name}</p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-green-600 font-bold">{reward.tokens} 🪙</span>
                    <span className="bg-red-100 text-red-600 px-2 py-1 rounded-full font-bold">{reward.discount}</span>
                  </div>
                </div>
              ))}
            </div>

            {selectedReward && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-6 z-50" onClick={() => setSelectedReward(null)}>
                <div className="bg-white rounded-3xl p-6 max-w-md w-full" onClick={e => e.stopPropagation()}>
                  <div className="text-6xl text-center mb-4">{selectedReward.img}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedReward.name}</h3>
                  <div className="bg-gray-100 rounded-xl p-4 mb-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Precio</span>
                      <span className="font-bold text-gray-800">{selectedReward.tokens} tokens</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-600">Descuento</span>
                      <span className="font-bold text-green-600">{selectedReward.discount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Tu balance</span>
                      <span className="font-bold text-gray-800">{tokens} tokens</span>
                    </div>
                  </div>
                  <button 
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${tokens >= selectedReward.tokens ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                    disabled={tokens < selectedReward.tokens}
                  >
                    {tokens >= selectedReward.tokens ? 'Canjear Ahora' : 'Tokens Insuficientes'}
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'stats' && (
          <>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Estadísticas</h3>
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-4">
              <h4 className="font-bold text-gray-800 mb-4">Impacto Ambiental</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">CO₂ Evitado</span>
                    <span className="font-bold text-green-600">{(recycledKg * 2.1).toFixed(1)} kg</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-green-400 to-emerald-600 h-3 rounded-full" style={{width: '68%'}}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-600">Árboles Salvados</span>
                    <span className="font-bold text-green-600">{Math.floor(recycledKg / 50)}</span>
                  </div>
                  <div className="bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-blue-400 to-cyan-600 h-3 rounded-full" style={{width: '45%'}}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h4 className="font-bold text-gray-800 mb-4">Empresas Asociadas</h4>
              <div className="space-y-3">
                {companies.map((company, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                    <div>
                      <p className="font-bold text-gray-800">{company.name}</p>
                      <p className="text-sm text-gray-500">{company.volume}</p>
                    </div>
                    <div className="flex items-center">
                      <span className="text-yellow-500 mr-1">⭐</span>
                      <span className="font-bold text-gray-800">{company.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex justify-around items-center">
          <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center ${activeTab === 'home' ? 'text-green-600' : 'text-gray-400'}`}>
            <BarChart3 className="w-6 h-6 mb-1" />
            <span className="text-xs font-bold">Inicio</span>
          </button>
          <button onClick={() => setActiveTab('recycle')} className={`flex flex-col items-center ${activeTab === 'recycle' ? 'text-green-600' : 'text-gray-400'}`}>
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-full p-4 -mt-8 shadow-xl">
              <Recycle className="w-8 h-8 text-white" />
            </div>
          </button>
          <button onClick={() => setActiveTab('rewards')} className={`flex flex-col items-center ${activeTab === 'rewards' ? 'text-green-600' : 'text-gray-400'}`}>
            <Gift className="w-6 h-6 mb-1" />
            <span className="text-xs font-bold">Recompensas</span>
          </button>
          <button onClick={() => setActiveTab('stats')} className={`flex flex-col items-center ${activeTab === 'stats' ? 'text-green-600' : 'text-gray-400'}`}>
            <Award className="w-6 h-6 mb-1" />
            <span className="text-xs font-bold">Stats</span>
          </button>
        </div>
      </div>
    </div>
  );

  const SuccessScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 p-6 flex flex-col items-center justify-center">
      <div className="text-center animate-bounce">
        <div className="bg-white rounded-full w-32 h-32 flex items-center justify-center mx-auto mb-6 shadow-2xl">
          <CheckCircle className="w-20 h-20 text-green-600" />
        </div>
        <h2 className="text-4xl font-bold text-white mb-4">¡Reciclaje Exitoso!</h2>
        <p className="text-green-100 text-lg mb-8">Has ganado tokens por tu contribución</p>
        <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 mb-8">
          <p className="text-white text-6xl font-bold mb-2">+{Math.floor(Math.random() * 30 + 20) * 5}</p>
          <p className="text-green-100">AGRO Tokens</p>
        </div>
        <button 
          onClick={() => setScreen('dashboard')}
          className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all"
        >
          Volver al Dashboard
        </button>
      </div>
    </div>
  );

  return (
    <div className="font-sans">
      {screen === 'welcome' && <WelcomeScreen />}
      {screen === 'login' && <LoginScreen />}
      {screen === 'dashboard' && <DashboardScreen />}
      {screen === 'success' && <SuccessScreen />}
    </div>
  );
};

export default AgroPlastApp;