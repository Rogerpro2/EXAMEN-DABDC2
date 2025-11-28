class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <div className="p-4 text-white">Error al cargar contactos</div>;
    }
    return this.props.children;
  }
}

function ContactsApp() {
  try {
    const [sidebarOpen, setSidebarOpen] = React.useState(true);
    const [currentUser, setCurrentUser] = React.useState(null);
    const [contacts] = React.useState([
      { id: 1, name: 'Carlos Martínez', role: 'Admin', email: 'carlos@empresa.com', phone: '555-0101' },
      { id: 2, name: 'Ana García', role: 'Usuario', email: 'ana@empresa.com', phone: '555-0102' },
      { id: 3, name: 'Luis Rodríguez', role: 'Superusuario', email: 'luis@empresa.com', phone: '555-0103' },
      { id: 4, name: 'María López', role: 'Admin', email: 'maria@empresa.com', phone: '555-0104' },
      { id: 5, name: 'Juan Pérez', role: 'Usuario', email: 'juan@empresa.com', phone: '555-0105' },
      { id: 6, name: 'Sofia Torres', role: 'Usuario', email: 'sofia@empresa.com', phone: '555-0106' }
    ]);

    React.useEffect(() => {
      const user = JSON.parse(localStorage.getItem('currentUser'));
      if (!user) {
        window.location.href = 'index.html';
      } else {
        setCurrentUser(user);
      }
    }, []);

    if (!currentUser) return null;

    return (
      <div className="min-h-screen" data-name="contacts-page" data-file="contacts-app.js">
        <Topbar user={currentUser} />
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
          <main className={`flex-1 p-6 transition-all ${sidebarOpen ? 'ml-64' : 'ml-16'} mt-16`}>
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Directorio de Contactos</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {contacts.map(contact => (
                    <div key={contact.id} className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center space-x-4 mb-4">
                        <img
                          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                          alt={contact.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-bold text-gray-900">{contact.name}</h3>
                          <p className="text-sm text-gray-600 capitalize">{contact.role}</p>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="icon-mail text-lg"></div>
                          <span>{contact.email}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="icon-phone text-lg"></div>
                          <span>{contact.phone}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ContactsApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <ContactsApp />
  </ErrorBoundary>
);