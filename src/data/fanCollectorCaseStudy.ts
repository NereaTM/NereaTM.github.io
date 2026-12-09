export const fanCollectorCaseStudy = {
  highlights: ['JWT y permisos por recurso', 'Cloudinary y EmailJS', 'Plantillas y relaciones personales', 'CI/CD con despliegue en EKS'],
  pillars: [
    { id: 'fc-security', title: 'Seguridad', text: 'JWT, contraseñas con BCrypt y permisos por rol y propiedad del recurso.' },
    { id: 'fc-model', title: 'Modelo de datos', text: 'Un catálogo compartido con relaciones y seguimiento independientes para cada usuario.' },
    { id: 'fc-integrations', title: 'Integraciones', text: 'Gestión de imágenes con Cloudinary y envío de correos con EmailJS.' },
    { id: 'fc-deployment', title: 'CI/CD y EKS', text: 'Imágenes Docker y despliegue automatizado de frontend y backend en Kubernetes.' },
  ],
  security: [
    { title: 'Identificar al usuario', text: 'El filtro extrae el Bearer token, valida el JWT y carga la identidad y el rol en el contexto de Spring Security.', evidence: 'security/jwt/JwtAuthenticationFilter.java · security/jwt/JwtService.java' },
    { title: 'Proteger las contraseñas', text: 'El backend utiliza BCryptPasswordEncoder para el hash de contraseñas.', evidence: 'security/config/SecurityConfig.java' },
    { title: 'Autorizar cada operación', text: 'Roles USER, MODS y ADMIN combinados con comprobaciones de creador o dueño de la relación. La API decide quién puede consultar, editar o eliminar cada recurso.', evidence: 'security/auth/Permisos.java · security/auth/CurrentUserResolver.java' },
    { title: 'Respetar la privacidad', text: 'La visibilidad de la colección y la de los registros personales intervienen en el acceso. Ocultar un botón en React no sustituye las comprobaciones del backend.', evidence: 'Permisos.puedeVerUsuarioColeccion · Permisos.puedeVerUsuarioItem' },
  ],
  roles: [
    { name: 'Sin sesión', permissions: 'Consultar contenido público, sin crear ni modificar datos.' },
    { name: 'USER', permissions: 'Gestionar su perfil, sus colecciones y su seguimiento personal de los ítems.' },
    { name: 'MODS', permissions: 'Además de las acciones de USER, editar o eliminar contenido público y gestionar cuentas de otros usuarios. No puede cambiar roles.' },
    { name: 'ADMIN', permissions: 'Administrar el sistema, incluida la gestión de roles de usuario. No puede eliminar su propia cuenta.' },
  ],
  entities: [
    { id: 'collection', title: 'Coleccion', description: 'Define el catálogo, su creador y las opciones de publicación y reutilización. Puede estar vinculada a varios usuarios.', fields: ['creado_por → Usuario', 'es_publica', 'usable_como_plantilla'], relation: 'Coleccion 1:N Item · Usuario N:M Coleccion mediante UsuarioColeccion', evidence: 'domain/Coleccion.java' },
    { id: 'item', title: 'Item', description: 'Define una pieza del catálogo. Su nombre, descripción o rareza pertenecen a la colección, no al seguimiento de una persona.', fields: ['coleccion_plantilla_id → Coleccion', 'nombre · tipo · rareza', 'imagen_url'], relation: 'Item 1:N UsuarioItem', evidence: 'domain/Item.java' },
    { id: 'user', title: 'Usuario', description: 'Identidad del usuario. Puede crear colecciones, unirse a plantillas y mantener sus propios registros.', fields: ['identidad', 'contraseña con hash', 'rol'], relation: 'Usuario 1:N UsuarioColeccion · Usuario 1:N UsuarioItem', evidence: 'domain/Usuario.java' },
    { id: 'membership', title: 'UsuarioColeccion', description: 'Entidad de asociación con información propia: seguir una plantilla no duplica el catálogo. Crea una relación entre el usuario y la colección existente.', fields: ['usuario_id + coleccion_id: combinación única', 'es_favorita · es_creador · es_visible', 'fecha_agregada'], relation: 'Usuario N:1 ← UsuarioColeccion → N:1 Coleccion', evidence: 'domain/UsuarioColeccion.java' },
    { id: 'tracking', title: 'UsuarioItem', description: 'Separa el estado personal de la definición compartida del ítem. Dos usuarios pueden seguir el mismo catálogo con cantidades, notas y estados diferentes.', fields: ['usuario_id + coleccion_id + item_id: combinación única', 'estado · cantidad · notas', 'es_visible · fecha_registro'], relation: 'Usuario + Coleccion + Item → un registro personal por combinación', evidence: 'domain/UsuarioItem.java' },
  ],
  joinFlow: [
    'Resolver el usuario autenticado y comprobar que la operación le corresponde.',
    'Verificar que la colección es pública, reutilizable y que la relación no existe ya.',
    'Crear UsuarioColeccion y los registros UsuarioItem con estado BUSCO y cantidad 0.',
    'Completar la operación en una transacción, conservando el catálogo compartido.',
  ],
  integrations: [
    { title: 'Cloudinary', subtitle: 'Alojamiento y gestión de imágenes', text: 'La API recibe el archivo, comprueba su extensión y el límite de 15 MB, lo sube a Cloudinary y conserva la URL segura devuelta. También implementa el borrado de la imagen externa.', evidence: 'util/ImagenUtil.java' },
    { title: 'EmailJS', subtitle: 'Contacto y newsletter', text: 'El frontend integra el envío de correos mediante plantillas de EmailJS para el formulario de contacto y la suscripción a la newsletter.', evidence: 'src/data/emailService.ts · HomePage · Footer' },
  ],
  pipeline: [
    { title: 'Código en GitHub', text: 'Workflows separados de frontend y backend, configurados para eventos en main.' },
    { title: 'Construcción Docker', text: 'Docker Buildx y builds multietapa: Maven y Java para la API; Node y Nginx para React.' },
    { title: 'Publicación de imágenes', text: 'Etiquetado y subida de las imágenes a Docker Hub mediante GitHub Actions.' },
    { title: 'Acceso a AWS', text: 'Configuración de credenciales de AWS y actualización del kubeconfig del clúster EKS.' },
    { title: 'Despliegue en EKS', text: 'Aplicación de los manifiestos de Kubernetes de frontend y backend con kubectl.' },
  ],
  workflowFiles: ['FanCollector-API/.github/workflows/deploy-back.yaml', 'FanCollector-React/.github/workflows/deploy-front.yaml'],
  tests: 'JUnit, Mockito y MockMvc en backend; Vitest, Testing Library y Playwright en frontend. El repositorio de la API también incluye un workflow de pruebas de integración con Newman, separado de los workflows de despliegue.',
  labStatus: 'Despliegue realizado en AWS EKS. El entorno de prácticas ya no está disponible; los workflows y los manifiestos documentan el trabajo y sus flujos de automatización.',
};
