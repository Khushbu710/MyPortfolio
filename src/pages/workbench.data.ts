export type Tag =
  | 'AI'
  | 'Web3'
  | 'ML'
  | 'Full Stack'
  | 'Mobile'
  | 'Privacy'
  | 'Governance'
  | 'Security'
  | 'Web'

export interface Project {
  id: string
  name: string
  tagline: string
  tags: Tag[]
  overview: string
  techStack: string[]
  links: {
    demo?: string
    github?: string
  }
}

export const ALL_TAGS: Tag[] = [
  'AI', 'Web3', 'ML', 'Full Stack', 'Mobile', 'Privacy', 'Governance', 'Security',
]

export const PROJECTS: Project[] = [
{
id: 'agent-guard',
name: 'Agent Guard',
tagline: 'On-chain reputation and governance for AI agents.',
tags: ['AI', 'Web3'],
overview:
'Agent Guard is an on-chain reputation layer for autonomous agents. It tracks agent behaviour, stores verifiable reputation data, and enables protocols or other agents to make trust-aware decisions before interacting. Designed for a future where agents transact, collaborate, and govern without constant human oversight.',
techStack: ['Arbitrum Sepolia', 'Solidity', 'The Graph', 'Python', 'FastAPI'],
links: { demo: 'https://agent-guard-wine.vercel.app', github: 'https://github.com/Khushbu710/Agent-Guard' },
},

{
id: 'agent-nations',
name: 'Agent Nations',
tagline: 'Autonomous on-chain nations powered by AI governance.',
tags: ['AI', 'Web3'],
overview:
'Agent Nations explores what happens when AI agents govern autonomous on-chain communities. Each nation maintains its own treasury, policies, and strategic objectives while agents debate, propose actions, and execute decisions directly through smart contracts.',
techStack: ['Base Sepolia', 'TypeScript', 'Solidity', 'LangChain', 'Hardhat'],
links: { demo: 'https://agent-nations-u2od.vercel.app/', github: 'https://github.com/Khushbu710/Agent-Nations' },
},

{
id: 'memory-haven',
name: 'Memory Haven',
tagline: 'A digital time capsule for future memories.',
tags: ['Full Stack'],
overview:
'Memory Haven is a digital time capsule that allows users to store letters, photos, and videos that remain inaccessible until a chosen unlock date. Built around the idea that some memories are more meaningful when revisited in the future.',
techStack: ['Next.js', 'Node.js', 'MongoDB', 'Cloudinary', 'JWT'],
links: { demo: 'https://memory-haven-two.vercel.app/', github: 'https://github.com/Khushbu710/MemoryHaven' },
},

{
id: 'multisig-wallet',
name: 'MultiSig Wallet',
tagline: 'A secure and minimal multisig wallet for DAOs and teams.',
tags: ['Web3', 'Security'],
overview:
'A multi-signature wallet built on Base Sepolia that requires multiple approvals before transactions can be executed. Designed for DAOs, teams, and shared treasuries where transparency and collective control matter more than convenience.',
techStack: ['Ethereum Sepolia', 'Solidity', 'Ethers.js', 'React', 'Foundry'],
links: { demo: 'https://multi-sig-vault-nine.vercel.app/', github: 'https://github.com/Khushbu710/MultiSig-Vault' },
},

{
id: 'somnia',
name: 'SOMNIA',
tagline: 'Multimodal sleep health monitoring.',
tags: ['AI', 'ML', 'Mobile'],
overview:
'SOMNIA combines wearable sensors, audio signals, and computer vision to provide a holistic view of sleep health. The system processes multiple data sources to generate personalised insights while keeping sensitive data as close to the user as possible.',
techStack: ['Python', 'TensorFlow', 'React Native', 'MediaPipe', 'FastAPI'],
links: { github: 'https://github.com/Vidyans26/SOMNIA' },
},

{
  id: 'blind-mandate',
  name: 'Blind Mandate',
  tagline: 'Trustless M&A matchmaking powered by confidential smart contracts.',
  tags: ['Web3', 'Privacy'],
  overview:
    'Blind Mandate is a protocol built on Midnight that enables founders and acquirers to discover mutually compatible deals without revealing their intentions, valuations, or deal preferences. Using confidential smart contracts and zero-knowledge verification, both parties receive a match signal only when genuine intent, valuation ranges, and deal structures align. The result is a trustless alternative to traditional information escrow in mergers and acquisitions.',
  techStack: ['Midnight', 'Compact', 'TypeScript', 'React', 'Supabase'],
  links: { github: 'https://github.com/Khushbu710/blind-mandate' },
},

{
id: 'ai-email-generator',
name: 'AI Email Generator',
tagline: 'Generate smart, context-aware emails in seconds.',
tags: ['AI', 'Full Stack'],
overview:
'An AI-powered email drafting assistant that turns short prompts into polished emails. Users can specify tone, context, and intent, allowing routine communication to be drafted in seconds instead of minutes.',
techStack: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Prisma', 'Vercel'],
links: { demo: 'https://email-assistant-710.streamlit.app/', github: 'https://github.com/Khushbu710/Email-assistant' },
},
]
