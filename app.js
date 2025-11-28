class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Algo salió mal</h1>
            <button onClick={() => window.location.reload()} className="px-4 py-2 bg-blue-600 text-white rounded">
              Recargar Página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');

    const users = [
      { username: 'super1', password: 'super123', role: 'superusuario', name: 'Super Usuario 1' },
      { username: 'super2', password: 'super123', role: 'superusuario', name: 'Super Usuario 2' },
      { username: 'admin1', password: 'admin123', role: 'admin', name: 'Administrador 1' },
      { username: 'admin2', password: 'admin123', role: 'admin', name: 'Administrador 2' },
      { username: 'user1', password: 'user123', role: 'usuario', name: 'Usuario 1' },
      { username: 'user2', password: 'user123', role: 'usuario', name: 'Usuario 2' }
    ];

    const handleLogin = (e) => {
      e.preventDefault();
      const user = users.find(u => u.username === username && u.password === password);
      
      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        window.location.href = 'dashboard.html';
      } else {
        setError('Usuario o contraseña incorrectos');
      }
    };

    return (
      <div className="min-h-screen flex items-center justify-center p-4" data-name="login-page" data-file="app.js">
        <div className="glass-container rounded-2xl p-8 w-full max-w-md shadow-2xl">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 via-pink-500 to-yellow-500 rounded-lg"></div>
          </div>
          
          <h1 className="text-3xl font-bold text-center text-white mb-2">Sistema de Acceso</h1>
          <p className="text-center text-white/80 mb-6">Control de Versiones y Roles</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-white font-bold mb-2">Usuario</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ingrese su usuario"
                required
              />
            </div>
            
            <div>
              <label className="block text-white font-bold mb-2">Contraseña</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/90 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ingrese su contraseña"
                required
              />
            </div>
            
            {error && <p className="text-red-300 text-sm font-bold">{error}</p>}
            
            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors"
            >
              Iniciar Sesión
            </button>
          </form>
        </div>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);