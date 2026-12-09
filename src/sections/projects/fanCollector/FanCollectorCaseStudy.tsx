import { fanCollectorCaseStudy as study } from '../../../data/fanCollectorCaseStudy';
import FanCollectorModel from './FanCollectorModel';
import type { Project } from '../../../types/project';
import ProjectMedia from '../ProjectMedia';
import ProjectLinks from '../ProjectLinks';
import fanCollectorLogo from '../../../assets/projects/fancollector/logo.png';

export default function FanCollectorCaseStudy({ project }: { project: Project }) {
  const media = (...keys: string[]) => project.media.filter(slot => keys.includes(slot.key));
  return (
    <div className="fc-case-study">
      <div className="fc-case-intro">
        <div className="fc-case-brand">
          <img src={fanCollectorLogo} alt="" width={64} height={64} />
          <div>
            <p className="eyebrow">TFG · Desarrollo full stack</p>
            <p className="fc-case-brand-name">FanCollector</p>
          </div>
        </div>
        <h3>Seguridad, datos compartidos<br />y despliegue automatizado.</h3>
        <p>{project.objective}</p>
        <ProjectLinks project={project} />
      </div>
      <nav className="fc-pillar-links" aria-label="Puntos fuertes del TFG">
        {study.pillars.map(pillar => <a href={`#${pillar.id}`} key={pillar.id}><strong>{pillar.title}</strong><span>{pillar.text}</span></a>)}
      </nav>

      <section id="fc-interface" aria-labelledby="fc-interface-title">
        <p className="eyebrow">La aplicación web</p>
        <h3 id="fc-interface-title">Explorar colecciones y seguir cada pieza.</h3>
        <p>El catálogo permite buscar colecciones y filtrar plantillas sin iniciar sesión. La interfaz React conecta esa exploración pública con las colecciones del usuario y su seguimiento personal de cada ítem, con estado y cantidad.</p>
        <div className="project-media-grid fc-interface-media">{media('fancollector/catalogo-publico', 'fancollector/catalogo', 'fancollector/seguimiento').map(slot => <ProjectMedia key={slot.key} slot={slot} />)}</div>
      </section>

      <section id="fc-security" aria-labelledby="fc-security-title">
        <p className="eyebrow">Seguridad</p>
        <h3 id="fc-security-title">Identidad, roles y propiedad del recurso.</h3>
        <div className="fc-evidence-grid">
          {study.security.map(item => <article key={item.title}><h4>{item.title}</h4><p>{item.text}</p><p className="fc-source"><code>{item.evidence}</code></p></article>)}
        </div>
        <h4 className="fc-capture-heading">Una interfaz adaptada al rol</h4>
        <p>El menú de un usuario muestra su perfil; el de administración añade accesos a moderación y gestión de usuarios. Estas capturas muestran la navegación disponible para cada rol.</p>
        <div className="project-media-grid">{media('fancollector/menu-usuario', 'fancollector/menu-admin').map(slot => <ProjectMedia key={slot.key} slot={slot} />)}</div>
        <h4 className="fc-capture-heading">Roles con responsabilidades distintas</h4>
        <p>El panel de administración muestra las cuentas y sus roles. Cada rol define qué acciones puede realizar la persona autenticada.</p>
        <dl className="fc-role-permissions">{study.roles.map(role => <div key={role.name}><dt>{role.name}</dt><dd>{role.permissions}</dd></div>)}</dl>
        {media('fancollector/panel-usuarios').map(slot => <ProjectMedia key={slot.key} slot={slot} />)}
        <h4 className="fc-capture-heading">Autorización por rol y propiedad del recurso</h4>
        <p>USER y MODS tienen permisos delimitados: cada operación depende del rol y, cuando corresponde, de la propiedad del recurso. La interfaz oculta las acciones no permitidas y redirige al intentar acceder a una ruta sin los permisos necesarios. El backend comprueba la autorización también en las peticiones directas a la API.</p>
        <p>La captura de Postman muestra un ejemplo de acceso denegado: un usuario intenta cambiar la contraseña de otro y recibe <strong>403 Forbidden</strong>, con los tres tests del caso superados. Este caso ilustra el control de permisos sobre los recursos.</p>
        {media('fancollector/permisos-403').map(slot => <ProjectMedia key={slot.key} slot={slot} />)}
      </section>

      <section id="fc-model" aria-labelledby="fc-model-title">
        <p className="eyebrow">Arquitectura y persistencia</p>
        <h3 id="fc-model-title">Una plantilla compartida. Muchos seguimientos personales.</h3>
        <p>El reto no era guardar una lista de objetos: había que separar el catálogo de la relación de cada usuario con él. MariaDB y JPA/Hibernate modelan entidades de asociación con atributos y restricciones propias.</p>
        <FanCollectorModel />
        <h4>Qué sucede al unirse a una plantilla</h4>
        <ol className="fc-join-flow">{study.joinFlow.map(step => <li key={step}>{step}</li>)}</ol>
        <p className="fc-source">Implementación: <code>UsuarioColeccionServiceImpl.crearV2</code> · <code>@Transactional</code></p>
        <p>La API se organiza en controladores, DTO, servicios, repositorios y entidades. Las reglas de negocio y autorización se aplican antes de modificar la persistencia.</p>
        {media('fancollector/database').map(slot => <div className="project-detail-media" key={slot.key}><ProjectMedia slot={slot} /></div>)}
      </section>

      <section id="fc-integrations" aria-labelledby="fc-integrations-title">
        <p className="eyebrow">Servicios externos</p>
        <h3 id="fc-integrations-title">Una aplicación conectada a otros servicios.</h3>
        <div className="fc-evidence-grid">
          {study.integrations.map(item => <article key={item.title}><h4>{item.title}</h4><p className="fc-layer-tools">{item.subtitle}</p><p>{item.text}</p><p className="fc-source"><code>{item.evidence}</code></p></article>)}
        </div>
      </section>

      <section id="fc-deployment" aria-labelledby="fc-deployment-title">
        <p className="eyebrow">CI/CD · Docker · AWS EKS</p>
        <h3 id="fc-deployment-title">Del código al clúster, con despliegue automatizado.</h3>
        <p>Frontend y backend tienen sus propios workflows de GitHub Actions y manifiestos de Kubernetes para construir imágenes y desplegar la aplicación en EKS.</p>
        {media('fancollector/arquitectura').map(slot => <div className="project-detail-media" key={slot.key}><ProjectMedia slot={slot} /></div>)}
        <ol className="fc-pipeline">{study.pipeline.map(step => <li key={step.title}><h4>{step.title}</h4><p>{step.text}</p></li>)}</ol>
        <details className="fc-code-evidence"><summary>Archivos que documentan el flujo</summary><ul className="fc-workflow-files">{study.workflowFiles.map(file => <li key={file}><code>{file}</code></li>)}<li><code>k8s/api-deployment.yaml</code> · <code>k8s/react-deployment.yaml</code></li></ul></details>
        <p className="fc-lab-status">{study.labStatus}</p>
        <div className="project-media-grid">{media('fancollector/cicd', 'fancollector/deploy').map(slot => <ProjectMedia key={slot.key} slot={slot} />)}</div>
      </section>

      <section aria-labelledby="fc-testing-title">
        <p className="eyebrow">Pruebas</p>
        <h3 id="fc-testing-title">Comprobar el comportamiento en distintas capas.</h3>
        <p>{study.tests}</p>
      </section>

    </div>
  );
}
