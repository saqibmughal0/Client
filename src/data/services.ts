import {
  Brain,
  HeartPulse,
  AlertTriangle,
  Moon,
  Frown,
  Activity,
  Zap,
  
  MessageCircle,
  ClipboardCheck,
  Presentation,
  ShieldAlert,
  Stethoscope,
  Eye,
} from "lucide-react";

export interface ServiceData {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  benefits: string[];
  icon: typeof Brain;
  headerImage: string;
}

export const services: ServiceData[] = [
  {
    slug: "psychotherapy",
    title: "Psychotherapy (Counseling)",
    subtitle: "Personalized therapy for all ages, focusing on emotional well-being and coping strategies for life's challenges.",
    description:
      "We provide personalized therapy for all ages, focusing on emotional well-being and coping strategies for life's challenges. Our evidence-based therapeutic methods are tailored to each client's unique needs and goals, helping them navigate anxiety, depression, trauma, and other mental health conditions with compassion and expertise.",
    benefits: [
      "Cognitive Behavioral Therapy (CBT)",
      "Dialectical Behavior Therapy (DBT)",
      "Internal Family Systems (IFS)",
      "Brainspotting",
      "Acceptance and Commitment Therapy (ACT)",
      "CBT-I for insomnia",
      "Mindfulness-Based Stress Reduction (MBSR)",
      "Psychodynamic Therapy",
    ],
    icon: MessageCircle,
    headerImage: "/src/assets/services/psychotherapy.jpg",
  },
  {
    slug: "autism-evaluations",
    title: "Autism Spectrum Evaluations",
    subtitle: "Comprehensive autism spectrum diagnostic evaluations for accurate diagnosis and personalized support plans.",
    description:
      "We provide thorough autism spectrum diagnostic evaluations designed to identify social communication patterns, behavioral characteristics, and developmental milestones. Our assessments help guide families and individuals toward appropriate support, interventions, and resources tailored to their unique strengths and needs.",
    benefits: [
      "Comprehensive developmental assessments",
      "Social communication evaluation",
      "Behavioral observation and analysis",
      "Clear diagnostic feedback",
      "Personalized support recommendations",
    ],
    icon: Brain,
    headerImage: "/src/assets/services/autism-evaluations.jpg",
  },
  {
    slug: "psychoeducational-assessments",
    title: "Psychoeducational Evaluations for IQ Testing",
    subtitle: "Comprehensive IQ and cognitive evaluations to understand intellectual strengths and guide educational planning.",
    description:
      "Our psychoeducational evaluations for IQ testing provide a thorough assessment of cognitive abilities, intellectual functioning, and academic potential. These evaluations help identify giftedness, intellectual disabilities, learning profiles, and guide educational placement and accommodation decisions for children, adolescents, and adults.",
    benefits: [
      "Comprehensive IQ and cognitive assessment",
      "Intellectual strengths and weaknesses analysis",
      "Gifted and talented identification",
      "Educational placement guidance",
      "IEP, 504 plan, and accommodation support",
    ],
    icon: ClipboardCheck,
    headerImage: "/src/assets/services/psychoeducational-assessments.jpg",
  },
  {
    slug: "bariatric-clearance",
    title: "Bariatric Clearance Evaluations",
    subtitle: "Pre-surgical psychological evaluations required for bariatric surgery candidates.",
    description:
      "Bariatric clearance evaluations are comprehensive psychological assessments required prior to weight loss surgery. We evaluate emotional readiness, eating behaviors, mental health history, and support systems to ensure candidates are psychologically prepared for the significant lifestyle changes that accompany bariatric procedures.",
    benefits: [
      "Psychological readiness assessment",
      "Eating behavior evaluation",
      "Mental health history review",
      "Support system assessment",
      "Clear surgical clearance documentation",
    ],
    icon: Stethoscope,
    headerImage: "/src/assets/services/bariatric-clearance.jpg",
  },
  {
    slug: "workshops",
    title: "Workshops & Speaking",
    subtitle: "Interactive workshops and professional talks on resilience, ADHD support, and evidence-based skill building.",
    description:
      "Dr. Shtrambrand delivers interactive workshops and professional talks on topics such as emotional resilience, stress management, support strategies for ADHD and neurodiversity, teacher and caregiver education models, and evidence-based skill building. Workshops are crafted for practical use and adapted to your audience, including schools, organizations, and community groups.",
    benefits: [
      "Emotional resilience and stress management",
      "ADHD and neurodiversity support strategies",
      "Teacher and caregiver education models",
      "Evidence-based skill building",
      "Customized for schools, organizations & groups",
    ],
    icon: Presentation,
    headerImage: "/src/assets/services/workshops.jpg",
  },
  {
    slug: "anxiety",
    title: "Anxiety & Stress",
    subtitle: "Evidence-based treatment for excessive worry, fear, and stress that impacts daily functioning.",
    description:
      "Anxiety disorders involve excessive fear or worry that significantly affects daily life and well-being. These conditions can manifest as generalized anxiety, social anxiety, or specific phobias. With evidence-based treatment approaches including CBT, ACT, and mindfulness, individuals can learn to manage anxiety, develop healthy coping mechanisms, and regain control over their daily lives.",
    benefits: [
      "Reduces excessive worry and fear",
      "Builds healthy coping mechanisms",
      "Improves daily functioning and productivity",
      "Enhances social confidence",
      "Personalized treatment for your specific needs",
    ],
    icon: AlertTriangle,
    headerImage: "/src/assets/services/anxiety.jpg",
  },
  {
    slug: "depression",
    title: "Depression",
    subtitle: "Compassionate care to help you overcome feelings of sadness, hopelessness, and fatigue.",
    description:
      "Depression is a common mental health condition that causes persistent feelings of sadness, hopelessness, and loss of interest in daily activities. With the right treatment and support, individuals can overcome symptoms, regain motivation, and improve their overall quality of life. Our approach focuses on compassionate, personalized care to help you find hope and healing.",
    benefits: [
      "Reduces feelings of sadness and hopelessness",
      "Restores motivation and interest",
      "Improves emotional and mental well-being",
      "Enhances overall quality of life",
      "Personalized treatment for lasting recovery",
    ],
    icon: Frown,
    headerImage: "/src/assets/services/depression.jpg",
  },
  {
    slug: "bipolar-disorder",
    title: "Bipolar Disorder",
    subtitle: "Personalized treatment to help manage mood swings and restore emotional balance.",
    description:
      "Bipolar disorder causes extreme mood swings, including emotional highs (mania) and lows (depression). These shifts can affect energy, activity levels, and the ability to carry out daily tasks. With proper treatment, individuals can stabilize emotions and maintain a balanced, fulfilling life.",
    benefits: [
      "Helps stabilize mood swings",
      "Reduces symptoms of mania and depression",
      "Improves emotional balance and resilience",
      "Enhances daily functioning",
      "Tailored treatment plans",
    ],
    icon: Activity,
    headerImage: "/src/assets/services/bipolar-disorder.jpg",
  },
  {
    slug: "trauma-ptsd",
    title: "Trauma & PTSD",
    subtitle: "Specialized trauma-focused therapies to help you process, heal, and reclaim safety.",
    description:
      "Post-Traumatic Stress Disorder (PTSD) can develop after experiencing or witnessing a traumatic event. Symptoms may include flashbacks, nightmares, severe anxiety, and uncontrollable thoughts. With specialized treatment including Brainspotting, EMDR, and trauma-focused CBT, individuals can process trauma, reduce symptoms, and reclaim a sense of safety and peace.",
    benefits: [
      "Processes and heals traumatic experiences",
      "Reduces flashbacks and nightmares",
      "Improves emotional regulation",
      "Restores sense of safety",
      "Evidence-based trauma-focused therapies",
    ],
    icon: HeartPulse,
    headerImage: "/src/assets/services/trauma-ptsd.jpg",
  },
  {
    slug: "insomnia",
    title: "Insomnia & Sleep Concerns",
    subtitle: "Expert care using CBT-I and other methods to restore healthy sleep patterns.",
    description:
      "Insomnia makes it difficult to fall asleep, stay asleep, or get restful sleep. Chronic insomnia can worsen other mental health conditions. Using CBT-I (Cognitive Behavioral Therapy for Insomnia) and other evidence-based methods, we help individuals develop healthier sleep habits and improve rest quality.",
    benefits: [
      "Restores healthy sleep patterns",
      "Reduces daytime fatigue",
      "CBT-I evidence-based treatment",
      "Addresses underlying sleep causes",
      "Improves concentration and performance",
    ],
    icon: Moon,
    headerImage: "/src/assets/services/insomnia.jpg",
  },
  {
    slug: "parenting-family",
    title: "Parenting & Family Dynamics",
    subtitle: "Support for navigating family challenges, improving communication, and strengthening relationships.",
    description:
      "Family dynamics and parenting challenges can significantly impact mental health and well-being. We provide guidance and therapeutic support to help families improve communication, resolve conflicts, and build stronger, healthier relationships. Our approach is compassionate and tailored to each family's unique situation.",
    benefits: [
      "Improves family communication",
      "Strengthens parent-child relationships",
      "Conflict resolution strategies",
      "Parenting skill development",
      "Support for blended families",
    ],
    icon: ShieldAlert,
    headerImage: "/src/assets/services/parenting-family.jpg",
  },
];
