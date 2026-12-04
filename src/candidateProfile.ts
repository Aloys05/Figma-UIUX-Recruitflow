export const candidateProfileStorageKey = "recruitflow.candidateProfile";

const defaultProfile = {
  personal: {
    firstName: "Alex",
    lastName: "Morgan",
    email: "alex@example.com",
    phone: "+27 72 000 0000",
    location: "Cape Town, South Africa",
    headline: "Senior Product Designer",
    summary: "Product designer focused on clear, accessible experiences for complex digital products.",
    photo: "",
  },
  cv: { fileName: "Alex_Morgan_CV.pdf" },
  skills: { skills: "Product design, prototyping, accessibility" },
  work: { jobTitle: "", employer: "", startDate: "", endDate: "", description: "" },
  education: { qualification: "", institution: "", fieldOfStudy: "", startDate: "", endDate: "" },
  preferences: { preferredRole: "Product Designer", preferredLocation: "Cape Town, South Africa", workArrangement: "Hybrid" },
};

export type CandidateProfile = typeof defaultProfile;
export type ProfileSection = keyof CandidateProfile;
export type ProfileDrafts = { [Section in ProfileSection]?: Partial<CandidateProfile[Section]> };

export const profileSections = [
  { key: "personal", label: "Personal details", action: "Add personal details", weight: 25 },
  { key: "cv", label: "CV & documents", action: "Add your CV", weight: 20 },
  { key: "skills", label: "Skills", action: "Add skills", weight: 15 },
  { key: "work", label: "Work experience", action: "Add work experience", weight: 15 },
  { key: "education", label: "Education", action: "Add education", weight: 10 },
  { key: "preferences", label: "Preferences", action: "Add job preferences", weight: 15 },
] as const;

export function getProfileReadiness(profile: CandidateProfile) {
  const { personal, cv, skills, work, education, preferences } = profile;
  const complete: Record<ProfileSection, boolean> = {
    personal: [personal.firstName, personal.lastName, personal.email, personal.phone, personal.location, personal.headline, personal.summary].every(Boolean),
    cv: Boolean(cv.fileName),
    skills: skills.skills.split(/[,\n]/).some(skill => skill.trim()),
    work: Boolean(work.jobTitle && work.employer),
    education: Boolean(education.qualification && education.institution),
    preferences: Boolean(preferences.preferredRole && preferences.preferredLocation && preferences.workArrangement),
  };
  return {
    complete,
    percent: profileSections.reduce((sum, section) => sum + (complete[section.key] ? section.weight : 0), 0),
    missing: profileSections.filter(section => !complete[section.key]),
  };
}

export type ProfileReadiness = ReturnType<typeof getProfileReadiness>;

function readSavedProfile(): CandidateProfile {
  const stored = window.localStorage.getItem(candidateProfileStorageKey);
  if (!stored) return defaultProfile;

  let saved: Partial<CandidateProfile> | null;
  try {
    saved = JSON.parse(stored);
  } catch {
    return defaultProfile;
  }

  const profile = { ...defaultProfile };
  for (const { key } of profileSections) {
    const values: Record<string, string> = { ...defaultProfile[key] };
    const savedValues: Record<string, unknown> | undefined = saved?.[key];
    for (const field of Object.keys(values)) {
      const value = savedValues?.[field];
      if (typeof value === "string") values[field] = value.trim();
    }
    Object.assign(profile, { [key]: values });
  }
  return profile;
}

export function readCandidateProfile(): CandidateProfile {
  try {
    return readSavedProfile();
  } catch {
    return defaultProfile;
  }
}

export function saveCandidateProfileSection(section: ProfileSection, draft: ProfileDrafts[ProfileSection]): CandidateProfile {
  const profile = readSavedProfile();
  const values = { ...profile[section] };
  for (const [field, value] of Object.entries(draft ?? {})) {
    if (Object.prototype.hasOwnProperty.call(values, field) && typeof value === "string") {
      Object.assign(values, { [field]: value.trim() });
    }
  }
  const updated = { ...profile, [section]: values };
  window.localStorage.setItem(candidateProfileStorageKey, JSON.stringify(updated));
  return updated;
}

export function candidateInitials(personal: CandidateProfile["personal"]): string {
  return `${personal.firstName.slice(0, 1)}${personal.lastName.slice(0, 1)}`.toUpperCase() || "C";
}
