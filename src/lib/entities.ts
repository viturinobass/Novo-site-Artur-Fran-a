
// This file is generated from docs/backend.json

export interface TeacherProfile {
    id: string; // Unique identifier for the TeacherProfile entity.
    biography: string; // Detailed biography of the yoga teacher.
    certifications: string; // List of certifications obtained by the yoga teacher.
    experience: string; // Description of the yoga teacher's experience.
    profileImageUrl?: string; // URL of the profile image.
    contactEmail?: string; // Contact email address of the teacher.
    socialMediaLinks?: string[]; // Links to the teacher's social media profiles.
}

export interface PortfolioItem {
    id: string; // Unique identifier for the PortfolioItem entity.
    teacherProfileId: string; // Reference to TeacherProfile. (Relationship: TeacherProfile 1:N PortfolioItem)
    title: string; // Title of the portfolio item.
    description: string; // Description of the portfolio item.
    mediaUrl: string; // URL of the media (image or video).
    mediaType: string; // Type of media (e.g., 'image', 'video').
}

export interface ContentArticle {
    id: string; // Unique identifier for the ContentArticle entity.
    teacherProfileId: string; // Reference to TeacherProfile. (Relationship: TeacherProfile 1:N ContentArticle)
    title: string; // Title of the article.
    content: string; // The main content of the article (HTML or Markdown).
    publicationDate: string; // Date the article was published.
    tags?: string[]; // Tags associated with the article.
}

export interface YogaClass {
    id: string; // Unique identifier for the YogaClass entity.
    teacherProfileId: string; // Reference to TeacherProfile. (Relationship: TeacherProfile 1:N YogaClass)
    title: string; // Title of the yoga class.
    description: string; // Description of the class.
    classType: string; // Type of class (e.g., 'recorded', 'live').
    duration: number; // Duration of the class in minutes.
    price: number; // Price of the class.
    videoUrl?: string; // URL of the recorded class video (if applicable).
    schedule?: string; // Schedule of the live class (if applicable).
}

export interface Student {
    id: string; // Unique identifier for the Student entity.
    name: string; // Full name of the student.
    email: string; // Email address of the student.
    registeredClasses?: string[]; // List of YogaClass identifiers the student has registered for. (Relationship: Student N:N YogaClass)
}

export interface User {
    id: string; // Unique identifier for the User entity.
    username: string; // Username for login purposes.
    role: string; // Role of the user (e.g., 'teacher', 'student', 'admin').
    teacherProfileId?: string; // Reference to TeacherProfile, if the user is a teacher.
    studentId?: string; // Reference to Student, if the user is a student.
}

export interface HomePage {
    heroTitle: string; // Main title in the hero section.
    heroSubtitle: string; // Subtitle text in the hero section.
    heroImageUrl?: string; // URL for the hero background image.
    benefits?: {
        title: string;
        description: string;
    }[]; // List of benefits to display on the page.
    testimonials?: {
        name: string;
        text: string;
        avatar?: string;
    }[]; // List of student testimonials.
    about?: {
        title: string;
        description: string;
        closing: string;
        cta: string;
        aboutImageUrl?: string;
    };
    classes?: {
        title: string;
        description: string;
    };
    featuredClasses?: {
        id: number;
        title: string;
        description: string;
        price: string;
        imageUrl: string;
    }[];
    cta?: {
        title: string;
        description: string;
    };
}
