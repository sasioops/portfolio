// All site content lives here, drawn from Sasidhar's resume.

export const profile = {
  firstName: 'Sasidhar',
  lastName: 'Behara',
  role: 'DevOps engineer',
  location: 'Hyderabad, Telangana',
  email: 'beharasasi28@gmail.com',
  linkedin: 'https://www.linkedin.com/in/satyaram-sasidhar-behara-7b952b20b/',
  // Left off the public page on purpose. Add it here to show it in Contact.
  phone: '',
  intro:
    'Two years of keeping Azure and Kubernetes workloads healthy at TECH5: building the pipelines, shipping the containers and answering the page when production needs someone.',
}

// The delivery path Sasidhar runs day to day, shown in the hero.
export const pipeline = [
  { tool: 'Git', step: 'Commit and merge' },
  { tool: 'Azure DevOps', step: 'Build and test' },
  { tool: 'ACR', step: 'Push the image' },
  { tool: 'Kubernetes', step: 'Deploy and scale' },
  { tool: 'Grafana', step: 'Watch and alert' },
]

export const experience = {
  company: 'TECH5 India Pvt Ltd',
  title: 'Junior DevOps Engineer',
  period: 'August 2024 to present',
  location: 'Hyderabad',
  areas: [
    {
      name: 'Kubernetes operations',
      points: [
        'Operates a multi-node Kubernetes cluster, with working knowledge of AKS and RKE2.',
        'Diagnoses pod failures such as CrashLoopBackOff and OOMKilled, and manages rollouts.',
        'Deploys and scales Docker images, managed with Docker Compose.',
      ],
    },
    {
      name: 'Pipelines and source control',
      points: [
        'Runs and monitors YAML pipelines in Azure DevOps, reviews build logs and helps fix failed builds.',
        'Pushes Docker images to Azure Container Registry through automated pipelines.',
        'Manages branches and merges in Git and Azure Repos.',
      ],
    },
    {
      name: 'Azure and Linux',
      points: [
        'Builds and maintains Azure VMs, App Service, Azure Functions and Storage.',
        'Keeps secrets and credentials in Azure Key Vault, and configures HTTPS with managed TLS certificates.',
        'Administers Linux and Unix hosts, from performance tuning to reclaiming disk space.',
      ],
    },
    {
      name: 'Reliability and incidents',
      points: [
        'Provides L1 infrastructure support, handling escalations within SLA and SLO targets.',
        'Stabilises production with rollback and validation steps, joins the on-call rotation and writes the RCA afterwards.',
        'Tracks incidents and change requests in JIRA.',
      ],
    },
  ],
  // Measured outcomes from the resume.
  results: [
    { figure: '50%', text: 'less manual effort after automating routine tasks in Python' },
    { figure: '50%', text: 'better issue detection after setting up Grafana monitoring and alerts' },
    { figure: '40%', text: 'faster development with AI-assisted tools such as GitHub Copilot' },
  ],
}

export const projects = [
  {
    id: 'vm',
    title: 'A portfolio site, containerised on a Linux VM',
    stack: ['Docker', 'NGINX', 'Linux', 'Azure VM'],
    points: [
      'Deployed a containerised web application on an Azure Linux VM behind NGINX.',
      'Locked the VM down with NSG and firewall rules: only ports 80 and 443 open, SSH restricted.',
      'Automated build and deployment through a CI/CD pipeline.',
    ],
  },
  {
    id: 'vnet',
    title: 'A two-tier Azure network with public and private subnets',
    stack: ['Azure VNet', 'NSG', 'NGINX'],
    points: [
      'Built a VNet with separate subnets and NSGs that keep the private application tier off the internet.',
      'Ran an NGINX web server in the public subnet.',
      'Reached the private VMs only through a jump host, with no public IPs exposed.',
    ],
  },
]

export const toolkit = [
  { group: 'Cloud', items: 'Azure: VMs, App Service, Key Vault, ACR, Functions, Storage. AWS.' },
  { group: 'CI/CD', items: 'Azure DevOps, Git' },
  { group: 'Containers', items: 'Docker, Docker Compose, Kubernetes' },
  { group: 'Infrastructure as code', items: 'Terraform (foundations)' },
  { group: 'Observability', items: 'Grafana, Prometheus, ELK Stack' },
  { group: 'Systems', items: 'Linux, Windows' },
  { group: 'Networking and security', items: 'NGINX, HTTPS, SSL and TLS' },
  { group: 'Scripting and data', items: 'Python, PostgreSQL' },
]

export const credentials = {
  certification: {
    name: 'Microsoft Certified: Azure Fundamentals',
    code: 'AZ-900',
    url: 'https://learn.microsoft.com/api/credentials/share/en-us/SasidharBehara-9232/F8FA1F874A8B70F2?sharingId=54421285C1D46FFC',
  },
  education: [
    {
      school: 'Malla Reddy Institute of Engineering and Technology',
      detail: 'Computer Science and Engineering',
      years: '2019 to 2023',
    },
    { school: 'Sri Chaitanya Junior College', detail: 'Class 12', years: '2017 to 2019' },
    { school: 'Model Mission High School', detail: 'Class 10', years: '2017' },
  ],
}
