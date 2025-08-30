// Obsidian Course App - Main JavaScript File (Fixed Version)

// Course data from JSON
const courseData = {
  "curso": {
    "titulo": "Curso Completo de Obsidian",
    "descripcion": "Domina Obsidian desde cero hasta convertirte en un experto en gestión personal del conocimiento",
    "duracion": "40+ horas de contenido",
    "modulos": [
      {
        "id": 0,
        "titulo": "Introducción al curso",
        "descripcion": "Bienvenida y preparación para el aprendizaje",
        "lecciones": [
          {
            "id": "0-1",
            "titulo": "Introducción al curso",
            "tipo": "video",
            "duracion": "10 min",
            "contenido": "Bienvenido al curso completo de Obsidian. En esta lección conocerás qué aprenderás, cómo está estructurado el curso y qué necesitas para comenzar.\n\n**¿Qué es Obsidian?**\n\nObsidian es una poderosa herramienta de gestión del conocimiento que te permitirá crear tu segundo cerebro digital. A diferencia de las aplicaciones tradicionales de notas, Obsidian se basa en archivos Markdown locales y utiliza un sistema de enlaces bidireccionales que conecta tus ideas de manera intuitiva.\n\n**Lo que aprenderás:**\n- Instalación y configuración inicial\n- Dominio completo de Markdown y sintaxis avanzada\n- Metodologías de gestión del conocimiento (PKM)\n- Sistemas como Zettelkasten y PARA\n- Plugins esenciales y personalización\n- Flujos de trabajo profesionales\n\n**Estructura del curso:**\nEste curso está dividido en 7 módulos progresivos, desde conceptos básicos hasta técnicas avanzadas. Cada lección incluye contenido teórico, ejemplos prácticos y ejercicios.\n\n¡Prepárate para transformar la manera en que capturas, organizas y conectas tu conocimiento!",
            "objetivos": ["Entender qué es Obsidian", "Conocer la estructura del curso", "Prepararse mentalmente para el aprendizaje"]
          },
          {
            "id": "0-2", 
            "titulo": "Encuesta inicial del curso",
            "tipo": "encuesta",
            "duracion": "5 min",
            "contenido": "Antes de comenzar, nos gustaría conocerte mejor. Esta breve encuesta nos ayudará a personalizar tu experiencia de aprendizaje y entender tu punto de partida.\n\n**Preguntas de la encuesta:**\n\n1. **¿Has usado Obsidian antes?**\n   - Nunca lo he usado\n   - Lo he probado brevemente\n   - Lo uso ocasionalmente\n   - Soy usuario regular\n\n2. **¿Qué esperas aprender en este curso?**\n   - Conceptos básicos desde cero\n   - Técnicas avanzadas de organización\n   - Plugins y personalización\n   - Metodologías de gestión del conocimiento\n\n3. **¿Usas algún sistema de notas actualmente?**\n   - No tengo sistema organizado\n   - Uso aplicaciones simples (Notepad, etc.)\n   - Uso herramientas como Notion, Evernote\n   - Tengo un sistema propio desarrollado\n\n4. **¿Cuál es tu objetivo principal?**\n   - Organizar mis estudios\n   - Gestionar proyectos profesionales\n   - Crear una base de conocimientos\n   - Investigación y escritura\n\nTus respuestas nos ayudarán a adaptar los ejemplos y ejercicios a tus necesidades específicas.",
            "preguntas": ["¿Has usado Obsidian antes?", "¿Qué esperas aprender?", "¿Usas algún sistema de notas actualmente?", "¿Cuál es tu objetivo principal?"]
          }
        ]
      },
      {
        "id": 1,
        "titulo": "Instalación de Obsidian y comunidades activas",
        "descripcion": "Configuración inicial y recursos comunitarios",
        "lecciones": [
          {
            "id": "1-1",
            "titulo": "Introducción al módulo 1",
            "tipo": "video",
            "duracion": "5 min",
            "contenido": "**¡Bienvenido al Módulo 1!**\n\nEn este módulo daremos los primeros pasos esenciales para tu journey con Obsidian. Aprenderás no solo a instalar la aplicación, sino también a conectarte con la vibrante comunidad que rodea esta herramienta.\n\n**Lo que cubriremos:**\n- Qué es realmente Obsidian y por qué es diferente\n- Instalación paso a paso en diferentes sistemas operativos\n- Configuración de tu primera bóveda\n- Recursos oficiales y comunidades más activas\n- Bóvedas de ejemplo para inspirarte\n\nEste módulo es fundamental porque establece las bases sólidas sobre las cuales construiremos todo tu conocimiento posterior. No te saltes ninguna lección, ya que cada una aporta conocimientos que usarás durante todo el curso."
          },
          {
            "id": "1-2",
            "titulo": "Qué es Obsidian (Explicación)",
            "tipo": "video", 
            "duracion": "15 min",
            "contenido": "**Obsidian: Más que una aplicación de notas**\n\nObsidian es una aplicación de gestión del conocimiento basada en archivos Markdown locales. Pero esta definición técnica no captura realmente su potencial transformador.\n\n**¿Qué hace único a Obsidian?**\n\n1. **Almacenamiento local**: Tus datos permanecen en tu dispositivo, no en la nube de terceros\n2. **Formato Markdown estándar**: Compatibilidad total y a prueba de futuro\n3. **Enlaces bidireccionales**: Conecta ideas de forma natural, como funciona tu mente\n4. **Vista de gráfico**: Visualiza las conexiones entre tus notas\n5. **Extensibilidad**: Sistema de plugins desarrollado por la comunidad\n6. **Gratuito**: Para uso personal, sin límites artificiales\n\n**Filosofía de Obsidian:**\nObsidian se basa en la idea de que el conocimiento no es lineal. Tu mente no piensa en carpetas y jerarquías rígidas, sino en conexiones y asociaciones. Obsidian refleja esta manera natural de pensar.\n\n**Casos de uso principales:**\n- **Estudiantes**: Conectar conceptos entre materias\n- **Investigadores**: Gestionar literatura y referencias\n- **Escritores**: Desarrollar ideas y narrativas complejas\n- **Profesionales**: Documentar procesos y conocimientos\n- **Creativos**: Capturar y desarrollar ideas\n\n**Vs. otras herramientas:**\n- A diferencia de Notion: No es una base de datos, es una red de pensamiento\n- A diferencia de Evernote: No es solo almacenamiento, es conexión\n- A diferencia de Word: No es solo escritura, es construcción de conocimiento\n\n**El concepto de 'Segundo Cerebro':**\nObsidian te permite construir un segundo cerebro digital que extiende tu capacidad de memoria y pensamiento, conectando ideas de maneras que tu mente biológica no podría mantener simultáneamente.",
            "ejercicio": "Reflexiona: ¿Qué problemas de organización de información tienes actualmente que Obsidian podría resolver?"
          },
          {
            "id": "1-3",
            "titulo": "Descargar e instalar Obsidian",
            "tipo": "video",
            "duracion": "10 min",
            "contenido": "**Instalación paso a paso de Obsidian**\n\n**Paso 1: Descarga oficial**\n- Ve a https://obsidian.md\n- Haz clic en \"Download\"\n- Elige tu plataforma: Windows, macOS, Linux, iOS, Android\n- **Importante**: Siempre descarga desde el sitio oficial\n\n**Instalación en Windows:**\n```bash\n1. Descarga Obsidian-X.X.X.exe\n2. Ejecuta como administrador\n3. Acepta términos y condiciones\n4. Elige ubicación (recomendado: C:\\Program Files\\Obsidian)\n5. Crea acceso directo en escritorio\n6. Finaliza instalación\n```\n\n**Instalación en macOS:**\n```bash\n1. Descarga Obsidian-X.X.X.dmg\n2. Abre el archivo DMG\n3. Arrastra Obsidian.app a Aplicaciones\n4. Abre desde Launchpad\n5. Si aparece advertencia de seguridad:\n   - Ve a Preferencias > Seguridad\n   - Permite la ejecución de Obsidian\n```\n\n**Instalación en Linux:**\n```bash\n# Método 1: AppImage (recomendado)\nchmod +x Obsidian-*.AppImage\n./Obsidian-*.AppImage\n\n# Método 2: Flatpak\nflatpak install flathub md.obsidian.Obsidian\n\n# Método 3: Snap\nsudo snap install obsidian --classic\n```\n\n**Instalación móvil:**\n- **iOS**: App Store → buscar \"Obsidian\"\n- **Android**: Google Play Store → buscar \"Obsidian\"\n\n**Primer inicio:**\nAl abrir Obsidian por primera vez verás tres opciones:\n1. **Create new vault**: Crear bóveda nueva\n2. **Open folder as vault**: Usar carpeta existente\n3. **Open vault from another device**: Sincronizar desde otro dispositivo\n\n**Verificación de instalación:**\n- Verifica la versión en Help → About\n- Asegúrate de tener la última versión estable\n- Configura actualizaciones automáticas",
            "codigo": "# Verificar instalación en Linux\nobsidian --version\n# o\n./Obsidian-*.AppImage --version"
          },
          {
            "id": "1-4", 
            "titulo": "Obsidian Forum, OMG y Obsidian Help",
            "tipo": "video",
            "duracion": "12 min",
            "contenido": "**Recursos oficiales imprescindibles**\n\n**1. Obsidian Forum (forum.obsidian.md)**\n\nEl foro oficial es tu primera parada para:\n- **Soporte técnico**: Desarrolladores responden directamente\n- **Feature requests**: Sugiere nuevas funcionalidades\n- **Plugin development**: Discute plugins con desarrolladores\n- **Showcase**: Comparte tu configuración y flujos de trabajo\n- **General discussion**: Conecta con otros usuarios\n\n*Categorías importantes:*\n- Help: Preguntas técnicas y troubleshooting\n- Plugins: Desarrollo y discusión de plugins\n- Themes: Personalización visual\n- Mobile: Specific para dispositivos móviles\n- Developers: Para desarrolladores de plugins\n\n**2. Obsidian Help (help.obsidian.md)**\n\nLa documentación oficial incluye:\n- **Getting started**: Guía para principiantes\n- **How to**: Tutoriales paso a paso\n- **Concepts**: Explicaciones de conceptos clave\n- **Plugins**: Documentación de plugins nativos\n- **Advanced topics**: Temas para usuarios expertos\n\n*Características destacadas:*\n- Búsqueda avanzada integrada\n- Ejemplos interactivos\n- Actualizado con cada versión\n- Disponible offline\n- Multiidioma (inglés principalmente)\n\n**3. Obsidian Members Group (OMG)**\n\nComunidad premium que ofrece:\n- **Workshops exclusivos**: Sessions con expertos\n- **Early access**: Prueba funciones antes del lanzamiento\n- **Networking**: Conecta con usuarios profesionales\n- **Advanced tutorials**: Contenido de nivel experto\n- **Direct developer access**: Influencia en el desarrollo\n\n**4. Discord Server Oficial**\n\nCanales principales:\n- #general: Conversación general\n- #help: Ayuda técnica rápida\n- #showcase: Comparte tu setup\n- #plugins: Discusión de plugins\n- #mobile: Soporte móvil\n- #spanish: Canal en español\n\n**Cómo aprovechar estos recursos:**\n\n1. **Búsqueda antes de preguntar**: Usa la función de búsqueda\n2. **Sé específico**: Incluye versión, OS, pasos reproducir error\n3. **Comparte contexto**: Explica tu flujo de trabajo\n4. **Contribuye**: Ayuda a otros usuarios\n5. **Mantente actualizado**: Sigue anuncios oficiales\n\n**Consejos para el foro:**\n- Usa tags apropiados\n- Incluye screenshots cuando sea relevante\n- Sigue las reglas de la comunidad\n- Sé paciente y cortés\n- Agradece las respuestas útiles",
            "enlaces": ["https://forum.obsidian.md", "https://help.obsidian.md", "https://obsidian.md/community"]
          }
        ]
      },
      {
        "id": 2,
        "titulo": "Lenguajes de Obsidian (Markdown, HTML, YAML...)",
        "descripcion": "Domina la sintaxis y los lenguajes que usa Obsidian",
        "lecciones": [
          {
            "id": "2-1",
            "titulo": "Introducción al módulo 2",
            "tipo": "video",
            "duracion": "8 min",
            "contenido": "**Bienvenido al corazón técnico de Obsidian**\n\nEste módulo es fundamental porque aquí aprenderás los 'idiomas' que habla Obsidian. Sin dominar estos lenguajes, estarías usando solo una fracción del potencial de la herramienta.\n\n**¿Por qué es importante este módulo?**\n\nObsidian no es solo una aplicación de notas con interfaz gráfica. Es una herramienta poderosa que entiende múltiples lenguajes de marcado:\n\n- **Markdown**: El lenguaje principal, fácil y potente\n- **HTML**: Para formateo avanzado cuando Markdown no es suficiente\n- **YAML**: Para metadatos estructurados (frontmatter)\n- **JavaScript/CSS**: Para personalización avanzada\n- **Mermaid**: Para diagramas y flowcharts\n- **LaTeX/MathJax**: Para fórmulas matemáticas\n\n**Lo que aprenderás:**\n1. Sintaxis completa de Markdown\n2. Extensiones específicas de Obsidian\n3. Cuándo y cómo usar HTML\n4. YAML para properties y frontmatter\n5. Diagramas con Mermaid\n6. Fórmulas matemáticas\n7. Callouts y elementos interactivos\n8. Tricks y shortcuts para ser más eficiente\n\n**Filosofía del módulo:**\nNo se trata de memorizar sintaxis, sino de entender cuándo usar cada herramienta. Al final de este módulo, podrás expresar cualquier idea de forma clara y visualmente atractiva.\n\n**Consejo importante:**\nCada lección incluye ejercicios prácticos. Te recomiendo tener Obsidian abierto y probar cada ejemplo en tiempo real."
          }
        ]
      },
      {
        "id": 3,
        "titulo": "Configuración de la bóveda y sincronización", 
        "descripcion": "Configura tu bóveda y sincroniza entre dispositivos",
        "lecciones": [
          {
            "id": "3-1",
            "titulo": "Introducción al módulo 3",
            "tipo": "video",
            "duracion": "6 min",
            "contenido": "**Optimizando tu entorno de trabajo**\n\nEn este módulo aprenderemos a configurar tu bóveda de manera óptima y a mantener tus notas sincronizadas entre todos tus dispositivos. La configuración correcta desde el inicio te ahorrará horas de trabajo futuro.\n\n**¿Por qué es crucial este módulo?**\nUna bóveda bien configurada es como tener un escritorio organizado: todo tiene su lugar y puedes encontrar lo que necesitas cuando lo necesitas.\n\n**Temas que cubriremos:**\n- Anatomía de una bóveda\n- Configuración de ajustes esenciales\n- Obsidian en dispositivos móviles\n- Métodos de sincronización\n- Personalización visual con temas\n- Atajos de teclado personalizados\n\n**Al final de este módulo podrás:**\n- Configurar una bóveda profesional\n- Sincronizar entre todos tus dispositivos\n- Personalizar Obsidian a tu gusto\n- Optimizar tu flujo de trabajo\n\nEste módulo sentará las bases para que puedas enfocarte en crear contenido sin preocuparte por aspectos técnicos."
          }
        ]
      },
      {
        "id": 4,
        "titulo": "Fundamentos de Gestión del Conocimiento",
        "descripcion": "PKM, Zettelkasten y metodologías de organización",
        "lecciones": [
          {
            "id": "4-1", 
            "titulo": "Introducción al módulo 4",
            "tipo": "video",
            "duracion": "12 min",
            "contenido": "**El corazón filosófico del curso**\n\nEste módulo trasciende lo técnico para adentrarse en los fundamentos teóricos de la gestión personal del conocimiento. Aquí es donde Obsidian deja de ser solo una herramienta y se convierte en una extensión de tu mente.\n\n**¿Qué es PKM (Personal Knowledge Management)?**\n\nPKM es el arte y la ciencia de capturar, organizar, conectar y utilizar información personal de manera efectiva. No se trata solo de tomar notas, sino de crear un sistema que amplifique tu capacidad intelectual."
          }
        ]
      },
      {
        "id": 5,
        "titulo": "Funcionalidades nativas importantes y core plugins",
        "descripcion": "Domina todas las funciones principales de Obsidian", 
        "lecciones": [
          {
            "id": "5-1",
            "titulo": "Introducción al módulo 5", 
            "tipo": "video",
            "duracion": "10 min",
            "contenido": "**Dominando el arsenal completo de Obsidian**\n\nHasta ahora has aprendido los fundamentos y la filosofía. Ahora es momento de dominar todas las herramientas que Obsidian pone a tu disposición nativamente."
          }
        ]
      },
      {
        "id": 6,
        "titulo": "Plugins externos recomendados",
        "descripcion": "Los mejores plugins de la comunidad para potenciar Obsidian",
        "lecciones": [
          {
            "id": "6-1",
            "titulo": "Introducción al módulo 6",
            "tipo": "video",
            "duracion": "8 min",
            "contenido": "**El poder de la comunidad**\n\nSi los core plugins son el motor de Obsidian, los plugins de la comunidad son el turbo. En este módulo descubrirás cómo la innovación de miles de desarrolladores puede transformar tu experiencia con Obsidian."
          }
        ]
      },
      {
        "id": 7,
        "titulo": "Consejos varios extras",
        "descripcion": "Tips avanzados y trucos de power usuarios",
        "lecciones": [
          {
            "id": "7-1", 
            "titulo": "Introducción al módulo 7",
            "tipo": "video",
            "duracion": "6 min",
            "contenido": "**El módulo de los secretos**\n\nHas llegado al módulo final, donde compartimos los trucos, shortcuts, y técnicas avanzadas que separan a los usuarios casuales de los verdaderos expertos en Obsidian."
          }
        ]
      }
    ]
  }
};

// App State Management
class AppState {
  constructor() {
    this.currentView = 'dashboard';
    this.currentLesson = null;
    this.completedLessons = new Set();
    this.favoriteSet = new Set();
    this.notesData = new Map();
    this.searchResults = [];
    this.isDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.totalLessons = this.calculateTotalLessons();
    
    // Initialize progress tracking
    this.initializeState();
  }

  initializeState() {
    // Load from localStorage if available
    this.loadState();
  }

  calculateTotalLessons() {
    let total = 0;
    courseData.curso.modulos.forEach(modulo => {
      if (modulo.lecciones) {
        total += modulo.lecciones.length;
      }
    });
    return total;
  }

  getCompletionPercentage() {
    return Math.round((this.completedLessons.size / this.totalLessons) * 100);
  }

  markLessonComplete(lessonId) {
    this.completedLessons.add(lessonId);
    this.updateProgress();
    this.saveState();
    
    // Check if course is complete
    if (this.completedLessons.size === this.totalLessons) {
      this.showCertificate();
    }
  }

  toggleFavorite(lessonId) {
    if (this.favoriteSet.has(lessonId)) {
      this.favoriteSet.delete(lessonId);
    } else {
      this.favoriteSet.add(lessonId);
    }
    this.saveState();
  }

  saveNotes(lessonId, notes) {
    this.notesData.set(lessonId, notes);
    this.saveState();
  }

  saveState() {
    // For now, keep state in memory only to avoid localStorage issues
    // In production, this would save to localStorage
  }

  loadState() {
    // For now, start with empty state
    // In production, this would load from localStorage
  }

  updateProgress() {
    const percentage = this.getCompletionPercentage();
    
    // Update header progress
    const progressText = document.getElementById('progress-text');
    const progressFill = document.getElementById('progress-fill');
    if (progressText) progressText.textContent = `${percentage}% completado`;
    if (progressFill) progressFill.style.width = `${percentage}%`;
    
    // Update dashboard stats
    const completedLessonsEl = document.getElementById('completed-lessons');
    const totalLessonsEl = document.getElementById('total-lessons');
    if (completedLessonsEl) completedLessonsEl.textContent = this.completedLessons.size;
    if (totalLessonsEl) totalLessonsEl.textContent = this.totalLessons;
    
    // Update circular progress
    this.updateCircularProgress(percentage);
    
    // Update modules overview
    this.updateModulesProgress();
  }

  updateCircularProgress(percentage) {
    const circle = document.querySelector('.progress-ring-circle');
    const percentageText = document.querySelector('.progress-percentage');
    
    if (circle && percentageText) {
      const circumference = 2 * Math.PI * 52; // radius = 52
      const offset = circumference - (percentage / 100) * circumference;
      
      circle.style.stroke = 'var(--color-primary)';
      circle.style.strokeDasharray = `${circumference}`;
      circle.style.strokeDashoffset = `${offset}`;
      
      percentageText.textContent = `${percentage}%`;
    }
  }

  updateModulesProgress() {
    courseData.curso.modulos.forEach(modulo => {
      const moduleCard = document.querySelector(`[data-module="${modulo.id}"]`);
      if (moduleCard && modulo.lecciones) {
        const totalLessons = modulo.lecciones.length;
        const completedLessons = modulo.lecciones.filter(leccion => 
          this.completedLessons.has(leccion.id)
        ).length;
        const modulePercentage = Math.round((completedLessons / totalLessons) * 100);
        
        const progressFill = moduleCard.querySelector('.module-progress-fill');
        const lessonsCount = moduleCard.querySelector('.module-lessons-count');
        
        if (progressFill) {
          progressFill.style.width = `${modulePercentage}%`;
        }
        
        if (lessonsCount) {
          lessonsCount.textContent = `${completedLessons}/${totalLessons} lecciones completadas`;
        }
      }
    });
  }

  showCertificate() {
    const modal = document.getElementById('certificate-modal');
    const dateElement = document.getElementById('completion-date');
    
    if (modal && dateElement) {
      dateElement.textContent = new Date().toLocaleDateString('es-ES');
      modal.classList.remove('hidden');
    }
  }
}

// UI Manager
class UIManager {
  constructor(appState) {
    this.appState = appState;
    this.markdownConverter = new MarkdownConverter();
  }

  init() {
    this.setupEventListeners();
    this.renderModulesList();
    this.renderModulesOverview();
    this.updateProgress();
    this.setupTheme();
    this.showDashboard();
  }

  setupEventListeners() {
    // Navigation - Fixed implementation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const view = e.currentTarget.dataset.view;
        console.log('Navigation clicked:', view);
        if (view) {
          this.switchView(view);
        }
      });
    });

    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => this.toggleTheme());
    }

    // Search
    const searchInput = document.getElementById('global-search');
    const searchBtn = document.querySelector('.search-btn');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => this.handleSearch(e.target.value));
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.handleSearch(e.target.value);
        }
      });
    }
    if (searchBtn) {
      searchBtn.addEventListener('click', () => {
        const query = searchInput ? searchInput.value : '';
        this.handleSearch(query);
      });
    }

    // Lesson navigation
    const prevBtn = document.getElementById('prev-lesson');
    const nextBtn = document.getElementById('next-lesson');
    const markCompleteBtn = document.getElementById('mark-complete');
    
    if (prevBtn) prevBtn.addEventListener('click', () => this.navigateLesson('prev'));
    if (nextBtn) nextBtn.addEventListener('click', () => this.navigateLesson('next'));
    if (markCompleteBtn) markCompleteBtn.addEventListener('click', () => this.markCurrentLessonComplete());

    // Lesson interactions
    const favoriteBtn = document.getElementById('favorite-btn');
    const saveNotesBtn = document.getElementById('save-notes');
    
    if (favoriteBtn) favoriteBtn.addEventListener('click', () => this.toggleCurrentLessonFavorite());
    if (saveNotesBtn) saveNotesBtn.addEventListener('click', () => this.saveCurrentLessonNotes());

    // Markdown playground
    const markdownInput = document.getElementById('markdown-input');
    if (markdownInput) {
      markdownInput.addEventListener('input', (e) => this.updateMarkdownPreview(e.target.value));
    }

    // Certificate modal
    const certificateModal = document.getElementById('certificate-modal');
    const closeBtn = certificateModal?.querySelector('.modal-close');
    const downloadBtn = document.getElementById('download-certificate');
    const shareBtn = document.getElementById('share-certificate');
    
    if (closeBtn) closeBtn.addEventListener('click', () => certificateModal.classList.add('hidden'));
    if (downloadBtn) downloadBtn.addEventListener('click', () => this.downloadCertificate());
    if (shareBtn) shareBtn.addEventListener('click', () => this.shareCertificate());

    // Continue learning button
    const continueBtn = document.getElementById('continue-learning');
    if (continueBtn) {
      continueBtn.addEventListener('click', () => this.continueFromLastLesson());
    }

    // Click outside modal to close
    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('modal')) {
        e.target.classList.add('hidden');
      }
    });
  }

  setupTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    document.documentElement.setAttribute('data-color-scheme', this.appState.isDarkMode ? 'dark' : 'light');
    if (themeToggle) {
      themeToggle.textContent = this.appState.isDarkMode ? '☀️' : '🌙';
    }
  }

  toggleTheme() {
    this.appState.isDarkMode = !this.appState.isDarkMode;
    document.documentElement.setAttribute('data-color-scheme', this.appState.isDarkMode ? 'dark' : 'light');
    
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.textContent = this.appState.isDarkMode ? '☀️' : '🌙';
    }
  }

  switchView(viewName) {
    console.log('Switching to view:', viewName);
    
    // Update navigation
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });
    
    const activeNavItem = document.querySelector(`[data-view="${viewName}"]`);
    if (activeNavItem) {
      activeNavItem.classList.add('active');
    }

    // Update content views
    document.querySelectorAll('.content-view').forEach(view => {
      view.classList.remove('active');
    });

    const activeView = document.getElementById(`${viewName}-view`);
    if (activeView) {
      activeView.classList.add('active');
      this.appState.currentView = viewName;

      // Load view-specific content
      if (viewName === 'favorites') {
        this.renderFavorites();
      } else if (viewName === 'notes') {
        this.renderNotes();
      } else if (viewName === 'dashboard') {
        this.renderModulesOverview();
        this.updateProgress();
      }
      
      console.log('Successfully switched to:', viewName);
    } else {
      console.error('View not found:', `${viewName}-view`);
    }
  }

  showDashboard() {
    this.switchView('dashboard');
  }

  renderModulesList() {
    const modulesList = document.getElementById('modules-list');
    if (!modulesList) return;

    modulesList.innerHTML = '';

    courseData.curso.modulos.forEach(modulo => {
      const moduleElement = this.createModuleElement(modulo);
      modulesList.appendChild(moduleElement);
    });
  }

  createModuleElement(modulo) {
    const moduleDiv = document.createElement('div');
    moduleDiv.className = 'module-item';
    moduleDiv.dataset.moduleId = modulo.id;

    const headerDiv = document.createElement('div');
    headerDiv.className = 'module-header';
    headerDiv.innerHTML = `
      <h4 class="module-title">Módulo ${modulo.id}: ${modulo.titulo}</h4>
      <span class="module-toggle">▼</span>
    `;

    const lessonsDiv = document.createElement('div');
    lessonsDiv.className = 'lessons-list';

    if (modulo.lecciones) {
      modulo.lecciones.forEach(leccion => {
        const lessonElement = this.createLessonElement(leccion, modulo.id);
        lessonsDiv.appendChild(lessonElement);
      });
    }

    // Fixed module expansion
    headerDiv.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Module header clicked:', modulo.id);
      
      moduleDiv.classList.toggle('expanded');
      const toggle = headerDiv.querySelector('.module-toggle');
      if (toggle) {
        toggle.textContent = moduleDiv.classList.contains('expanded') ? '▲' : '▼';
      }
    });

    moduleDiv.appendChild(headerDiv);
    moduleDiv.appendChild(lessonsDiv);

    return moduleDiv;
  }

  createLessonElement(leccion, moduleId) {
    const lessonDiv = document.createElement('div');
    lessonDiv.className = 'lesson-item';
    lessonDiv.dataset.lessonId = leccion.id;

    const isCompleted = this.appState.completedLessons.has(leccion.id);
    if (isCompleted) {
      lessonDiv.classList.add('completed');
    }

    const icon = this.getLessonIcon(leccion.tipo);
    lessonDiv.innerHTML = `
      <span class="lesson-icon">${icon}</span>
      <span class="lesson-title">${leccion.titulo}</span>
      ${isCompleted ? '<span class="lesson-status">✓</span>' : ''}
    `;

    lessonDiv.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      console.log('Lesson clicked:', leccion.id);
      this.showLesson(leccion, moduleId);
    });

    return lessonDiv;
  }

  getLessonIcon(tipo) {
    const icons = {
      'video': '📹',
      'texto': '📄',
      'encuesta': '📋',
      'ejercicio': '✏️'
    };
    return icons[tipo] || '📄';
  }

  renderModulesOverview() {
    const modulesOverview = document.getElementById('modules-overview');
    if (!modulesOverview) return;

    modulesOverview.innerHTML = '';

    courseData.curso.modulos.forEach(modulo => {
      const cardDiv = document.createElement('div');
      cardDiv.className = 'module-card';
      cardDiv.dataset.module = modulo.id;

      const totalLessons = modulo.lecciones ? modulo.lecciones.length : 0;
      const completedLessons = modulo.lecciones ? 
        modulo.lecciones.filter(l => this.appState.completedLessons.has(l.id)).length : 0;

      cardDiv.innerHTML = `
        <h3>Módulo ${modulo.id}: ${modulo.titulo}</h3>
        <p>${modulo.descripcion}</p>
        <div class="module-progress">
          <div class="module-progress-fill"></div>
        </div>
        <div class="module-lessons-count">${completedLessons}/${totalLessons} lecciones completadas</div>
      `;

      cardDiv.addEventListener('click', () => {
        if (modulo.lecciones && modulo.lecciones.length > 0) {
          this.showLesson(modulo.lecciones[0], modulo.id);
        }
      });

      modulesOverview.appendChild(cardDiv);
    });

    // Update progress after rendering
    this.appState.updateModulesProgress();
  }

  showLesson(leccion, moduleId) {
    console.log('Showing lesson:', leccion.id, 'from module:', moduleId);
    
    this.appState.currentLesson = { ...leccion, moduleId };
    
    // Update sidebar lesson selection
    document.querySelectorAll('.lesson-item').forEach(item => {
      item.classList.remove('active');
    });
    const activeLessonItem = document.querySelector(`[data-lesson-id="${leccion.id}"]`);
    if (activeLessonItem) {
      activeLessonItem.classList.add('active');
    }

    // Switch to lesson view
    this.switchToLessonView();
    this.renderLessonContent();
  }

  switchToLessonView() {
    // Clear all nav active states
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
    });

    // Hide all content views
    document.querySelectorAll('.content-view').forEach(view => {
      view.classList.remove('active');
    });

    // Show lesson view
    const lessonView = document.getElementById('lesson-view');
    if (lessonView) {
      lessonView.classList.add('active');
      this.appState.currentView = 'lesson';
    }
  }

  renderLessonContent() {
    const lesson = this.appState.currentLesson;
    if (!lesson) return;

    // Find module info
    const modulo = courseData.curso.modulos.find(m => m.id == lesson.moduleId);
    
    // Update breadcrumb
    const currentModuleEl = document.getElementById('current-module');
    const currentLessonEl = document.getElementById('current-lesson');
    
    if (currentModuleEl) {
      currentModuleEl.textContent = `Módulo ${lesson.moduleId}: ${modulo?.titulo || 'Módulo'}`;
    }
    if (currentLessonEl) {
      currentLessonEl.textContent = lesson.titulo;
    }

    // Update lesson header
    const lessonTitleEl = document.getElementById('lesson-title');
    const lessonTypeEl = document.getElementById('lesson-type');
    const lessonDurationEl = document.getElementById('lesson-duration');
    
    if (lessonTitleEl) lessonTitleEl.textContent = lesson.titulo;
    if (lessonTypeEl) lessonTypeEl.textContent = lesson.tipo.charAt(0).toUpperCase() + lesson.tipo.slice(1);
    if (lessonDurationEl) lessonDurationEl.textContent = lesson.duracion || '';

    // Update lesson content
    const lessonBody = document.getElementById('lesson-body');
    if (lessonBody) {
      lessonBody.innerHTML = this.markdownConverter.convert(lesson.contenido || 'Contenido no disponible.');
    }

    // Update interactive elements
    this.updateLessonInteractions();
    
    // Show markdown playground for relevant lessons
    this.toggleMarkdownPlayground();

    // Update navigation buttons
    this.updateLessonNavigation();

    // Load saved notes
    this.loadLessonNotes();

    // Update favorite button
    this.updateFavoriteButton();
  }

  updateLessonInteractions() {
    const lesson = this.appState.currentLesson;
    const markCompleteBtn = document.getElementById('mark-complete');
    
    if (markCompleteBtn && lesson) {
      const isCompleted = this.appState.completedLessons.has(lesson.id);
      markCompleteBtn.textContent = isCompleted ? '✓ Completada' : 'Marcar como completada';
      
      // Update button classes
      if (isCompleted) {
        markCompleteBtn.classList.remove('btn--primary');
        markCompleteBtn.classList.add('btn--secondary');
      } else {
        markCompleteBtn.classList.remove('btn--secondary');
        markCompleteBtn.classList.add('btn--primary');
      }
    }
  }

  toggleMarkdownPlayground() {
    const playground = document.getElementById('markdown-playground');
    const lesson = this.appState.currentLesson;
    
    if (playground && lesson) {
      // Show playground for lessons that mention markdown or have code examples
      const shouldShow = lesson.contenido && (
        lesson.contenido.toLowerCase().includes('markdown') || 
        lesson.contenido.includes('```') ||
        lesson.titulo.toLowerCase().includes('markdown')
      );
      
      playground.style.display = shouldShow ? 'block' : 'none';
      
      // Set some example content if shown
      if (shouldShow) {
        const markdownInput = document.getElementById('markdown-input');
        if (markdownInput && !markdownInput.value) {
          markdownInput.value = "# Ejemplo de Markdown\n\n**Texto en negrita** y *cursiva*\n\n- Lista item 1\n- Lista item 2\n\n`código inline`\n\n> Cita de bloque";
          this.updateMarkdownPreview(markdownInput.value);
        }
      }
    }
  }

  updateMarkdownPreview(markdown) {
    const output = document.getElementById('markdown-output');
    if (output) {
      output.innerHTML = this.markdownConverter.convert(markdown);
    }
  }

  updateLessonNavigation() {
    const lesson = this.appState.currentLesson;
    if (!lesson) return;
    
    const modulo = courseData.curso.modulos.find(m => m.id == lesson.moduleId);
    
    if (!modulo || !modulo.lecciones) return;

    const currentIndex = modulo.lecciones.findIndex(l => l.id === lesson.id);
    const prevBtn = document.getElementById('prev-lesson');
    const nextBtn = document.getElementById('next-lesson');

    if (prevBtn) {
      const canGoPrev = currentIndex > 0;
      prevBtn.disabled = !canGoPrev;
      if (canGoPrev) {
        prevBtn.classList.remove('btn--outline');
        prevBtn.classList.add('btn--secondary');
      } else {
        prevBtn.classList.add('btn--outline');
        prevBtn.classList.remove('btn--secondary');
      }
    }

    if (nextBtn) {
      const canGoNext = currentIndex < modulo.lecciones.length - 1;
      nextBtn.disabled = !canGoNext;
      if (canGoNext) {
        nextBtn.classList.remove('btn--outline');
        nextBtn.classList.add('btn--secondary');
      } else {
        nextBtn.classList.add('btn--outline');
        nextBtn.classList.remove('btn--secondary');
      }
    }
  }

  navigateLesson(direction) {
    const lesson = this.appState.currentLesson;
    if (!lesson) return;
    
    const modulo = courseData.curso.modulos.find(m => m.id == lesson.moduleId);
    
    if (!modulo || !modulo.lecciones) return;

    const currentIndex = modulo.lecciones.findIndex(l => l.id === lesson.id);
    let newIndex;

    if (direction === 'prev' && currentIndex > 0) {
      newIndex = currentIndex - 1;
    } else if (direction === 'next' && currentIndex < modulo.lecciones.length - 1) {
      newIndex = currentIndex + 1;
    } else {
      return; // Can't navigate further
    }

    const nextLesson = modulo.lecciones[newIndex];
    this.showLesson(nextLesson, lesson.moduleId);
  }

  markCurrentLessonComplete() {
    const lesson = this.appState.currentLesson;
    if (lesson) {
      this.appState.markLessonComplete(lesson.id);
      this.updateLessonInteractions();
      
      // Update sidebar
      const lessonElement = document.querySelector(`[data-lesson-id="${lesson.id}"]`);
      if (lessonElement) {
        lessonElement.classList.add('completed');
        if (!lessonElement.querySelector('.lesson-status')) {
          lessonElement.innerHTML += '<span class="lesson-status">✓</span>';
        }
      }
      
      // Update modules overview if we're on dashboard
      this.renderModulesOverview();
    }
  }

  toggleCurrentLessonFavorite() {
    const lesson = this.appState.currentLesson;
    if (lesson) {
      this.appState.toggleFavorite(lesson.id);
      this.updateFavoriteButton();
    }
  }

  updateFavoriteButton() {
    const lesson = this.appState.currentLesson;
    const favoriteBtn = document.getElementById('favorite-btn');
    
    if (favoriteBtn && lesson) {
      const isFavorite = this.appState.favoriteSet.has(lesson.id);
      favoriteBtn.classList.toggle('active', isFavorite);
      favoriteBtn.textContent = isFavorite ? '⭐' : '☆';
    }
  }

  saveCurrentLessonNotes() {
    const lesson = this.appState.currentLesson;
    const notesTextarea = document.getElementById('lesson-notes');
    
    if (lesson && notesTextarea) {
      const notes = notesTextarea.value.trim();
      this.appState.saveNotes(lesson.id, notes);
      
      // Show confirmation
      const saveBtn = document.getElementById('save-notes');
      if (saveBtn) {
        const originalText = saveBtn.textContent;
        const originalClass = saveBtn.className;
        saveBtn.textContent = '✓ Guardado';
        saveBtn.className = originalClass.replace('btn--secondary', '') + ' btn--success';
        
        setTimeout(() => {
          saveBtn.textContent = originalText;
          saveBtn.className = originalClass;
        }, 2000);
      }
    }
  }

  loadLessonNotes() {
    const lesson = this.appState.currentLesson;
    const notesTextarea = document.getElementById('lesson-notes');
    
    if (lesson && notesTextarea) {
      const savedNotes = this.appState.notesData.get(lesson.id) || '';
      notesTextarea.value = savedNotes;
    }
  }

  continueFromLastLesson() {
    // Find first incomplete lesson
    for (const modulo of courseData.curso.modulos) {
      if (modulo.lecciones) {
        for (const leccion of modulo.lecciones) {
          if (!this.appState.completedLessons.has(leccion.id)) {
            this.showLesson(leccion, modulo.id);
            return;
          }
        }
      }
    }
    
    // If all lessons are complete, show first lesson
    const firstModulo = courseData.curso.modulos[0];
    if (firstModulo && firstModulo.lecciones && firstModulo.lecciones.length > 0) {
      this.showLesson(firstModulo.lecciones[0], firstModulo.id);
    }
  }

  renderFavorites() {
    const favoritesList = document.getElementById('favorites-list');
    if (!favoritesList) return;

    if (this.appState.favoriteSet.size === 0) {
      favoritesList.innerHTML = '<p class="empty-state">No tienes lecciones favoritas aún. Marca algunas lecciones como favoritas para verlas aquí.</p>';
      return;
    }

    favoritesList.innerHTML = '';

    this.appState.favoriteSet.forEach(lessonId => {
      const lesson = this.findLessonById(lessonId);
      if (lesson) {
        const favoriteDiv = document.createElement('div');
        favoriteDiv.className = 'favorite-item';
        favoriteDiv.innerHTML = `
          <h3>${lesson.titulo}</h3>
          <p>Módulo ${lesson.moduleId} • ${lesson.tipo} • ${lesson.duracion || ''}</p>
        `;
        
        favoriteDiv.addEventListener('click', () => {
          this.showLesson(lesson, lesson.moduleId);
        });
        
        favoritesList.appendChild(favoriteDiv);
      }
    });
  }

  renderNotes() {
    const notesList = document.getElementById('notes-list');
    if (!notesList) return;

    if (this.appState.notesData.size === 0) {
      notesList.innerHTML = '<p class="empty-state">No tienes notas guardadas aún. Escribe notas en las lecciones para verlas aquí.</p>';
      return;
    }

    notesList.innerHTML = '';

    this.appState.notesData.forEach((notes, lessonId) => {
      if (notes.trim()) {
        const lesson = this.findLessonById(lessonId);
        if (lesson) {
          const noteDiv = document.createElement('div');
          noteDiv.className = 'note-item';
          noteDiv.innerHTML = `
            <h3>${lesson.titulo}</h3>
            <p class="note-preview">${notes.substring(0, 150)}${notes.length > 150 ? '...' : ''}</p>
          `;
          
          noteDiv.addEventListener('click', () => {
            this.showLesson(lesson, lesson.moduleId);
          });
          
          notesList.appendChild(noteDiv);
        }
      }
    });
  }

  findLessonById(lessonId) {
    for (const modulo of courseData.curso.modulos) {
      if (modulo.lecciones) {
        const lesson = modulo.lecciones.find(l => l.id === lessonId);
        if (lesson) {
          return { ...lesson, moduleId: modulo.id };
        }
      }
    }
    return null;
  }

  handleSearch(query) {
    if (!query.trim()) {
      return;
    }

    const results = [];
    const searchQuery = query.toLowerCase();

    courseData.curso.modulos.forEach(modulo => {
      if (modulo.lecciones) {
        modulo.lecciones.forEach(leccion => {
          const titleMatch = leccion.titulo.toLowerCase().includes(searchQuery);
          const contentMatch = leccion.contenido && leccion.contenido.toLowerCase().includes(searchQuery);
          
          if (titleMatch || contentMatch) {
            results.push({
              lesson: leccion,
              moduleId: modulo.id,
              moduleTitle: modulo.titulo,
              match: titleMatch ? 'titulo' : 'contenido'
            });
          }
        });
      }
    });

    // Show search results
    if (results.length > 0) {
      this.showSearchResults(results);
    } else {
      alert(`No se encontraron resultados para "${query}"`);
    }
  }

  showSearchResults(results) {
    // For now, just show the first result
    if (results.length > 0) {
      const firstResult = results[0];
      this.showLesson(firstResult.lesson, firstResult.moduleId);
      
      if (results.length > 1) {
        console.log(`Se encontraron ${results.length} resultados. Mostrando el primero.`);
      }
    }
  }

  updateProgress() {
    this.appState.updateProgress();
  }

  downloadCertificate() {
    // Create a simple text certificate
    const certificateText = `
CERTIFICADO DE FINALIZACIÓN

Se certifica que el usuario ha completado exitosamente el
CURSO COMPLETO DE OBSIDIAN

Dominando la gestión personal del conocimiento y las herramientas avanzadas de Obsidian

Fecha de finalización: ${new Date().toLocaleDateString('es-ES')}
Progreso: ${this.appState.getCompletionPercentage()}%

¡Felicitaciones por tu dedicación y esfuerzo!
    `;

    const blob = new Blob([certificateText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'certificado-obsidian.txt';
    link.click();
    window.URL.revokeObjectURL(url);
  }

  shareCertificate() {
    const shareText = `¡Acabo de completar el Curso Completo de Obsidian! 🎓\n\nProgreso: ${this.appState.getCompletionPercentage()}%\n\n#Obsidian #PKM #AprendizajeContinuo`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Completé el Curso de Obsidian',
        text: shareText,
        url: window.location.href
      }).catch(err => {
        console.log('Error sharing:', err);
        this.copyToClipboard(shareText);
      });
    } else {
      this.copyToClipboard(shareText);
    }
  }

  copyToClipboard(text) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        alert('Texto copiado al portapapeles');
      });
    } else {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        alert('Texto copiado al portapapeles');
      } catch (err) {
        alert('Error al copiar el texto');
      }
      document.body.removeChild(textArea);
    }
  }
}

// Simple Markdown Converter
class MarkdownConverter {
  convert(markdown) {
    if (!markdown) return '';
    
    let html = markdown
      // Code blocks first (to avoid conflicts)
      .replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
      // Headers
      .replace(/^### (.*$)/gm, '<h3>$1</h3>')
      .replace(/^## (.*$)/gm, '<h2>$1</h2>')
      .replace(/^# (.*$)/gm, '<h1>$1</h1>')
      // Bold and italic (order matters)
      .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      // Strikethrough and highlight
      .replace(/~~(.*?)~~/g, '<del>$1</del>')
      .replace(/==(.*?)==/g, '<mark>$1</mark>')
      // Inline code (after code blocks)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      // Links
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank">$1</a>')
      // Lists (basic implementation)
      .replace(/^\s*[-*+]\s+(.+)$/gm, '<li>$1</li>')
      // Wrap consecutive list items in ul
      .replace(/(<li>.*<\/li>)(\n<li>.*<\/li>)*/g, '<ul>$&</ul>')
      // Blockquotes
      .replace(/^>\s+(.+)$/gm, '<blockquote>$1</blockquote>')
      // Line breaks and paragraphs
      .replace(/\n\n/g, '</p><p>')
      .replace(/^(?!<[h1-6]|<ul|<ol|<li|<blockquote|<pre|<\/)/gm, '<p>')
      .replace(/(?<!>)$/gm, '</p>')
      // Clean up empty paragraphs and malformed tags
      .replace(/<p><\/p>/g, '')
      .replace(/<p>(<[h1-6])/g, '$1')
      .replace(/<p>(<ul)/g, '$1')
      .replace(/<p>(<ol)/g, '$1')
      .replace(/<p>(<blockquote)/g, '$1')
      .replace(/<p>(<pre)/g, '$1')
      .replace(/(<\/[h1-6]>)<\/p>/g, '$1')
      .replace(/(<\/ul>)<\/p>/g, '$1')
      .replace(/(<\/ol>)<\/p>/g, '$1')
      .replace(/(<\/blockquote>)<\/p>/g, '$1')
      .replace(/(<\/pre>)<\/p>/g, '$1');

    return html;
  }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM Content Loaded - Initializing Obsidian Course App');
  
  const appState = new AppState();
  const uiManager = new UIManager(appState);
  
  uiManager.init();
  
  // Make globally available for debugging
  window.obsidianApp = { appState, uiManager };
  
  console.log('Obsidian Course App initialized successfully');
});