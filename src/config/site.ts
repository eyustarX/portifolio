export const siteConfig = {
  name: 'Eyob Tamiru',
  fullName: 'Eyob Tamiru Sime',
  initials: 'ET',
  title: 'Eyob Tamiru — Software Engineer, Backend & AI Systems Builder',
  location: 'Addis Ababa, Ethiopia',
  university: 'Addis Ababa Science and Technology University (AASTU)',
  educationPeriod: '10/2024 – 07/2029',
  graduationYear: '2029',
  cgpa: '3.91 / 4.0',
  // Configurable via VITE_CONTACT_EMAIL; defaults to verified email
  email: import.meta.env.VITE_CONTACT_EMAIL || 'eyobtamiru111@gmail.com',
  // Resume / CV PDF URL (overridable via VITE_RESUME_URL)
  resumeUrl:
    import.meta.env.VITE_RESUME_URL ||
    'https://drive.google.com/file/d/16__Ont6Z-0YXz6prAjPYoFUNdKeAxW-l/view?usp=drive_link',
  // Optional Web3Forms access key or Formspree endpoint (falls back to mailto:)
  web3formsKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
  formEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
  links: {
    github: 'https://github.com/eyustarX',
    linkedin: 'https://www.linkedin.com/in/eyob-tamiru/',
    a2svRepo: 'https://github.com/eyustarX/A2SV_Solved_Questions',
  },
} as const;
