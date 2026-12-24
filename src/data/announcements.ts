
export type AnnouncementCategory =
  | "Product Launch"
  | "Feature Enhancement"
  | "Partnership"
  | "Customer Announcement"
  | "Roadmap & Strategy";

export interface AnnouncementRecord {
  id: string;
  date?: string;
  category: AnnouncementCategory;
  title: string;
  synopsis: string;
  availability: string;
  sourceLabel: string;
  sourceUrl: string;
}

// Individual source links transcribed from the "Individual source" column
// in the AWS re:Invent 2026 announcement inventory document.
const ANNOUNCEMENT_SOURCES: Record<
  string,
  { sourceLabel: string; sourceUrl: string }
> = {
  "amplify": {
    "sourceLabel": "AWS Amplify launch",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/11/reintroducing-aws-amplify-for-web-apps/?utm_source=chatgpt.com"
  },
  "aws-quick": {
    "sourceLabel": "AWS Quick announcement",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/aws-quick-ai-for-work?utm_source=chatgpt.com"
  },
  "kiro-crew": {
    "sourceLabel": "Shared Kiro Crew",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/kiro-crew-shared-ai-agent-enterprise?utm_source=chatgpt.com"
  },
  "project-c2": {
    "sourceLabel": "Project C2 announcement",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/aws-project-c2-finds-bugs-ai-models-miss?utm_source=chatgpt.com"
  },
  "connect-customer": {
    "sourceLabel": "Amazon Connect Customer announcement",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/amazon-connect-new-agentic-ai-capabilities?utm_source=chatgpt.com"
  },
  "ebs-adaptive": {
    "sourceLabel": "EBS Adaptive Volumes",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-adaptive-volumes/?utm_source=chatgpt.com"
  },
  "ebs-multiaz": {
    "sourceLabel": "EBS Multi-AZ Volumes",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-multi-az-volumes/?utm_source=chatgpt.com"
  },
  "amazon-ergo": {
    "sourceLabel": "Amazon Ergo",
    "sourceUrl": "https://www.aboutamazon.com/amazon-ergo?utm_source=chatgpt.com"
  },
  "trainium-graviton-nitro": {
    "sourceLabel": "Trainium3SR, Graviton5 and Nitro v7",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip?utm_source=chatgpt.com"
  },
  "ec2-rubin": {
    "sourceLabel": "EC2 P7-VeraRubin and P7-Rubin",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-ec2-p7-verarubin-rubin-available/?utm_source=chatgpt.com"
  },
  "aws-greenlight": {
    "sourceLabel": "AWS Greenlight",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-greenlight-preview/?utm_source=chatgpt.com"
  },
  "bedrock-gateway": {
    "sourceLabel": "Bedrock Gateway announcement",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-gateway-smart-routing-gated-preview/?utm_source=chatgpt.com"
  },
  "aws-context": {
    "sourceLabel": "AWS Context",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/?utm_source=chatgpt.com"
  },
  "athena-duckdb": {
    "sourceLabel": "Athena powered by DuckDB",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-athena-now-powered-by-duckdb/?utm_source=chatgpt.com"
  },
  "aws-assurance": {
    "sourceLabel": "AWS Assurance",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-assurance-ga/?utm_source=chatgpt.com"
  },
  "graviton5-ec2": {
    "sourceLabel": "C9gn instances · X9g/X9gd instances · I9g/I9ge instances",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/ec2-c9gn-instances-preview/?utm_source=chatgpt.com"
  },
  "mac-instances": {
    "sourceLabel": "EC2 Mac instances",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/ec2-m6-m5-pro-mac-preview/?utm_source=chatgpt.com"
  },
  "openai-daybreak": {
    "sourceLabel": "Daybreak models on Bedrock",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/openai-daybreak-red-6-cyber-blue-6-sol-luna-on-amazon-bedrock/?utm_source=chatgpt.com"
  },
  "glm-54": {
    "sourceLabel": "GLM 5.4 on Bedrock",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-bedrock-glm-5-4/?utm_source=chatgpt.com"
  },
  "ebs-trim": {
    "sourceLabel": "EBS TRIM support",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/11/ebs-trim-command-all-volume-types/?utm_source=chatgpt.com"
  },
  "ai-cost-governance": {
    "sourceLabel": "AI Cost Governance",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/ai-cost-governance/?utm_source=chatgpt.com"
  },
  "agentcore-cost": {
    "sourceLabel": "AgentCore cost visibility",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/agentcore-agent-fleet-cost-visibility/?utm_source=chatgpt.com"
  },
  "cloudwatch-omni": {
    "sourceLabel": "CloudWatch Omni enhancements",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/cloudwatch-omni-agent-observability-v2/?utm_source=chatgpt.com"
  },
  "continuum-agents": {
    "sourceLabel": "Continuum for agents",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-continuum-for-agents-gated-preview/?utm_source=chatgpt.com"
  },
  "continuum-threats": {
    "sourceLabel": "Continuum for threats",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-continuum-for-threats-gated-preview/?utm_source=chatgpt.com"
  },
  "continuum-web": {
    "sourceLabel": "Continuum web app",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-continuum-web-app-gated-preview/?utm_source=chatgpt.com"
  },
  "continuum-supply-chain": {
    "sourceLabel": "Continuum for software supply chain",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/continuum-software-supply-chain-preview/?utm_source=chatgpt.com"
  },
  "continuum-pentest": {
    "sourceLabel": "Continuum penetration testing",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/continuum-continuous-pentest-ga/?utm_source=chatgpt.com"
  },
  "continuum-daybreak": {
    "sourceLabel": "Continuum and Daybreak integration",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/continuum-integrates-openai-daybreak/?utm_source=chatgpt.com"
  },
  "iam-agents": {
    "sourceLabel": "IAM for agents",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-iam-agent-workload-identity/?utm_source=chatgpt.com"
  },
  "eks-agent-identity": {
    "sourceLabel": "EKS agent and workload identity",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/eks-supports-iam-for-agents-preview/?utm_source=chatgpt.com"
  },
  "aurora-s3-tables": {
    "sourceLabel": "Aurora and S3 Tables integration",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-s3-tables-preview/?utm_source=chatgpt.com"
  },
  "aurora-data-groups": {
    "sourceLabel": "Aurora data groups",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/amazon-aurora-data-groups/?utm_source=chatgpt.com"
  },
  "aurora-branching": {
    "sourceLabel": "Aurora database branching",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aurora-postgresql-branching-preview/?utm_source=chatgpt.com"
  },
  "aurora-mysql-groups": {
    "sourceLabel": "Aurora cluster groups",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/announcing-database-cluster-groups-amazon-aurora-mysql-preview/?utm_source=chatgpt.com"
  },
  "ops-agent-response": {
    "sourceLabel": "Ops Agent constellations",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-ops-agent-constellations/?utm_source=chatgpt.com"
  },
  "ops-agent-risk": {
    "sourceLabel": "Ops Agent code change risk analysis",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/?utm_source=chatgpt.com"
  },
  "ops-agent-mitigation": {
    "sourceLabel": "Ops Agent directed mitigation",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-ops-agent-directed-mitigation-plans/?utm_source=chatgpt.com"
  },
  "ops-agent-expertise": {
    "sourceLabel": "Ops Agent domain expertise",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-ops-agent-adds-domain-expertise/?utm_source=chatgpt.com"
  },
  "att-interconnect": {
    "sourceLabel": "AWS–AT&T announcement",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/11/interconnect-last-mile-ga-att/?utm_source=chatgpt.com"
  },
  "pwc-collaboration": {
    "sourceLabel": "PwC collaboration",
    "sourceUrl": "https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-and-aws-to-accelerate-enterprise-scale-agentic-ai.html?utm_source=chatgpt.com"
  },
  "deloitte-modernization": {
    "sourceLabel": "Deloitte collaboration",
    "sourceUrl": "https://www.deloitte.com/us/en/about/press-room/deloitte-aws-help-clients-rebuild-core-systems.html?utm_source=chatgpt.com"
  },
  "cisco-security": {
    "sourceLabel": "Cisco–AWS announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/11/cisco-launches-security-operations-solution-with-aws-for-the-agentic-era?utm_source=chatgpt.com"
  },
  "openai-enterprise": {
    "sourceLabel": "AWS–OpenAI partnership",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/aws-openai-partnership-enterprise-ai?utm_source=chatgpt.com"
  },
  "crowdstrike-collaboration": {
    "sourceLabel": "CrowdStrike–AWS collaboration",
    "sourceUrl": "https://www.crowdstrike.com/en-us/press-releases/crowdstrike-expands-aws-relationship-to-secure-ai/?utm_source=chatgpt.com"
  },
  "anthropic-claude": {
    "sourceLabel": "AWS–Anthropic collaboration",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/aws-anthropic-claude-on-premises-managed-agents?utm_source=chatgpt.com"
  },
  "bolttech-bain": {
    "sourceLabel": "bolttech–Bain collaboration",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/bolttech-accelerates-ai-powered-product-development-and-insurance-program-launches-with-aws-and-bain-company-in-new-collaboration-agreement?utm_source=chatgpt.com"
  },
  "ibm-apac-coe": {
    "sourceLabel": "IBM–AWS announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/ibm-and-aws-launch-apac-center-of-excellence-to-help-enterprises-scale-ai-and-modernize-core-systems?utm_source=chatgpt.com"
  },
  "pixelwerks-mobility": {
    "sourceLabel": "PixelWerks–AWS collaboration",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/pixelwerks-and-aws-collaborate-to-establish-the-luxury-personal-mobility-category?utm_source=chatgpt.com"
  },
  "megaport-interconnect": {
    "sourceLabel": "AWS–Megaport announcement",
    "sourceUrl": "https://aws.amazon.com/about-aws/whats-new/2026/12/interconnect-last-mile-ga-megaport/?utm_source=chatgpt.com"
  },
  "tui-agentic": {
    "sourceLabel": "TUI customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/11/tui-puts-agentic-ai-to-work-across-its-business-with-aws-quick-and-kiro?utm_source=chatgpt.com"
  },
  "bigc-retail": {
    "sourceLabel": "Big C customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/11/big-c-takes-agentic-ai-from-online-to-in-store-floor-with-aws-cutting-fresh-food-waste-by-up-to-5-in-early-pilots?utm_source=chatgpt.com"
  },
  "allianz-gpt": {
    "sourceLabel": "Allianz customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/from-chatbot-to-ai-workspace-how-allianzgpt-evolved-into-the-groups-standard-ai-platform?utm_source=chatgpt.com"
  },
  "mufg-ai": {
    "sourceLabel": "MUFG customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/mufg-works-with-aws-to-drive-transformation-toward-an-ai-native-financial-group-where-all-employees-use-ai-to-accelerate-generative-ai-adoption?utm_source=chatgpt.com"
  },
  "creality-rd": {
    "sourceLabel": "Creality customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/creality-uses-ai-agents-on-aws-to-triple-r-d-efficiency-and-cut-development-cycles-from-weeks-to-days?utm_source=chatgpt.com"
  },
  "stary-video": {
    "sourceLabel": "Stary customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/stary-builds-an-ai-powered-video-production-platform-on-aws-boosts-short-drama-production-efficiency-4x?utm_source=chatgpt.com"
  },
  "mall-policy": {
    "sourceLabel": "The Mall Group customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/thailands-the-mall-group-gives-employees-policy-answers-90-faster-with-an-ai-agent-built-on-aws?utm_source=chatgpt.com"
  },
  "cognition-devin": {
    "sourceLabel": "Cognition and Devin announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/cognition-launches-devin-in-aws-transform-to-help-enterprises-modernize-more-software-at-scale?utm_source=chatgpt.com"
  },
  "central-beauty": {
    "sourceLabel": "Central Department Store announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/central-department-store-reinvents-beauty-retail-with-ai-skin-analysis-on-aws?utm_source=chatgpt.com"
  },
  "cox-automotive": {
    "sourceLabel": "Cox Automotive showcase",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/in-the-skies-and-on-the-road-companies-are-putting-ai-agents-to-work-where-trust-and-accuracy-are-non-negotiable?utm_source=chatgpt.com"
  },
  "delta-governance": {
    "sourceLabel": "Delta Air Lines showcase",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/in-the-skies-and-on-the-road-companies-are-putting-ai-agents-to-work-where-trust-and-accuracy-are-non-negotiable?utm_source=chatgpt.com"
  },
  "disney-robotics": {
    "sourceLabel": "Disney robotic characters",
    "sourceUrl": "https://disneyexperiences.com/anzellans-imagineering-rd-robotic-characters/?utm_source=chatgpt.com"
  },
  "doordash-robotics": {
    "sourceLabel": "DoorDash showcase",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/in-the-skies-and-on-the-road-companies-are-putting-ai-agents-to-work-where-trust-and-accuracy-are-non-negotiable?utm_source=chatgpt.com"
  },
  "marriott-hospitality": {
    "sourceLabel": "Marriott showcase",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/in-the-skies-and-on-the-road-companies-are-putting-ai-agents-to-work-where-trust-and-accuracy-are-non-negotiable?utm_source=chatgpt.com"
  },
  "3m-enterprise-ai": {
    "sourceLabel": "3M customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/3m-expands-its-collaboration-with-aws-to-scale-enterprise-ai?utm_source=chatgpt.com"
  },
  "dhan-tradingcharts": {
    "sourceLabel": "Dhan customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/dhan-launches-tradingcharts-real-time-charting-platform-for-traders-built-with-kiro-and-powered-by-aws?utm_source=chatgpt.com"
  },
  "insta360-editing": {
    "sourceLabel": "Insta360 customer announcement",
    "sourceUrl": "https://press.aboutamazon.com/aws/2026/12/insta360-users-turn-hours-of-footage-into-finished-videos-in-under-a-minute-with-aws-agentic-ai-technology?utm_source=chatgpt.com"
  },
  "trainium4-roadmap": {
    "sourceLabel": "Trainium4 roadmap details",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip?utm_source=chatgpt.com"
  },
  "ai-infrastructure": {
    "sourceLabel": "AWS infrastructure announcements",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/aws-trainium3sr-ai-inference-chip?utm_source=chatgpt.com"
  },
  "discovery-labs": {
    "sourceLabel": "Discovery Labs announcement",
    "sourceUrl": "https://www.aboutamazon.com/news/aws/amazon-discovery-labs-ai-robotics-materials-research?utm_source=chatgpt.com"
  }
};

const createAnnouncement = (
  id: string,
  category: AnnouncementCategory,
  title: string,
  synopsis: string,
  availability = "Not specified"
): AnnouncementRecord => {
  const source = ANNOUNCEMENT_SOURCES[id];

  return {
    id,
    category,
    title,
    synopsis,
    availability,
    sourceLabel: source?.sourceLabel ?? "Source unavailable",
    sourceUrl: source?.sourceUrl ?? "",
  };
};

// --------------------------------------------------
// ANNOUNCEMENTS
// --------------------------------------------------

export const announcements: AnnouncementRecord[] = [
  // --------------------------------------------------
  // PRODUCT LAUNCHES
  // --------------------------------------------------

  createAnnouncement(
    "amplify",
    "Product Launch",
    "AWS Amplify",
    "AWS Amplify provides an integrated environment for building, deploying and hosting modern applications. It brings application development and deployment workflows together, helping developers connect front-end experiences with cloud-based capabilities without having to manage every underlying infrastructure component independently. Its positioning is focused on simplifying the application development lifecycle and accelerating delivery."
  ),

  createAnnouncement(
    "aws-quick",
    "Product Launch",
    "AWS Quick",
    "AWS Quick is positioned as an AI-native productivity offering designed to bring intelligent assistance into everyday business activities. The concept focuses on helping users interact with information, complete tasks and streamline workflows through AI-powered experiences. Its broader relevance lies in extending AI adoption beyond technical teams into general business and productivity use cases."
  ),

  createAnnouncement(
    "kiro-crew",
    "Product Launch",
    "Shared Kiro Crew",
    "Shared Kiro Crew introduces a collaborative dimension to AI-assisted software development. It is intended to help multiple developers work with shared AI-supported development workflows, improving coordination and continuity across team activities. The announcement reflects a broader shift from individual AI coding assistants towards collaborative, team-oriented development environments."
  ),

  createAnnouncement(
    "project-c2",
    "Product Launch",
    "Project Code Confidence (Project C2)",
    "Project Code Confidence focuses on improving trust and confidence in AI-assisted software development. Its stated direction centres on supporting code quality and helping development teams assess the reliability of code produced or modified through AI-enabled workflows. The initiative addresses an important enterprise concern: ensuring that faster AI-assisted development does not come at the expense of software quality and maintainability."
  ),

  createAnnouncement(
    "connect-customer",
    "Product Launch",
    "Amazon Connect Customer",
    "This announcement introduces agentic AI capabilities for Amazon Connect, extending the platform's role in customer service and contact-centre operations. The focus is on using AI-driven agents to support customer interactions and automate parts of service workflows. It reflects the growing use of autonomous and assisted AI capabilities to improve customer experience, operational efficiency and the ability to manage service activities at scale."
  ),

  createAnnouncement(
    "ebs-adaptive",
    "Product Launch",
    "Amazon EBS Adaptive Volumes",
    "Amazon EBS Adaptive Volumes focuses on making block-storage performance and capacity management more responsive to changing workload requirements. The capability is intended to help customers better align storage behaviour with application demands rather than relying entirely on fixed configurations. This is relevant for organisations managing variable workloads that need to balance performance, operational flexibility and storage efficiency."
  ),

  createAnnouncement(
    "ebs-multiaz",
    "Product Launch",
    "Amazon EBS Multi-AZ Volumes",
    "Amazon EBS Multi-AZ Volumes introduces a storage capability centred on multi-Availability Zone requirements. Its focus is on supporting applications that need stronger resilience across availability zones and more robust storage architectures. The announcement is relevant to enterprise workloads where data availability, infrastructure continuity and resilience are important considerations."
  ),

  createAnnouncement(
    "amazon-ergo",
    "Product Launch",
    "Amazon Ergo",
    "Amazon Ergo is listed as a newly announced offering in the re:Invent 2026 announcement inventory. The supplied announcement information identifies the offering but does not provide enough detail to establish its exact functionality, target users or technical capabilities. Its specific positioning and customer use cases should therefore be confirmed against the original announcement before drawing conclusions about its role in the AWS portfolio."
  ),

  createAnnouncement(
    "trainium-graviton-nitro",
    "Product Launch",
    "Trainium3SR, Graviton5 and Nitro v7 advancements",
    "This announcement brings together advancements across three important areas of AWS infrastructure: AI acceleration, custom compute processors and the Nitro system. Trainium advancements support AWS's focus on infrastructure for demanding AI workloads, while Graviton developments extend its custom processor strategy for cloud computing. Nitro improvements are relevant to the underlying architecture supporting performance, security and infrastructure efficiency. Together, these developments reinforce AWS's strategy of differentiating its cloud infrastructure through purpose-built hardware and systems."
  ),

  createAnnouncement(
    "ec2-rubin",
    "Product Launch",
    "Amazon EC2 P7-VeraRubin UltraServers and P7-Rubin instances",
    "These EC2 announcements focus on next-generation accelerated computing infrastructure for demanding AI and high-performance workloads. The UltraServer and instance developments are positioned to expand the compute resources available to customers building and operating large-scale AI applications. Their strategic importance lies in AWS's continued investment in specialised infrastructure to support increasingly intensive model training, inference and other accelerated computing requirements."
  ),

  createAnnouncement(
    "aws-greenlight",
    "Product Launch",
    "AWS Greenlight",
    "AWS Greenlight appears in the supplied announcement inventory as a new AWS offering. The available description does not establish its precise purpose, feature set or intended users. The product's functionality and positioning should be validated using its original announcement before this entry is used to support detailed competitive or technology conclusions."
  ),

  createAnnouncement(
    "bedrock-gateway",
    "Product Launch",
    "Amazon Bedrock Gateway and Smart Routing",
    "Amazon Bedrock Gateway and Smart Routing focus on simplifying how applications access and interact with supported AI models. The gateway concept provides a more centralised way to manage model access, while smart routing is intended to direct requests across available models based on the supported routing approach. These capabilities are relevant to organisations building applications that use multiple models and need a more manageable approach to model selection, access and AI application infrastructure."
  ),

  createAnnouncement(
    "aws-context",
    "Product Launch",
    "AWS Context",
    "AWS Context is identified as a newly announced offering in the supplied re:Invent inventory. The available information does not specify its technical functionality or intended application scenarios. Its exact role within the AWS portfolio should be confirmed from the original announcement before attributing particular data, AI or application capabilities to the offering."
  ),

  createAnnouncement(
    "athena-duckdb",
    "Product Launch",
    "Amazon Athena powered by DuckDB",
    "This announcement brings DuckDB-powered capabilities into the Amazon Athena analytics experience. It points to an effort to extend the ways customers can work with analytical data through a combination of AWS's managed query service and DuckDB-related technology. The development is relevant to data teams looking for flexible analytical workflows and potentially more accessible ways to query and analyse data within their cloud environments."
  ),

  createAnnouncement(
    "aws-assurance",
    "Product Launch",
    "AWS Assurance",
    "AWS Assurance is included as a newly announced offering in the supplied AWS announcement inventory. The available information does not establish its precise scope, intended users or specific capabilities. Its positioning should be checked against the original announcement before making claims about its role in security, compliance, governance or other assurance-related activities."
  ),

  createAnnouncement(
    "graviton5-ec2",
    "Product Launch",
    "New Graviton5 EC2 Instance Families",
    "The new Graviton5-powered EC2 instance families expand AWS's portfolio of compute options based on its custom-designed processors. These instances are intended to give customers additional choices when selecting cloud infrastructure for their applications and workloads. The announcement reinforces AWS's strategy of developing its own processor technology to support performance, efficiency and workload-specific compute requirements."
  ),

  createAnnouncement(
    "mac-instances",
    "Product Launch",
    "Amazon EC2 M6 and M5 Pro Mac Instances",
    "These announcements expand the availability of cloud-based Mac computing through new Amazon EC2 Mac instance options. Such infrastructure is relevant to developers and organisations that need macOS environments for application development, testing, build automation and related workflows. Running these environments on EC2 can support remote access and cloud-based development operations without requiring every team to maintain dedicated local Mac infrastructure."
  ),

  createAnnouncement(
    "openai-daybreak",
    "Product Launch",
    "OpenAI Daybreak Models on Amazon Bedrock",
    "The addition of OpenAI Daybreak models to Amazon Bedrock expands the range of AI models available to AWS customers through the managed model platform. It gives organisations another model option to consider when developing generative AI applications and integrating model capabilities into their workflows. The announcement is strategically relevant because it broadens model choice within the AWS ecosystem and strengthens the importance of multi-model access for enterprise AI development."
  ),

  createAnnouncement(
    "glm-54",
    "Product Launch",
    "GLM 5.4 by Z.ai on Amazon Bedrock",
    "GLM 5.4 from Z.ai adds another model family to the Amazon Bedrock model portfolio. Its inclusion gives AWS customers an additional option to evaluate when selecting models for their generative AI applications. This supports the broader direction of offering customers access to models from multiple providers through a common managed platform, allowing organisations to assess different models against their application requirements."
  ),

  // --------------------------------------------------
  // FEATURE ENHANCEMENTS
  // --------------------------------------------------

  createAnnouncement(
    "ebs-trim",
    "Feature Enhancement",
    "Amazon EBS TRIM Support",
    "Amazon EBS TRIM support introduces an enhancement to storage management for supported workloads. TRIM-related functionality helps communicate information about storage blocks that are no longer in use, which can support more efficient handling of storage resources. The enhancement is relevant to customers seeking better storage management and operational efficiency in environments using supported EBS configurations."
  ),

  createAnnouncement(
    "ai-cost-governance",
    "Feature Enhancement",
    "AI Cost Governance",
    "AI Cost Governance focuses on improving how organisations monitor, understand and manage spending associated with AI workloads. As businesses expand their use of models, agents and generative AI applications, tracking costs across different activities becomes increasingly important. The capability is positioned around strengthening cost visibility and governance, helping organisations make more informed decisions about AI usage and financial accountability."
  ),

  createAnnouncement(
    "agentcore-cost",
    "Feature Enhancement",
    "Amazon Bedrock AgentCore Cost Visibility",
    "This enhancement focuses on improving cost visibility for workloads using Amazon Bedrock AgentCore. It addresses the need to better understand the costs associated with operating AI agents and their supporting workflows. Greater visibility can help teams monitor usage, evaluate operational expenses and make more informed decisions when scaling agent-based applications across business functions."
  ),

  createAnnouncement(
    "cloudwatch-omni",
    "Feature Enhancement",
    "Amazon CloudWatch Omni",
    "The CloudWatch Omni announcement covers enhancements involving agent experiments, cost visibility and service-level objectives. These areas are relevant to teams that need to observe application behaviour, understand operational spending and assess whether services are meeting defined performance expectations. Together, the enhancements point towards a more comprehensive approach to monitoring and managing cloud operations."
  ),

  createAnnouncement(
    "continuum-agents",
    "Feature Enhancement",
    "AWS Continuum for Agents",
    "AWS Continuum for Agents focuses on agent-related workflows within the AWS Continuum portfolio. The announcement indicates an expansion of the offering towards activities involving AI agents, an increasingly important area as enterprises move from basic AI assistants to more autonomous systems. Its detailed capabilities should be validated against the original announcement, but the stated focus highlights the growing importance of managing agent-based workflows."
  ),

  createAnnouncement(
    "continuum-threats",
    "Feature Enhancement",
    "AWS Continuum for Threats",
    "AWS Continuum for Threats is positioned around threat-related workflows within the AWS Continuum portfolio. The focus suggests an emphasis on supporting activities associated with identifying, understanding or responding to security threats. This is relevant to organisations looking to strengthen security operations and coordinate threat-related processes, although the precise functionality should be confirmed from the original product information."
  ),

  createAnnouncement(
    "continuum-web",
    "Feature Enhancement",
    "AWS Continuum Web App",
    "The AWS Continuum Web App represents a web application component associated with the broader Continuum portfolio. Its inclusion indicates a web-based access point for the offering, potentially supporting user interaction with Continuum-related capabilities through an application interface. Specific workflows, integrations and user features should be confirmed against the original announcement."
  ),

  createAnnouncement(
    "continuum-supply-chain",
    "Feature Enhancement",
    "AWS Continuum for Software Supply Chain",
    "AWS Continuum for Software Supply Chain focuses on workflows associated with software supply-chain activities. Software supply chains involve the tools, dependencies and processes used to build and deliver applications, making visibility and security important for development teams. This announcement highlights the relevance of bringing software supply-chain considerations into the wider Continuum portfolio."
  ),

  createAnnouncement(
    "continuum-pentest",
    "Feature Enhancement",
    "AWS Continuum for Penetration Testing",
    "AWS Continuum for Penetration Testing is focused on penetration-testing-related workflows within the Continuum portfolio. Penetration testing helps organisations evaluate the security of applications and systems by identifying potential weaknesses. The announcement reflects the importance of security testing as part of enterprise technology operations, although the specific testing capabilities and supported workflows require confirmation from the original announcement."
  ),

  createAnnouncement(
    "continuum-daybreak",
    "Feature Enhancement",
    "AWS Continuum Integration with OpenAI Daybreak",
    "This announcement describes an integration connecting AWS Continuum capabilities with OpenAI Daybreak. The development signals an effort to bring together capabilities across the two offerings, potentially broadening the workflows supported by the Continuum environment. The exact integration model, supported use cases and technical dependencies should be checked against the original announcement before drawing conclusions about implementation."
  ),

  createAnnouncement(
    "iam-agents",
    "Feature Enhancement",
    "AWS IAM for Agents",
    "AWS IAM for Agents focuses on identity and access management for AI agent-based workloads. As agents increasingly interact with enterprise systems, data and services, organisations need ways to manage what those agents are permitted to access and perform. This enhancement addresses an important enterprise requirement: applying identity, permissions and access-control principles to AI-driven workloads rather than treating agents as unrestricted users."
  ),

  createAnnouncement(
    "eks-agent-identity",
    "Feature Enhancement",
    "Amazon EKS Agent and Workload Identity",
    "This enhancement extends the identity focus to agents and workloads running on Amazon Elastic Kubernetes Service. Identity management is important in containerised environments because applications and automated processes need controlled access to other services and resources. The announcement highlights the need to manage identities and permissions for increasingly complex workloads, including those involving AI agents."
  ),

  createAnnouncement(
    "aurora-s3-tables",
    "Feature Enhancement",
    "Aurora PostgreSQL Integration with Amazon S3 Tables",
    "This announcement introduces an integration between Aurora PostgreSQL and Amazon S3 Tables. Connecting database environments with data stored in S3 Tables can support broader data access and analytical workflows across AWS services. The development is relevant to organisations looking to work across operational database environments and data lake-style architectures, although the exact integration capabilities should be validated from the official technical details."
  ),

  createAnnouncement(
    "aurora-data-groups",
    "Feature Enhancement",
    "Aurora PostgreSQL Data Groups",
    "Aurora PostgreSQL Data Groups introduces a new data-group capability within the Aurora PostgreSQL environment. The announcement indicates an enhancement to how database-related data or resources can be organised and managed. Its practical relevance will depend on the supported use cases and implementation details, which should be confirmed from the original AWS documentation."
  ),

  createAnnouncement(
    "aurora-branching",
    "Feature Enhancement",
    "Aurora PostgreSQL Database Branching",
    "Aurora PostgreSQL Database Branching introduces a branching-oriented capability for database environments. Database branching can be useful when teams need separate development, testing or experimentation environments without disrupting their primary database workflows. The announcement is relevant to developer productivity and database lifecycle management, particularly where teams need greater flexibility when testing changes and working across development stages."
  ),

  createAnnouncement(
    "aurora-mysql-groups",
    "Feature Enhancement",
    "Aurora MySQL Database Cluster Groups",
    "Aurora MySQL Database Cluster Groups introduces a grouping capability for Aurora MySQL database environments. The enhancement is intended to provide an additional way to organise or manage database cluster resources. Its relevance is tied to database administration and operational management, although the precise grouping behaviour and supported configurations should be confirmed using the original product documentation."
  ),

  createAnnouncement(
    "ops-agent-response",
    "Feature Enhancement",
    "AWS Ops Agent – Cross-Team Incident Response",
    "This AWS Ops Agent enhancement focuses on supporting incident response activities across multiple teams. Complex operational incidents often require coordination between engineering, infrastructure and other specialist groups. The stated direction is to support more coordinated response workflows, helping teams work together when investigating and addressing service disruptions."
  ),

  createAnnouncement(
    "ops-agent-risk",
    "Feature Enhancement",
    "AWS Ops Agent – Code Change Risk Analysis",
    "This capability focuses on analysing risks associated with code changes. Understanding the potential impact of a change before it is deployed can help development and operations teams identify issues earlier and make more informed release decisions. The enhancement connects software change management with operational risk assessment, supporting a more proactive approach to maintaining application reliability."
  ),

  createAnnouncement(
    "ops-agent-mitigation",
    "Feature Enhancement",
    "AWS Ops Agent – Directed Mitigation Plans",
    "Directed Mitigation Plans focus on supporting structured responses to operational issues. Rather than treating incident management as a purely reactive process, the capability is positioned around helping teams identify and organise appropriate mitigation activities. This is relevant to organisations looking to improve incident handling, coordinate technical responses and reduce operational disruption."
  ),

  createAnnouncement(
    "ops-agent-expertise",
    "Feature Enhancement",
    "AWS Ops Agent – Expanded Domain Expertise",
    "This enhancement expands the domain expertise associated with AWS Ops Agent. Broader domain knowledge can help an operational agent interpret issues across different technical contexts and support teams dealing with a wider range of operational scenarios. The announcement reflects the growing role of AI-assisted expertise in cloud operations, although the specific domains and capabilities should be verified against the official release."
  ),

  // --------------------------------------------------
  // PARTNERSHIPS
  // --------------------------------------------------

  createAnnouncement(
    "att-interconnect",
    "Partnership",
    "AWS and AT&T – AWS Interconnect Last Mile GA",
    "AWS and AT&T are bringing AWS Interconnect – last mile to general availability through their collaboration. The partnership focuses on extending connectivity between customer environments and AWS infrastructure, addressing the network access requirements of organisations operating across distributed locations. Its significance lies in helping enterprises connect their networks with cloud environments through a collaborative connectivity offering."
  ),

  createAnnouncement(
    "pwc-collaboration",
    "Partnership",
    "AWS and PwC – Three-Year Strategic Collaboration",
    "AWS and PwC have announced a three-year strategic collaboration focused on working together across enterprise technology and cloud-related opportunities. The relationship brings AWS's cloud capabilities together with PwC's consulting and transformation expertise. Its broader relevance is the potential to support organisations pursuing cloud adoption, modernisation and technology-led business transformation."
  ),

  createAnnouncement(
    "deloitte-modernization",
    "Partnership",
    "AWS and Deloitte – Expanded Enterprise Modernization Collaboration",
    "AWS and Deloitte are expanding their collaboration around enterprise modernisation. The partnership combines AWS cloud technologies with Deloitte's consulting and implementation capabilities to support organisations updating legacy systems and transforming technology environments. It highlights the continued role of large consulting partners in helping enterprises move complex workloads and business processes towards modern cloud-based architectures."
  ),

  createAnnouncement(
    "cisco-security",
    "Partnership",
    "AWS and Cisco – Security Operations Solution",
    "AWS and Cisco are collaborating on a security operations solution that brings together capabilities from both technology providers. The focus is on supporting organisations as they manage security operations across increasingly complex technology environments. The partnership is relevant to enterprises seeking to strengthen security workflows and integrate capabilities across cloud infrastructure and security technology."
  ),

  createAnnouncement(
    "openai-enterprise",
    "Partnership",
    "AWS and OpenAI – Expanded Enterprise AI Partnership",
    "The expanded AWS and OpenAI partnership focuses on bringing enterprise AI capabilities to customers through a closer relationship between the two companies. It reflects the growing importance of combining advanced AI models with cloud infrastructure, enterprise services and deployment environments. Strategically, the collaboration strengthens the role of AWS as an environment for organisations looking to develop and scale AI-powered business applications."
  ),

  createAnnouncement(
    "crowdstrike-collaboration",
    "Partnership",
    "AWS and CrowdStrike – Multi-Billion-Dollar Strategic Collaboration",
    "AWS and CrowdStrike have announced a multi-billion-dollar strategic collaboration, highlighting a significant commercial and technology relationship between the companies. The collaboration is focused on bringing together AWS's cloud ecosystem and CrowdStrike's cybersecurity capabilities. Its importance lies in the increasing demand for integrated cloud and security solutions as enterprises modernise infrastructure and strengthen their cyber-defence strategies."
  ),

  createAnnouncement(
    "anthropic-claude",
    "Partnership",
    "AWS and Anthropic – Expanded Claude Collaboration",
    "AWS and Anthropic are expanding their collaboration around Claude and AWS. The relationship reflects the importance of combining foundation-model capabilities with cloud infrastructure and enterprise deployment environments. It is strategically relevant to organisations adopting generative AI, as well as to AWS's broader efforts to provide customers with access to advanced AI models and supporting services."
  ),

  createAnnouncement(
    "bolttech-bain",
    "Partnership",
    "bolttech and Bain & Company – New AWS Collaboration",
    "This collaboration brings together bolttech, Bain & Company and AWS around a new joint initiative. The announcement indicates cooperation involving technology, business expertise and AWS cloud capabilities. Its potential relevance is in supporting business and technology initiatives that require a combination of industry knowledge, strategic consulting and cloud-based infrastructure. Specific deliverables and customer outcomes should be confirmed from the original announcement."
  ),

  createAnnouncement(
    "ibm-apac-coe",
    "Partnership",
    "IBM and AWS – APAC Center of Excellence",
    "IBM and AWS are establishing an APAC Center of Excellence through their ongoing relationship. A Center of Excellence can provide a focal point for building expertise, developing solutions and supporting customers across a technology ecosystem. The announcement highlights the importance of regional collaboration in strengthening cloud capabilities and helping organisations across Asia-Pacific pursue technology modernisation and adoption."
  ),

  createAnnouncement(
    "pixelwerks-mobility",
    "Partnership",
    "PixelWerks and AWS – Luxury Personal Mobility Collaboration",
    "PixelWerks and AWS are collaborating in the luxury personal mobility space. The announcement brings a mobility-focused business initiative together with AWS cloud capabilities, highlighting the role of cloud technology in supporting specialised mobility experiences and services. The precise solution, customer proposition and underlying technologies should be validated against the original announcement before drawing more specific conclusions."
  ),

  createAnnouncement(
    "megaport-interconnect",
    "Partnership",
    "AWS and Megaport – AWS Interconnect Last Mile GA",
    "AWS and Megaport are bringing AWS Interconnect – last mile to general availability through their collaboration. The offering is focused on connectivity between customer networks and AWS environments, addressing the needs of organisations with distributed infrastructure and cloud networking requirements. The partnership strengthens the ecosystem of connectivity providers supporting enterprise access to AWS services."
  ),

  // --------------------------------------------------
  // CUSTOMER ANNOUNCEMENTS AND SHOWCASES
  // --------------------------------------------------

  createAnnouncement(
    "tui-agentic",
    "Customer Announcement",
    "TUI – Agentic AI Across Development and Business Teams",
    "TUI showcased the use of agentic AI across software development and business teams. The example highlights how AI agents can support activities beyond individual employee assistance by contributing to workflows across different organisational functions. It illustrates the potential of agentic AI to improve productivity, support software development activities and extend AI adoption into broader business operations."
  ),

  createAnnouncement(
    "bigc-retail",
    "Customer Announcement",
    "Big C – Agentic AI in Retail Operations",
    "Big C's customer showcase highlights the application of agentic AI within retail operations. The use case demonstrates the growing interest in applying AI agents to business processes in the retail sector, where organisations manage complex activities across stores, customers and operational teams. It provides an example of how retailers are exploring AI to support operational efficiency and more responsive business workflows."
  ),

  createAnnouncement(
    "allianz-gpt",
    "Customer Announcement",
    "Allianz – AllianzGPT Becomes a Group-Wide AI Workspace",
    "Allianz is positioning AllianzGPT as a group-wide AI workspace for employees across the organisation. The announcement highlights a move towards making AI capabilities available beyond isolated pilots or individual teams, supporting broader enterprise adoption. It demonstrates how a large financial services organisation is exploring a shared AI environment to bring intelligent assistance into everyday employee workflows."
  ),

  createAnnouncement(
    "mufg-ai",
    "Customer Announcement",
    "MUFG – AI-Native Financial Group Transformation",
    "MUFG showcased its AI-native transformation strategy across financial services. The announcement points to a broader organisational approach to embedding AI into business operations rather than limiting adoption to standalone experiments. It is relevant to the financial services sector, where institutions are exploring AI to improve productivity, modernise processes and support new digital capabilities while operating within complex enterprise environments."
  ),

  createAnnouncement(
    "creality-rd",
    "Customer Announcement",
    "Creality – AI Agents for R&D and Product Development",
    "Creality's showcase focuses on using AI agents in research and development and product development workflows. The example highlights the potential for agentic systems to support activities involved in exploring ideas, developing products and coordinating technical work. It demonstrates how AI adoption is extending into specialised engineering and innovation processes rather than remaining limited to general-purpose productivity tasks."
  ),

  createAnnouncement(
    "stary-video",
    "Customer Announcement",
    "Stary – AI-Powered Video Production",
    "Stary's customer showcase highlights the use of AI-powered workflows in video production. The example reflects how generative AI can be applied to creative and media-related activities, potentially supporting more efficient content creation processes. It demonstrates the growing relevance of AI technologies in production environments where teams need to manage creative workflows and deliver content at scale."
  ),

  createAnnouncement(
    "mall-policy",
    "Customer Announcement",
    "The Mall Group – Employee Policy Assistant",
    "The Mall Group showcased an employee-facing policy assistant designed to make organisational policy information easier to access. Such an assistant can help employees find relevant internal guidance and understand company procedures through a more accessible conversational experience. The use case demonstrates how enterprise AI assistants can be applied to internal knowledge access and employee support."
  ),

  createAnnouncement(
    "cognition-devin",
    "Customer Announcement",
    "Cognition – Devin Integration with AWS Transform",
    "This showcase highlights an integration involving Cognition's Devin and AWS Transform. The announcement brings AI-assisted software development into the context of enterprise transformation activities. It is relevant to organisations exploring how AI coding agents can contribute to modernisation work, software engineering processes and the transformation of existing technology environments. Specific integration capabilities should be checked against the original announcement."
  ),

  createAnnouncement(
    "central-beauty",
    "Customer Announcement",
    "Central Department Store – AI-Powered Beauty and Skin Analysis",
    "Central Department Store showcased an AI-powered beauty and skin analysis experience for retail customers. The use case applies AI to a customer-facing retail interaction, helping connect digital analysis capabilities with personalised beauty-related experiences. It illustrates how retailers are exploring AI to make product discovery and customer engagement more interactive and tailored to individual needs."
  ),

  createAnnouncement(
    "cox-automotive",
    "Customer Announcement",
    "Cox Automotive – Enterprise-Wide AI and Agentic Development",
    "Cox Automotive's showcase focuses on enterprise-wide AI adoption and agentic development. The announcement reflects an organisational approach to applying AI across business and technology activities, rather than restricting its use to a single team or project. It highlights the growing role of AI agents in enterprise development environments and the importance of scaling AI adoption across complex organisations."
  ),

  createAnnouncement(
    "delta-governance",
    "Customer Announcement",
    "Delta Air Lines – Governance and Safeguards for AI Agents",
    "Delta Air Lines highlighted the importance of governance and safeguards when deploying AI agents. As organisations introduce agents into business processes, they need appropriate oversight to manage access, actions and potential operational risks. This customer example emphasises that successful enterprise AI adoption requires not only capable agents but also governance frameworks and safeguards to support responsible deployment."
  ),

  createAnnouncement(
    "disney-robotics",
    "Customer Announcement",
    "Disney – Autonomous Robotic Characters",
    "Disney showcased autonomous robotic characters, highlighting the use of robotics and intelligent systems in interactive experiences. The example demonstrates how autonomous behaviour can contribute to more dynamic character interactions in entertainment and themed environments. It reflects the intersection of AI, robotics and experiential technology, where intelligent systems can support more responsive and engaging physical experiences."
  ),

  createAnnouncement(
    "doordash-robotics",
    "Customer Announcement",
    "DoorDash – AI Training for Delivery Robotics",
    "DoorDash's customer example focuses on applying AI training to delivery robotics. The use case highlights the role of AI in developing and improving the capabilities of robotic systems used in delivery-related environments. It demonstrates how AI can extend beyond digital applications into physical-world operations, where intelligent systems need to support navigation, task execution and real-world service workflows."
  ),

  createAnnouncement(
    "marriott-hospitality",
    "Customer Announcement",
    "Marriott International – AI-Powered Hospitality Experiences",
    "Marriott International showcased AI-powered experiences in the hospitality sector. The announcement highlights the potential for AI to support customer interactions and service experiences in an industry where personalisation and service quality are important. It provides an example of how hospitality organisations are exploring AI to improve guest-facing experiences and support the delivery of services across their operations."
  ),

  createAnnouncement(
    "3m-enterprise-ai",
    "Customer Announcement",
    "3M – Enterprise AI Deployment at Scale",
    "3M's customer example focuses on deploying AI across the enterprise. The showcase highlights the challenge and opportunity of moving AI adoption from isolated use cases towards broader organisational implementation. It is relevant to large enterprises seeking to integrate AI into business processes, employee workflows and technology environments while establishing the foundations needed to scale adoption."
  ),

  createAnnouncement(
    "dhan-tradingcharts",
    "Customer Announcement",
    "Dhan – TradingCharts Platform Built with Kiro",
    "Dhan showcased its TradingCharts platform built using Kiro. The example demonstrates how AI-assisted development tools can contribute to building real-world software products and digital experiences. It provides a practical customer use case for Kiro in application development and highlights the potential of AI-enabled development environments to support product creation and engineering workflows."
  ),

  createAnnouncement(
    "insta360-editing",
    "Customer Announcement",
    "Insta360 – Agentic AI Video Editing",
    "Insta360's showcase highlights the application of agentic AI to video editing workflows. The use case points towards AI systems supporting more than individual editing actions by contributing to connected creative processes. It demonstrates the potential for agentic capabilities to streamline video production and editing activities, particularly in content environments where creators need to manage increasingly complex media workflows."
  ),

  // --------------------------------------------------
  // ROADMAP AND STRATEGIC DISCLOSURES
  // --------------------------------------------------

  createAnnouncement(
    "trainium4-roadmap",
    "Roadmap & Strategy",
    "Trainium4 Performance Roadmap",
    "The Trainium4 performance roadmap provides a forward-looking view of AWS's continued development of its custom AI accelerator portfolio. The disclosure signals ongoing investment in purpose-built infrastructure to support the computational requirements of increasingly demanding AI workloads. It is strategically important because custom silicon is a key part of AWS's approach to improving infrastructure differentiation and supporting customers with large-scale AI training and inference needs."
  ),

  createAnnouncement(
    "ai-infrastructure",
    "Roadmap & Strategy",
    "AWS Expansion of AI Infrastructure Strategy",
    "This strategic disclosure outlines AWS's direction for expanding its AI infrastructure capabilities. It reflects the growing infrastructure requirements associated with the development and deployment of generative AI, including demand for specialised compute and supporting cloud resources. The announcement is relevant to AWS's long-term competitive positioning as hyperscalers invest in infrastructure designed to support increasingly large and complex AI workloads."
  ),

  createAnnouncement(
    "discovery-labs",
    "Roadmap & Strategy",
    "AWS Discovery Labs",
    "AWS Discovery Labs is identified as a research-oriented initiative rather than a standalone cloud service launch. Its inclusion points to AWS's broader focus on exploration, experimentation and the development of new technology concepts. The initiative should be viewed in the context of AWS's longer-term innovation activities, with its specific research areas, objectives and outputs requiring confirmation from the original announcement."
  ),
];

// --------------------------------------------------
// CATEGORY FILTERS
// --------------------------------------------------

export const announcementCategories: AnnouncementCategory[] = [
  "Product Launch",
  "Feature Enhancement",
  "Partnership",
  "Customer Announcement",
  "Roadmap & Strategy",
];

// --------------------------------------------------
// ANNOUNCEMENT STATISTICS
// --------------------------------------------------

export const announcementStats = {
  total: announcements.length,

  productLaunches: announcements.filter(
    (item) => item.category === "Product Launch"
  ).length,

  featureEnhancements: announcements.filter(
    (item) => item.category === "Feature Enhancement"
  ).length,

  partnerships: announcements.filter(
    (item) => item.category === "Partnership"
  ).length,

  customerAnnouncements: announcements.filter(
    (item) => item.category === "Customer Announcement"
  ).length,

  roadmapDisclosures: announcements.filter(
    (item) => item.category === "Roadmap & Strategy"
  ).length,
};
