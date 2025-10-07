# Portfolio Editing Guide

Your portfolio is now **super easy to customize**! All content is stored in simple data files in the `src/data/` folder.

## 📁 Quick Reference

| What to Edit | File Location | What's Inside |
|-------------|---------------|---------------|
| **Your Info** | `src/data/profile.ts` | Name, email, phone, LinkedIn, GitHub, status |
| **Work Experience** | `src/data/experience.ts` | Job titles, companies, dates, responsibilities |
| **Skills** | `src/data/skills.ts` | Technical skills organized by category |
| **Projects** | `src/data/projects.ts` | Project descriptions, dates, tags |
| **Education** | `src/data/education.ts` | Degrees, schools, coursework, GPA |
| **Awards** | `src/data/awards.ts` | Awards, honors, leadership roles |
| **Certifications** | `src/data/certifications.ts` | Professional certifications |

---

## 🎯 How to Edit

### 1. Update Your Personal Info
**File:** `src/data/profile.ts`

```typescript
export const profile = {
  name: "Your Name",
  title: "Your Job Title",
  email: "your.email@example.com",
  phone: "(123) 456-7890",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourusername",
  status: "Open to Opportunities", // Change this badge text
  // ...
};
```

### 2. Add a New Job Experience
**File:** `src/data/experience.ts`

Just add a new object to the array:

```typescript
export const experiences: Experience[] = [
  {
    title: "Your Job Title",
    subtitle: "Optional subtitle", // Optional
    company: "Company Name",
    location: "City, State",
    duration: "Jan 2024 - Present",
    years: "6 months",
    highlights: [
      "Achievement 1 with metrics",
      "Achievement 2 with impact",
      "Achievement 3 with results"
    ]
  },
  // ... existing experiences
];
```

### 3. Add a New Project
**File:** `src/data/projects.ts`

```typescript
export const projects: Project[] = [
  {
    title: "Your Project Name",
    date: "Month Year",
    description: "What your project does and the impact it had",
    tags: ["Python", "React", "AI", "etc."],
    link: "https://project-url.com" // Optional
  },
  // ... existing projects
];
```

### 4. Update Skills
**File:** `src/data/skills.ts`

Add new categories or add skills to existing categories:

```typescript
export const skillCategories: SkillCategory[] = [
  {
    category: "New Category Name",
    skills: ["Skill 1", "Skill 2", "Skill 3"]
  },
  // ... existing categories
];
```

### 5. Add Education
**File:** `src/data/education.ts`

```typescript
export const education: Education[] = [
  {
    degree: "Your Degree",
    institution: "University Name",
    location: "City, State",
    duration: "Start - End",
    status: "In Progress", // Optional
    gpa: "3.8 / 4.0", // Optional
    coursework: ["Course 1", "Course 2", "Course 3"]
  },
  // ... existing education
];
```

### 6. Add Awards or Leadership
**File:** `src/data/awards.ts`

```typescript
// For awards:
export const awards: AwardItem[] = [
  {
    icon: Award, // or Trophy
    title: "Award Name",
    organization: "Organization",
    year: "2024",
    color: "text-primary" // or "text-accent", "text-yellow-500"
  },
  // ... existing awards
];

// For leadership:
export const leadership: LeadershipRole[] = [
  {
    icon: Users,
    title: "Your Role",
    organization: "Organization Name",
    description: "What you did"
  },
  // ... existing leadership
];
```

### 7. Add Certifications
**File:** `src/data/certifications.ts`

```typescript
export const certifications: Certification[] = [
  {
    title: "Certification Name",
    issuer: "Issuing Organization",
    category: "Category Name",
    date: "2024", // Optional
    credentialUrl: "https://..." // Optional
  },
  // ... existing certifications
];
```

---

## 🎨 Design Customization

### Change Colors
**File:** `src/index.css`

Find the `:root` section (around line 10) and modify:
```css
--primary: 203 89% 53%; /* Main blue color */
--accent: 283 65% 58%;  /* Purple accent */
--gradient-hero: linear-gradient(135deg, hsl(203 89% 53%), hsl(283 65% 58%));
```

### Change Fonts
Already using Inter font. To change:
1. Update Google Fonts link in `index.html`
2. Update `tailwind.config.ts` with new font family

---

## ✅ Best Practices

1. **Keep it concise**: Each highlight/description should be 1-2 lines max
2. **Use metrics**: Include numbers and percentages when possible
3. **Update dates**: Keep experience dates current
4. **Check links**: Make sure LinkedIn/GitHub URLs are correct
5. **Test locally**: Run `npm run dev` to preview changes

---

## 🚀 After Editing

1. **Save your files**
2. **Commit changes**: `git add . && git commit -m \"Update portfolio content\"`
3. **Push to GitHub**: `git push`
4. GitHub Pages will automatically redeploy! 🎉

---

## 💡 Pro Tips

- **Remove items**: Just delete the object from the array
- **Reorder items**: Drag items in the array (top = displays first)
- **Hide sections**: Comment out the section in `src/pages/Index.tsx`
- **Add custom sections**: Ask for help to add new sections

**Need help?** All files have TypeScript types to help guide you on what fields are available!
