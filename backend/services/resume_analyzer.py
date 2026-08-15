import re

SKILLS = [
    "Python",
    "Java",
    "C",
    "C++",
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "FastAPI",
    "Django",
    "Flask",
    "HTML",
    "CSS",
    "SQL",
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "Git",
    "GitHub",
    "Docker",
    "AWS",
    "Azure",
    "Machine Learning",
    "Deep Learning",
    "Artificial Intelligence",
    "Data Science",
    "TensorFlow",
    "PyTorch",
]

RESUME_SECTIONS = [
    "education",
    "experience",
    "work experience",
    "projects",
    "skills",
    "certifications",
    "achievements",
    "summary",
    "objective",
]


def extract_email(text: str):
    pattern = r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}"
    match = re.search(pattern, text)
    return match.group(0) if match else None


def extract_phone(text: str):
    pattern = r"(?:\+91[\s-]?)?[6-9]\d{9}"
    match = re.search(pattern, text)
    return match.group(0) if match else None


def extract_skills(text: str):
    found_skills = []
    text_lower = text.lower()

    for skill in SKILLS:
        if skill.lower() in text_lower:
            found_skills.append(skill)

    return found_skills


def extract_name(text: str):
    lines = [
        line.strip()
        for line in text.splitlines()
        if line.strip()
    ]

    if not lines:
        return None

    return lines[0]


def detect_sections(text: str):
    text_lower = text.lower()
    found_sections = []

    for section in RESUME_SECTIONS:
        if section in text_lower:
            formatted_name = section.title()

            if formatted_name not in found_sections:
                found_sections.append(formatted_name)

    return found_sections


def calculate_ats_score(
    name,
    email,
    phone,
    skills,
    sections,
    text,
):
    score = 0

    if name:
        score += 10

    if email:
        score += 10

    if phone:
        score += 10

    if len(skills) >= 8:
        score += 20
    elif len(skills) >= 5:
        score += 15
    elif len(skills) >= 3:
        score += 10
    elif len(skills) > 0:
        score += 5

    score += min(len(sections) * 5, 25)

    word_count = len(text.split())

    if word_count >= 400:
        score += 15
    elif word_count >= 250:
        score += 10
    elif word_count >= 150:
        score += 5

    return min(score, 100)


def generate_strengths(
    name,
    email,
    phone,
    skills,
    sections,
):
    strengths = []

    if email and phone:
        strengths.append(
            "Complete contact information is available."
        )
    elif email or phone:
        strengths.append(
            "Basic contact information is available."
        )

    if len(skills) >= 8:
        strengths.append(
            "The resume demonstrates a strong range of technical skills."
        )
    elif len(skills) >= 4:
        strengths.append(
            "The resume contains several relevant technical skills."
        )
    elif skills:
        strengths.append(
            "Technical skills have been identified from the resume."
        )

    if "Projects" in sections:
        strengths.append(
            "Project experience is included in the resume."
        )

    if "Education" in sections:
        strengths.append(
            "Educational background is included."
        )

    if "Certifications" in sections:
        strengths.append(
            "Certifications are included, which can strengthen the profile."
        )

    return strengths


def generate_improvements(
    email,
    phone,
    skills,
    sections,
    text,
):
    improvements = []

    if not email:
        improvements.append(
            "Add a professional email address."
        )

    if not phone:
        improvements.append(
            "Add a valid phone number."
        )

    if len(skills) < 5:
        improvements.append(
            "Add more relevant technical skills that match your target roles."
        )

    if "Projects" not in sections:
        improvements.append(
            "Add a projects section with measurable project outcomes."
        )

    if (
        "Experience" not in sections
        and "Work Experience" not in sections
    ):
        improvements.append(
            "Add internship, work, or practical experience if available."
        )

    if "Education" not in sections:
        improvements.append(
            "Add a clearly labeled education section."
        )

    if (
        "Summary" not in sections
        and "Objective" not in sections
    ):
        improvements.append(
            "Consider adding a concise professional summary."
        )

    if len(text.split()) < 250:
        improvements.append(
            "The resume appears short. Add relevant achievements, projects, "
            "coursework, or experience where appropriate."
        )

    return improvements


def generate_recommendations(
    skills,
    sections,
    ats_score,
):
    recommendations = []

    if ats_score < 60:
        recommendations.append(
            "Improve resume structure and include clearly labeled sections."
        )

    if len(skills) < 8:
        recommendations.append(
            "Tailor your technical skills to the job description you are targeting."
        )

    if "Projects" not in sections:
        recommendations.append(
            "Add 2–3 relevant projects and describe your contribution and results."
        )

    if ats_score >= 80:
        recommendations.append(
            "Your resume has a solid structure. Focus on measurable achievements "
            "and tailoring keywords for each job application."
        )

    recommendations.append(
        "Use concise bullet points and action-oriented language."
    )

    recommendations.append(
        "Keep formatting simple so applicant tracking systems can parse the resume."
    )

    return recommendations


def analyze_resume(text: str):
    name = extract_name(text)
    email = extract_email(text)
    phone = extract_phone(text)
    skills = extract_skills(text)
    sections = detect_sections(text)

    ats_score = calculate_ats_score(
        name,
        email,
        phone,
        skills,
        sections,
        text,
    )

    strengths = generate_strengths(
        name,
        email,
        phone,
        skills,
        sections,
    )

    improvements = generate_improvements(
        email,
        phone,
        skills,
        sections,
        text,
    )

    recommendations = generate_recommendations(
        skills,
        sections,
        ats_score,
    )

    return {
        "name": name,
        "email": email,
        "phone": phone,
        "skills": skills,
        "sections": sections,
        "ats_score": ats_score,
        "strengths": strengths,
        "improvements": improvements,
        "recommendations": recommendations,
    }