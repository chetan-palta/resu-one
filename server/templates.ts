
export const VALID_TEMPLATES = [
    "classic",
    "modern",
    "minimal",
    "ats-simple",
    "ats-clean",
    "professional",
    "compact",
    "two-column"
] as const;

export type TemplateKey = typeof VALID_TEMPLATES[number];

export const TEMPLATE_METADATA: Record<TemplateKey, { name: string; description: string }> = {
    "classic": { name: "Classic", description: "Traditional and elegant." },
    "modern": { name: "Modern", description: "Clean and contemporary." },
    "minimal": { name: "Minimal", description: "Simple and efficient, great for one-page resumes." },
    "ats-simple": { name: "ATS Simple", description: "Optimized for Applicant Tracking Systems." },
    "ats-clean": { name: "ATS Clean", description: "Clean layout, high readability." },
    "professional": { name: "Professional", description: "Standard corporate style." },
    "compact": { name: "Compact", description: "Fits more content in less space." },
    "two-column": { name: "Two Column", description: "Distinct separation of content." }
};

export function isValidTemplate(template: string): template is TemplateKey {
    return VALID_TEMPLATES.includes(template as TemplateKey);
}
