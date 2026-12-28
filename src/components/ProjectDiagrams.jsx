export function EventDrivenDiagram() {
  return (
    <svg
      viewBox="0 0 640 310"
      width="100%"
      height="100%"
      role="img"
      aria-label="Event-Driven E-Commerce Microservices Architecture Diagram"
      style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace' }}
    >
      <defs>
        <marker id="arrowLimeED" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#b8ff38" />
        </marker>
        <marker id="arrowBlueED" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64a3ff" />
        </marker>
        <marker id="arrowVioletED" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#9e7bff" />
        </marker>
      </defs>

      <rect x="1" y="1" width="638" height="308" fill="#090b0f" stroke="rgba(255,255,255,0.08)" />
      <text x="16" y="22" fill="#5d6470" fontSize="10" letterSpacing="1.2">ARCH // KAFKA · DOCKER COMPOSE · KUBERNETES (MINIKUBE)</text>

      {/* React Frontend */}
      <rect x="20" y="114" width="104" height="68" fill="#0f1319" stroke="rgba(255,255,255,0.22)" />
      <text x="72" y="141" textAnchor="middle" fill="#f3f5f7" fontSize="10" fontWeight="700">REACT + VITE</text>
      <text x="72" y="158" textAnchor="middle" fill="#a1a8b3" fontSize="8.5">Storefront SPA</text>
      <text x="72" y="171" textAnchor="middle" fill="#9e7bff" fontSize="7.5">Keycloak JS</text>

      {/* Arrow Client -> Gateway */}
      <line x1="124" y1="148" x2="156" y2="148" stroke="#b8ff38" strokeWidth="1.2" markerEnd="url(#arrowLimeED)" />

      {/* Spring Cloud Gateway + NGINX */}
      <rect x="160" y="102" width="114" height="92" fill="rgba(184,255,56,0.06)" stroke="#b8ff38" strokeWidth="1.1" />
      <text x="217" y="132" textAnchor="middle" fill="#b8ff38" fontSize="9.5" fontWeight="700">API GATEWAY</text>
      <text x="217" y="148" textAnchor="middle" fill="#f3f5f7" fontSize="8.5">Spring Cloud</text>
      <text x="217" y="164" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">NGINX Ingress</text>
      <text x="217" y="178" textAnchor="middle" fill="#64a3ff" fontSize="7.5">JWT · RBAC</text>

      {/* Keycloak */}
      <rect x="160" y="38" width="114" height="42" fill="#12151c" stroke="#9e7bff" />
      <text x="217" y="57" textAnchor="middle" fill="#9e7bff" fontSize="9" fontWeight="700">KEYCLOAK 26.4</text>
      <text x="217" y="71" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">OIDC · USER / ADMIN</text>
      <line x1="217" y1="80" x2="217" y2="100" stroke="#9e7bff" strokeWidth="1.1" markerEnd="url(#arrowVioletED)" />

      {/* Arrow Gateway -> Order Service */}
      <line x1="274" y1="148" x2="306" y2="148" stroke="#64a3ff" strokeWidth="1.2" markerEnd="url(#arrowBlueED)" />

      {/* Order Service */}
      <rect x="310" y="54" width="128" height="72" fill="#0f1319" stroke="#64a3ff" />
      <text x="374" y="80" textAnchor="middle" fill="#f3f5f7" fontSize="10" fontWeight="700">ORDER SERVICE</text>
      <text x="374" y="96" textAnchor="middle" fill="#a1a8b3" fontSize="8">Java 21 · Spring Boot</text>
      <text x="374" y="112" textAnchor="middle" fill="#64a3ff" fontSize="7.5">MongoDB · Redis Cache</text>

      {/* Apache Kafka */}
      <rect x="310" y="146" width="128" height="48" fill="rgba(245,185,66,0.08)" stroke="#f5b942" />
      <text x="374" y="167" textAnchor="middle" fill="#f5b942" fontSize="9.5" fontWeight="700">APACHE KAFKA</text>
      <text x="374" y="182" textAnchor="middle" fill="#a1a8b3" fontSize="7">OrderCreated / Reserved / Failed</text>

      {/* Arrows Order <-> Kafka */}
      <line x1="354" y1="126" x2="354" y2="144" stroke="#b8ff38" strokeWidth="1.1" markerEnd="url(#arrowLimeED)" />
      <line x1="394" y1="144" x2="394" y2="126" stroke="#64a3ff" strokeWidth="1.1" markerEnd="url(#arrowBlueED)" />

      {/* Inventory Service */}
      <rect x="310" y="214" width="128" height="72" fill="#0f1319" stroke="#b8ff38" />
      <text x="374" y="240" textAnchor="middle" fill="#f3f5f7" fontSize="10" fontWeight="700">INVENTORY SVC</text>
      <text x="374" y="256" textAnchor="middle" fill="#a1a8b3" fontSize="8">Java 21 · @PreAuthorize</text>
      <text x="374" y="272" textAnchor="middle" fill="#b8ff38" fontSize="7.5">Idempotency Barrier</text>

      {/* Arrows Kafka <-> Inventory */}
      <line x1="354" y1="194" x2="354" y2="212" stroke="#b8ff38" strokeWidth="1.1" markerEnd="url(#arrowLimeED)" />
      <line x1="394" y1="212" x2="394" y2="194" stroke="#64a3ff" strokeWidth="1.1" markerEnd="url(#arrowBlueED)" />

      {/* Polyglot Persistence Column */}
      <rect x="478" y="48" width="136" height="44" fill="#12151c" stroke="rgba(100,163,255,0.6)" />
      <text x="546" y="67" textAnchor="middle" fill="#64a3ff" fontSize="9" fontWeight="700">MONGODB</text>
      <text x="546" y="81" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">Order Lifecycle Docs</text>
      <line x1="438" y1="76" x2="478" y2="70" stroke="rgba(255,255,255,0.28)" strokeDasharray="3 2" />

      <rect x="478" y="106" width="136" height="40" fill="#12151c" stroke="rgba(255,107,107,0.55)" />
      <text x="546" y="124" textAnchor="middle" fill="#ff8787" fontSize="9" fontWeight="700">REDIS</text>
      <text x="546" y="138" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">Hot-Path Cache</text>
      <line x1="438" y1="104" x2="478" y2="124" stroke="rgba(255,255,255,0.28)" strokeDasharray="3 2" />

      <rect x="478" y="218" width="136" height="50" fill="#12151c" stroke="rgba(158,123,255,0.7)" />
      <text x="546" y="240" textAnchor="middle" fill="#9e7bff" fontSize="9" fontWeight="700">POSTGRESQL</text>
      <text x="546" y="255" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">ACID Stock + eventId Table</text>
      <line x1="438" y1="246" x2="478" y2="244" stroke="rgba(255,255,255,0.28)" strokeDasharray="3 2" />

      {/* Observability Bar */}
      <rect x="20" y="242" width="254" height="38" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.12)" />
      <text x="147" y="259" textAnchor="middle" fill="#9e7bff" fontSize="8.5" fontWeight="700">PROMETHEUS + MICROMETER</text>
      <text x="147" y="272" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">JVM · HTTP · Kafka · Business Metrics</text>
    </svg>
  );
}

export function StudyNotionDiagram() {
  return (
    <svg
      viewBox="0 0 640 280"
      width="100%"
      height="100%"
      role="img"
      aria-label="StudyNotion LMS Architecture Diagram"
      style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace' }}
    >
      <defs>
        <marker id="arrowLimeSN" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#b8ff38" />
        </marker>
        <marker id="arrowBlueSN" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64a3ff" />
        </marker>
      </defs>

      <rect x="1" y="1" width="638" height="278" fill="#090b0f" stroke="rgba(255,255,255,0.08)" />
      <text x="16" y="22" fill="#5d6470" fontSize="10" letterSpacing="1.2">ARCH // MERN STACK · STUDENT &amp; INSTRUCTOR PORTALS</text>

      {/* React Frontend */}
      <rect x="24" y="88" width="136" height="92" fill="#0f1319" stroke="rgba(255,255,255,0.22)" />
      <text x="92" y="118" textAnchor="middle" fill="#f3f5f7" fontSize="10.5" fontWeight="700">REACT + REDUX</text>
      <text x="92" y="136" textAnchor="middle" fill="#b8ff38" fontSize="8.5">Student Portal</text>
      <text x="92" y="152" textAnchor="middle" fill="#64a3ff" fontSize="8.5">Instructor Portal</text>
      <text x="92" y="168" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">Progress · Analytics</text>

      {/* Arrow UI -> Express */}
      <line x1="160" y1="134" x2="220" y2="134" stroke="#b8ff38" strokeWidth="1.2" markerEnd="url(#arrowLimeSN)" />
      <text x="190" y="125" textAnchor="middle" fill="#b8ff38" fontSize="7.5">JWT / OTP</text>

      {/* Node + Express API */}
      <rect x="224" y="76" width="174" height="116" fill="rgba(184,255,56,0.06)" stroke="#b8ff38" strokeWidth="1.1" />
      <text x="311" y="108" textAnchor="middle" fill="#b8ff38" fontSize="10.5" fontWeight="700">NODE + EXPRESS</text>
      <text x="311" y="126" textAnchor="middle" fill="#f3f5f7" fontSize="8.5">REST API Layer</text>
      <line x1="244" y1="140" x2="378" y2="140" stroke="rgba(255,255,255,0.12)" />
      <text x="311" y="158" textAnchor="middle" fill="#a1a8b3" fontSize="8">Course Publishing</text>
      <text x="311" y="174" textAnchor="middle" fill="#a1a8b3" fontSize="8">OTP · Auth · Enrollment</text>

      {/* External Services */}
      <line x1="398" y1="100" x2="462" y2="74" stroke="#64a3ff" strokeWidth="1.1" markerEnd="url(#arrowBlueSN)" />
      <line x1="398" y1="134" x2="462" y2="134" stroke="#64a3ff" strokeWidth="1.1" markerEnd="url(#arrowBlueSN)" />
      <line x1="398" y1="168" x2="462" y2="196" stroke="#64a3ff" strokeWidth="1.1" markerEnd="url(#arrowBlueSN)" />

      <rect x="466" y="48" width="146" height="50" fill="#12151c" stroke="#9e7bff" />
      <text x="539" y="70" textAnchor="middle" fill="#9e7bff" fontSize="9.5" fontWeight="700">MONGODB</text>
      <text x="539" y="85" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">Users · Courses · Progress</text>

      <rect x="466" y="110" width="146" height="48" fill="#12151c" stroke="#64a3ff" />
      <text x="539" y="131" textAnchor="middle" fill="#64a3ff" fontSize="9.5" fontWeight="700">CLOUDINARY</text>
      <text x="539" y="146" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">Video &amp; Media Uploads</text>

      <rect x="466" y="170" width="146" height="50" fill="#12151c" stroke="#f5b942" />
      <text x="539" y="192" textAnchor="middle" fill="#f5b942" fontSize="9.5" fontWeight="700">RAZORPAY</text>
      <text x="539" y="207" textAnchor="middle" fill="#a1a8b3" fontSize="7.5">Checkout &amp; Enrollment</text>
    </svg>
  );
}

export function MicroservicesDiagram() {
  return (
    <svg
      viewBox="0 0 640 280"
      width="100%"
      height="100%"
      role="img"
      aria-label="ASP.NET Core Microservices Architecture Diagram"
      style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace' }}
    >
      <defs>
        <marker id="arrowLime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#b8ff38" />
        </marker>
        <marker id="arrowBlue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64a3ff" />
        </marker>
      </defs>

      {/* Subtle frame */}
      <rect x="1" y="1" width="638" height="278" fill="#090b0f" stroke="rgba(255,255,255,0.08)" />
      <text x="16" y="22" fill="#5d6470" fontSize="10" letterSpacing="1.2">ARCH // DOCKER COMPOSE NETWORK</text>

      {/* Client */}
      <rect x="24" y="102" width="110" height="68" fill="#0f1319" stroke="rgba(255,255,255,0.2)" />
      <text x="79" y="130" textAnchor="middle" fill="#f3f5f7" fontSize="11" fontWeight="700">REACT + TS</text>
      <text x="79" y="148" textAnchor="middle" fill="#a1a8b3" fontSize="9">Client UI</text>

      {/* Arrow Client -> Gateway */}
      <line x1="134" y1="136" x2="184" y2="136" stroke="#b8ff38" strokeWidth="1.2" markerEnd="url(#arrowLime)" />
      <text x="159" y="128" textAnchor="middle" fill="#b8ff38" fontSize="8">JWT</text>

      {/* Ocelot API Gateway */}
      <rect x="188" y="86" width="128" height="100" fill="rgba(184,255,56,0.06)" stroke="#b8ff38" strokeWidth="1.2" />
      <text x="252" y="122" textAnchor="middle" fill="#b8ff38" fontSize="11" fontWeight="700">OCELOT</text>
      <text x="252" y="140" textAnchor="middle" fill="#f3f5f7" fontSize="10">API Gateway</text>
      <text x="252" y="158" textAnchor="middle" fill="#a1a8b3" fontSize="8">Routing · RBAC</text>

      {/* Arrows Gateway -> Services */}
      <path d="M 316 116 L 368 78" stroke="#64a3ff" strokeWidth="1.2" fill="none" markerEnd="url(#arrowBlue)" />
      <path d="M 316 156 L 368 194" stroke="#64a3ff" strokeWidth="1.2" fill="none" markerEnd="url(#arrowBlue)" />

      {/* UserService */}
      <rect x="372" y="42" width="126" height="68" fill="#0f1319" stroke="#64a3ff" />
      <text x="435" y="70" textAnchor="middle" fill="#f3f5f7" fontSize="10.5" fontWeight="700">UserService</text>
      <text x="435" y="87" textAnchor="middle" fill="#a1a8b3" fontSize="8.5">ASP.NET Core 8</text>
      <text x="435" y="100" textAnchor="middle" fill="#64a3ff" fontSize="8">Identity · Auth</text>

      {/* ProductService */}
      <rect x="372" y="160" width="126" height="68" fill="#0f1319" stroke="#64a3ff" />
      <text x="435" y="188" textAnchor="middle" fill="#f3f5f7" fontSize="10.5" fontWeight="700">ProductService</text>
      <text x="435" y="205" textAnchor="middle" fill="#a1a8b3" fontSize="8.5">ASP.NET Core 8</text>
      <text x="435" y="218" textAnchor="middle" fill="#64a3ff" fontSize="8">Catalog · Orders</text>

      {/* Arrows Services -> DBs */}
      <line x1="498" y1="76" x2="532" y2="76" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 2" />
      <line x1="498" y1="194" x2="532" y2="194" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 2" />

      {/* SQL Server DBs */}
      <rect x="534" y="50" width="84" height="52" fill="#12151c" stroke="rgba(158,123,255,0.7)" />
      <text x="576" y="73" textAnchor="middle" fill="#9e7bff" fontSize="9.5" fontWeight="700">SQL Server</text>
      <text x="576" y="88" textAnchor="middle" fill="#a1a8b3" fontSize="8">Users DB</text>

      <rect x="534" y="168" width="84" height="52" fill="#12151c" stroke="rgba(158,123,255,0.7)" />
      <text x="576" y="191" textAnchor="middle" fill="#9e7bff" fontSize="9.5" fontWeight="700">SQL Server</text>
      <text x="576" y="206" textAnchor="middle" fill="#a1a8b3" fontSize="8">Products DB</text>

      {/* External integrations bar */}
      <rect x="24" y="238" width="292" height="24" fill="rgba(255,255,255,0.02)" stroke="rgba(255,255,255,0.1)" />
      <text x="170" y="254" textAnchor="middle" fill="#a1a8b3" fontSize="8.5">RAZORPAY (HMAC-SHA256 + WEBHOOKS) · CLOUDINARY</text>
    </svg>
  );
}

export function CompilerDiagram() {
  return (
    <svg
      viewBox="0 0 640 280"
      width="100%"
      height="100%"
      role="img"
      aria-label="Contest Compiler Asynchronous Execution Architecture Diagram"
      style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace' }}
    >
      <defs>
        <marker id="arrowLime2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#b8ff38" />
        </marker>
        <marker id="arrowViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#9e7bff" />
        </marker>
      </defs>

      <rect x="1" y="1" width="638" height="278" fill="#090b0f" stroke="rgba(255,255,255,0.08)" />
      <text x="16" y="22" fill="#5d6470" fontSize="10" letterSpacing="1.2">FLOW // ASYNC SUBMISSION &amp; LEADERBOARD SYNC</text>

      {/* Monaco Editor */}
      <rect x="24" y="88" width="132" height="92" fill="#0f1319" stroke="rgba(255,255,255,0.22)" />
      <text x="90" y="122" textAnchor="middle" fill="#f3f5f7" fontSize="11" fontWeight="700">NEXT.JS UI</text>
      <text x="90" y="140" textAnchor="middle" fill="#b8ff38" fontSize="9">Monaco Editor</text>
      <text x="90" y="156" textAnchor="middle" fill="#a1a8b3" fontSize="8">Live Leaderboard</text>

      {/* Arrow UI -> Convex */}
      <line x1="156" y1="134" x2="220" y2="134" stroke="#b8ff38" strokeWidth="1.2" markerEnd="url(#arrowLime2)" />
      <text x="188" y="125" textAnchor="middle" fill="#b8ff38" fontSize="8">SUBMIT</text>

      {/* Convex Backend */}
      <rect x="224" y="70" width="176" height="128" fill="rgba(184,255,56,0.06)" stroke="#b8ff38" strokeWidth="1.2" />
      <text x="312" y="102" textAnchor="middle" fill="#b8ff38" fontSize="11" fontWeight="700">CONVEX BACKEND</text>
      <text x="312" y="122" textAnchor="middle" fill="#f3f5f7" fontSize="9.5">HTTP Actions &amp; APIs</text>
      <line x1="244" y1="136" x2="380" y2="136" stroke="rgba(255,255,255,0.12)" />
      <text x="312" y="154" textAnchor="middle" fill="#a1a8b3" fontSize="8.5">Contests · Participants</text>
      <text x="312" y="170" textAnchor="middle" fill="#a1a8b3" fontSize="8.5">Submissions · Rankings</text>

      {/* Clerk Auth */}
      <rect x="242" y="218" width="140" height="40" fill="#12151c" stroke="#9e7bff" />
      <text x="312" y="242" textAnchor="middle" fill="#9e7bff" fontSize="9.5" fontWeight="700">CLERK + WEBHOOKS</text>
      <line x1="312" y1="218" x2="312" y2="200" stroke="#9e7bff" strokeWidth="1.1" markerEnd="url(#arrowViolet)" />

      {/* Arrow Convex -> JDoodle */}
      <line x1="400" y1="120" x2="466" y2="120" stroke="#64a3ff" strokeWidth="1.2" markerEnd="url(#arrowLime2)" />
      <text x="433" y="112" textAnchor="middle" fill="#64a3ff" fontSize="8">ASYNC</text>
      <line x1="466" y1="150" x2="400" y2="150" stroke="#b8ff38" strokeWidth="1.2" markerEnd="url(#arrowLime2)" />
      <text x="433" y="164" textAnchor="middle" fill="#b8ff38" fontSize="8">RESULT</text>

      {/* JDoodle */}
      <rect x="470" y="90" width="144" height="88" fill="#0f1319" stroke="#64a3ff" />
      <text x="542" y="126" textAnchor="middle" fill="#f3f5f7" fontSize="11" fontWeight="700">JDOODLE API</text>
      <text x="542" y="144" textAnchor="middle" fill="#64a3ff" fontSize="8.5">Code Execution Engine</text>
      <text x="542" y="160" textAnchor="middle" fill="#a1a8b3" fontSize="8">Multi-language Runner</text>
    </svg>
  );
}
