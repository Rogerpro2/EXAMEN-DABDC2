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
      return <div className="p-4 text-white">Error al cargar archivos</div>;
    }
    return this.props.children;
  }
}

function FilesApp() {
  try {
    const [sidebarOpen, setSidebarOpen] = React.useState(true);
    const [currentUser, setCurrentUser] = React.useState(null);
    const [files, setFiles] = React.useState([
      { id: 1, name: 'Documento1.pdf', size: '2.5 MB', date: '2025-11-25', type: 'PDF' },
      { id: 2, name: 'Imagen.jpg', size: '1.2 MB', date: '2025-11-26', type: 'Imagen' },
      { id: 3, name: 'Hoja_Calculo.xlsx', size: '850 KB', date: '2025-11-27', type: 'Excel' },
      { id: 4, name: 'Presentacion.pptx', size: '3.8 MB', date: '2025-11-28', type: 'PowerPoint' }
    ]);

    React.useEffect(() => {
      const user = JSON.parse(localStorage.getItem('currentUser'));
      if (!user) {
        window.location.href = 'index.html';
      } else {
        setCurrentUser(user);
      }
    }, []);

    const handleUpload = () => {
      alert('Función de subida de archivos - Seleccione un archivo');
    };

    const handleDownload = (fileName) => {
      alert(`Descargando: ${fileName}`);
    };

    const handleDelete = (fileId) => {
      setFiles(files.filter(f => f.id !== fileId));
    };

    if (!currentUser) return null;

    return (
      <div className="min-h-screen" data-name="files-page" data-file="files-app.js">
        <Topbar user={currentUser} />
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
          <main className={`flex-1 p-6 transition-all ${sidebarOpen ? 'ml-64' : 'ml-16'} mt-16`}>
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center justify-between mb-6">
                  <h1 className="text-3xl font-bold text-gray-900">Mis Archivos</h1>
                  <button onClick={handleUpload} className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700">
                    <div className="icon-upload text-lg"></div>
                    <span>Subir Archivo</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {files.map(file => (
                    <div key={file.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <div className="icon-file-text text-xl text-blue-600"></div>
                          </div>
                          <div>
                            <h3 className="font-bold text-gray-900">{file.name}</h3>
                            <p className="text-sm text-gray-600">{file.size}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                        <span>{file.type}</span>
                        <span>{file.date}</span>
                      </div>
                      <div className="flex space-x-2">
                        <button onClick={() => handleDownload(file.name)} className="flex-1 px-3 py-2 bg-green-600 text-white rounded font-bold hover:bg-green-700">
                          Descargar
                        </button>
                        <button onClick={() => handleDelete(file.id)} className="px-3 py-2 bg-red-600 text-white rounded font-bold hover:bg-red-700">
                          <div className="icon-trash-2 text-lg"></div>
                        </button>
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
    console.error('FilesApp component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <FilesApp />
  </ErrorBoundary>
);