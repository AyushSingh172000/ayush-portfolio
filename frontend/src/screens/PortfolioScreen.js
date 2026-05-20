import React, { useState, useRef } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  Pressable, 
  useWindowDimensions, 
  Linking, 
  Platform 
} from 'react-native';
import { Feather, FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';
import Typewriter from '../components/Typewriter';
import ProjectCard from '../components/ProjectCard';
import ExperienceTimeline from '../components/ExperienceTimeline';
import ContactForm from '../components/ContactForm';

// Let's correct imports in implementation:
// ProjectCard is created in 'c:\Users\Admin\Desktop\usn\portfolio\frontend\src\components\ProjectCard.js'
// So we import from '../components/ProjectCard'

const skillData = [
  {
    category: 'Mobile & App Development',
    icon: 'smartphone',
    skills: ['React Native (Expo 54)', 'Redux', 'Context API', 'Expo Push Notifications']
  },
  {
    category: 'Frontend & UI Web',
    icon: 'layout',
    skills: ['Vue.js 3', 'React', 'HTML5', 'CSS3', 'JavaScript (ES6+)']
  },
  {
    category: 'Backend & ERP Solutions',
    icon: 'server',
    skills: ['Node.js', 'Express.js', 'Frappe Framework', 'ERPNext', 'REST API', 'Python', 'Java']
  },
  {
    category: 'Databases & Business Intelligence',
    icon: 'database',
    skills: ['MySQL', 'MongoDB', 'Power BI']
  },
  {
    category: 'Tools & Ecosystem',
    icon: 'tool',
    skills: ['Git', 'GitHub', 'GitLab', 'Chart.js', 'Meta Leads API', 'Google Sheets API', 'Webhooks', 'Jinja']
  }
];

const projectsData = [
  {
    title: 'Rhinotech Mobile App',
    year: '2025',
    description: 'A scalable cross-platform mobile application with Redux state management, custom hooks, centralized API layer, and a real-time push notification system.',
    tags: ['React Native Expo 54', 'Redux', 'Expo Push Notifications', 'REST API'],
    repoLink: 'https://github.com/AyushSingh172000',
    demoLink: 'https://github.com/AyushSingh172000'
  },
  {
    title: 'CRM – Lead & Sales Management System',
    year: '2025',
    description: 'A full-stack CRM with multi-source lead ingestion (Meta Leads API, Google Sheets API), custom quotation-to-deal pipelines, payment automation, and live Chart.js KPI analytics dashboard.',
    tags: ['Frappe', 'Vue.js 3', 'Chart.js', 'MySQL', 'REST API'],
    repoLink: 'https://github.com/AyushSingh172000',
    demoLink: 'https://github.com/AyushSingh172000'
  }
];

const PortfolioScreen = ({ onScrollStateChange }) => {
  const { width } = useWindowDimensions();
  const isDesktop = width >= 1024;
  const isTablet = width >= 768 && width < 1024;

  const scrollViewRef = useRef(null);
  const sectionOffsets = useRef({});

  // Capture vertical layout position of each section
  const handleSectionLayout = (key, event) => {
    const { y } = event.nativeEvent.layout;
    sectionOffsets.current[key] = y;
  };

  // Scroll to section handler invoked by Navbar
  const scrollToSection = (key) => {
    const targetY = sectionOffsets.current[key];
    if (targetY !== undefined && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: targetY - 40, animated: true });
    }
  };

  // Track active section as user scrolls
  const handleScroll = (event) => {
    const scrollY = event.nativeEvent.contentOffset.y;
    let currentSection = 'hero';

    // Find the section that covers the current vertical scroll position
    const entries = Object.entries(sectionOffsets.current).sort((a, b) => a[1] - b[1]);
    for (const [key, offset] of entries) {
      if (scrollY >= offset - 220) {
        currentSection = key;
      }
    }
    onScrollStateChange(currentSection);
  };

  // Expose scrolling method via ref or simple parameter
  React.useEffect(() => {
    window.scrollToSection = scrollToSection;
  }, []);

  const openResume = () => {
    Linking.openURL('https://drive.google.com/file/d/1eYRr-A7rkdtSSo7kU1gP3erJfUBABnR7/view?usp=drive_link');
  };

  return (
    <ScrollView
      ref={scrollViewRef}
      onScroll={handleScroll}
      scrollEventThrottle={16}
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
    >
      {/* 1. HERO SECTION */}
      <View 
        id="hero"
        onLayout={(e) => handleSectionLayout('hero', e)}
        style={[styles.section, styles.heroSection]}
      >
        <View style={styles.heroContent}>
          <Text style={styles.heroGreeting}>Hi, I am</Text>
          <Text style={styles.heroName}>Ayush Kumar Singh</Text>
          
          <View style={styles.roleWrapper}>
            <Text style={styles.roleStatic}>I'm a </Text>
            <Typewriter />
          </View>
          
          <Text style={styles.heroSubtitle}>
            Full-Stack Software Developer specializing in crafting robust web and 
            cross-platform mobile applications. I build products that bridge engineering 
            precision with elegant user experiences.
          </Text>

          <View style={styles.ctaRow}>
            <Pressable 
              onPress={openResume}
              style={({ hovered, pressed }) => [
                styles.btnPrimary,
                Platform.OS === 'web' && hovered && styles.btnPrimaryHover,
                pressed && styles.btnPressed
              ]}
            >
              <Feather name="download" size={16} color="#0a0e17" style={{ marginRight: 8 }} />
              <Text style={styles.btnPrimaryText}>Download Resume</Text>
            </Pressable>

            <Pressable 
              onPress={() => scrollToSection('contact')}
              style={({ hovered, pressed }) => [
                styles.btnSecondary,
                Platform.OS === 'web' && hovered && styles.btnSecondaryHover,
                pressed && styles.btnPressed
              ]}
            >
              <Feather name="mail" size={16} color="#00f0ff" style={{ marginRight: 8 }} />
              <Text style={styles.btnSecondaryText}>Contact Me</Text>
            </Pressable>
          </View>
        </View>
      </View>

      {/* 2. ABOUT ME */}
      <View 
        id="about"
        onLayout={(e) => handleSectionLayout('about', e)}
        style={styles.section}
      >
        <Text style={styles.sectionHeading}>About Me</Text>
        <View style={[styles.gridContainer, isDesktop && styles.aboutGrid]}>
          <View style={styles.aboutTextCol}>
            <Text style={styles.aboutParagraph}>
              I am a passionate Full-Stack Software Developer with 1+ year of professional experience 
              building high-performance cross-platform mobile apps, CRM engines, and enterprise 
              ERPNext systems.
            </Text>
            <Text style={styles.aboutParagraph}>
              My development philosophy focuses on clean code, testable APIs, and modular architectures. 
              I enjoy solving complex problems, whether it's setting up real-time notification pipelines, 
              connecting multi-source API ingestions, or creating live analytical dashboards.
            </Text>
            <Text style={styles.aboutParagraph}>
              Based in Ghaziabad, UP, I am ready to bring my solid full-stack skill set, agile mindset, 
              and leadership drive to new projects and engineering teams.
            </Text>
          </View>

          <View style={styles.aboutCardCol}>
            <View style={styles.aboutCard}>
              <View style={styles.aboutCardRow}>
                <Feather name="briefcase" size={20} color="#00f0ff" />
                <View style={styles.aboutCardText}>
                  <Text style={styles.aboutCardTitle}>Experience</Text>
                  <Text style={styles.aboutCardVal}>1+ Year Active Shipping</Text>
                </View>
              </View>
              
              <View style={[styles.aboutCardRow, { marginTop: 20 }]}>
                <Feather name="code" size={20} color="#00f0ff" />
                <View style={styles.aboutCardText}>
                  <Text style={styles.aboutCardTitle}>Core Tech</Text>
                  <Text style={styles.aboutCardVal}>React Native & Frappe/Vue</Text>
                </View>
              </View>

              <View style={[styles.aboutCardRow, { marginTop: 20 }]}>
                <Feather name="map-pin" size={20} color="#00f0ff" />
                <View style={styles.aboutCardText}>
                  <Text style={styles.aboutCardTitle}>Location</Text>
                  <Text style={styles.aboutCardVal}>Ghaziabad, UP, India</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* 3. SKILLS SECTION */}
      <View 
        id="skills"
        onLayout={(e) => handleSectionLayout('skills', e)}
        style={styles.section}
      >
        <Text style={styles.sectionHeading}>Technical Skills</Text>
        <View style={styles.skillsGrid}>
          {skillData.map((cat, catIndex) => (
            <View key={catIndex} style={styles.skillCategoryBox}>
              <View style={styles.skillCategoryHeader}>
                <Feather name={cat.icon} size={20} color="#00f0ff" />
                <Text style={styles.skillCategoryTitle}>{cat.category}</Text>
              </View>
              <View style={styles.skillBadgesRow}>
                {cat.skills.map((skill, index) => (
                  <View key={index} style={styles.skillBadge}>
                    <Text style={styles.skillBadgeText}>{skill}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* 4. EXPERIENCE SECTION */}
      <View 
        id="experience"
        onLayout={(e) => handleSectionLayout('experience', e)}
        style={styles.section}
      >
        <Text style={styles.sectionHeading}>Professional Experience</Text>
        <ExperienceTimeline />
      </View>

      {/* 5. PROJECTS SECTION */}
      <View 
        id="projects"
        onLayout={(e) => handleSectionLayout('projects', e)}
        style={styles.section}
      >
        <Text style={styles.sectionHeading}>Featured Projects</Text>
        <View style={[styles.gridContainer, isDesktop && styles.projectsGrid]}>
          {projectsData.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              year={project.year}
              description={project.description}
              tags={project.tags}
              repoLink={project.repoLink}
              demoLink={project.demoLink}
            />
          ))}
        </View>
      </View>

      {/* 6. EDUCATION SECTION */}
      <View 
        id="education"
        onLayout={(e) => handleSectionLayout('education', e)}
        style={styles.section}
      >
        <Text style={styles.sectionHeading}>Education</Text>
        <View style={[styles.gridContainer, (isDesktop || isTablet) && styles.twoColGrid]}>
          {/* B.Tech */}
          <View style={styles.eduCard}>
            <View style={styles.eduHeader}>
              <Feather name="book-open" size={20} color="#00f0ff" />
              <Text style={styles.eduYear}>2021 – 2024</Text>
            </View>
            <Text style={styles.eduTitle}>B.Tech – Computer Science & Engineering</Text>
            <Text style={styles.eduInst}>Kashi Institute of Technology (KIT), Varanasi</Text>
            <View style={styles.scoreBadge}>
              <Text style={styles.scoreText}>CGPA: 6.8</Text>
            </View>
          </View>

          {/* Diploma */}
          <View style={styles.eduCard}>
            <View style={styles.eduHeader}>
              <Feather name="award" size={20} color="#00f0ff" />
              <Text style={styles.eduYear}>2017 – 2020</Text>
            </View>
            <Text style={styles.eduTitle}>Diploma – Civil Engineering</Text>
            <Text style={styles.eduInst}>IAIT, Varanasi</Text>
            <View style={styles.scoreBadge}>
              <Text style={styles.scoreText}>Percentage: 74%</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 7. CERTIFICATIONS & ACHIEVEMENTS */}
      <View 
        id="certifications"
        onLayout={(e) => handleSectionLayout('certifications', e)}
        style={styles.section}
      >
        <Text style={styles.sectionHeading}>Certifications & Accomplishments</Text>
        <View style={styles.certList}>
          {/* Achievement 1 */}
          <View style={styles.certItem}>
            <View style={styles.certIconContainer}>
              <FontAwesome name="code" size={18} color="#00f0ff" />
            </View>
            <View style={styles.certContent}>
              <Text style={styles.certTitle}>3-Star Programmer in Java & MySQL</Text>
              <Text style={styles.certSource}>HackerRank Profile Accomplishment</Text>
            </View>
          </View>

          {/* Achievement 2 */}
          <View style={styles.certItem}>
            <View style={styles.certIconContainer}>
              <Feather name="cpu" size={18} color="#00f0ff" />
            </View>
            <View style={styles.certContent}>
              <Text style={styles.certTitle}>Python with IoT Development Certification</Text>
              <Text style={styles.certSource}>Softpro India Trainings</Text>
            </View>
          </View>

          {/* Achievement 3 */}
          <View style={styles.certItem}>
            <View style={styles.certIconContainer}>
              <Feather name="trending-up" size={18} color="#00f0ff" />
            </View>
            <View style={styles.certContent}>
              <Text style={styles.certTitle}>Agile Team Velocity Coach</Text>
              <Text style={styles.certSource}>Boosted intern onboarding and sprint velocities by coaching agile methodologies.</Text>
            </View>
          </View>

          {/* Achievement 4 */}
          <View style={styles.certItem}>
            <View style={styles.certIconContainer}>
              <Feather name="check-circle" size={18} color="#00f0ff" />
            </View>
            <View style={styles.certContent}>
              <Text style={styles.certTitle}>Production-Grade Feature Delivery</Text>
              <Text style={styles.certSource}>Consistent record of designing and delivering production features on schedule.</Text>
            </View>
          </View>
        </View>
      </View>

      {/* 8. CONTACT SECTION */}
      <View 
        id="contact"
        onLayout={(e) => handleSectionLayout('contact', e)}
        style={styles.section}
      >
        <Text style={styles.sectionHeading}>Get In Touch</Text>
        <View style={[styles.gridContainer, isDesktop && styles.contactGrid]}>
          {/* Info Card Col */}
          <View style={styles.contactInfoCol}>
            <Text style={styles.contactIntro}>
              Have a project, job opening, or want to discuss full-stack software development? 
              Feel free to reach out via the contact form or connect using the info below!
            </Text>

            <View style={styles.infoRowContainer}>
              <View style={styles.infoRow}>
                <Feather name="mail" size={18} color="#00f0ff" style={styles.infoIcon} />
                <Pressable onPress={() => Linking.openURL('mailto:ayushsingh17102000@gmail.com')}>
                  <Text style={styles.infoTextLink}>ayushsingh17102000@gmail.com</Text>
                </Pressable>
              </View>

              <View style={styles.infoRow}>
                <Feather name="phone" size={18} color="#00f0ff" style={styles.infoIcon} />
                <Pressable onPress={() => Linking.openURL('tel:+916392301514')}>
                  <Text style={styles.infoTextLink}>+91-6392301514</Text>
                </Pressable>
              </View>

              <View style={styles.infoRow}>
                <Feather name="map-pin" size={18} color="#00f0ff" style={styles.infoIcon} />
                <Text style={styles.infoText}>Ghaziabad, UP, India</Text>
              </View>
            </View>

            {/* Social Icons Link */}
            <View style={styles.socialRow}>
              <Pressable 
                onPress={() => Linking.openURL('https://github.com/AyushSingh172000')}
                style={({ hovered }) => [
                  styles.socialCircle,
                  Platform.OS === 'web' && hovered && styles.socialCircleHover
                ]}
              >
                <FontAwesome name="github" size={22} color="#ffffff" />
              </Pressable>

              <Pressable 
                onPress={() => Linking.openURL('https://linkedin.com/in/ayush-kumar-singh17102000')}
                style={({ hovered }) => [
                  styles.socialCircle,
                  Platform.OS === 'web' && hovered && styles.socialCircleHover
                ]}
              >
                <FontAwesome name="linkedin" size={20} color="#ffffff" />
              </Pressable>
            </View>
          </View>

          {/* Form Col */}
          <View style={styles.contactFormCol}>
            <ContactForm />
          </View>
        </View>
      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          &copy; {new Date().getFullYear()} Ayush Kumar Singh. All Rights Reserved.
        </Text>
        <Text style={styles.footerTech}>
          Designed & Built with Expo (React Native Web) + Express + Node.js
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    alignItems: 'center',
    paddingBottom: 40,
  },
  section: {
    width: '100%',
    maxWidth: 1000,
    paddingTop: 80,
    paddingBottom: 40,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.03)',
  },
  heroSection: {
    minHeight: '85vh',
    justifyContent: 'center',
    paddingTop: 140,
  },
  heroContent: {
    alignItems: 'flex-start',
    width: '100%',
  },
  heroGreeting: {
    color: '#00f0ff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  heroName: {
    color: '#ffffff',
    fontSize: 36,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 16,
    ...Platform.select({
      web: {
        fontSize: 'calc(24px + 3vw)',
        lineHeight: '1.1',
      },
      default: {
        fontSize: 36,
      }
    })
  },
  roleWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginBottom: 24,
  },
  roleStatic: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
  },
  heroSubtitle: {
    color: '#8b9bb4',
    fontSize: 16,
    lineHeight: 26,
    maxWidth: 600,
    marginBottom: 32,
  },
  ctaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  btnPrimary: {
    backgroundColor: '#00f0ff',
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
  btnPrimaryHover: {
    backgroundColor: '#00cce0',
    shadowColor: '#00f0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  btnSecondary: {
    borderColor: '#00f0ff',
    borderWidth: 1.5,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    transition: 'all 0.2s',
  },
  btnSecondaryHover: {
    backgroundColor: 'rgba(0, 240, 255, 0.08)',
  },
  btnPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  btnPrimaryText: {
    color: '#0a0e17',
    fontSize: 15,
    fontWeight: 'bold',
  },
  btnSecondaryText: {
    color: '#00f0ff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  sectionHeading: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 32,
    borderLeftWidth: 4,
    borderLeftColor: '#00f0ff',
    paddingLeft: 16,
  },
  gridContainer: {
    width: '100%',
  },
  twoColGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  aboutGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 40,
  },
  aboutTextCol: {
    flex: 3,
  },
  aboutParagraph: {
    color: '#8b9bb4',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 16,
  },
  aboutCardCol: {
    flex: 2,
    width: '100%',
  },
  aboutCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.08)',
    borderRadius: 16,
    padding: 24,
    ...Platform.select({
      web: {
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }
    })
  },
  aboutCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  aboutCardText: {
    marginLeft: 16,
  },
  aboutCardTitle: {
    color: '#8b9bb4',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  aboutCardVal: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 4,
  },
  skillsGrid: {
    gap: 16,
  },
  skillCategoryBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderColor: 'rgba(0, 240, 255, 0.06)',
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
  },
  skillCategoryHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  skillCategoryTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  skillBadgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
    transition: 'all 0.2s',
    ...Platform.select({
      web: {
        cursor: 'default',
        '&:hover': {
          borderColor: 'rgba(0, 240, 255, 0.3)',
          backgroundColor: 'rgba(0, 240, 255, 0.05)',
        }
      }
    })
  },
  skillBadgeText: {
    color: '#8b9bb4',
    fontSize: 13,
    fontWeight: '500',
  },
  projectsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 20,
  },
  eduCard: {
    flex: 1,
    minWidth: 280,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.08)',
    borderRadius: 16,
    padding: 20,
  },
  eduHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  eduYear: {
    color: '#00f0ff',
    fontSize: 13,
    fontWeight: 'bold',
  },
  eduTitle: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  eduInst: {
    color: '#8b9bb4',
    fontSize: 14,
    marginBottom: 16,
  },
  scoreBadge: {
    backgroundColor: 'rgba(0, 240, 255, 0.06)',
    borderColor: 'rgba(0, 240, 255, 0.15)',
    borderWidth: 1,
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  scoreText: {
    color: '#00f0ff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  certList: {
    gap: 16,
  },
  certItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderColor: 'rgba(0, 240, 255, 0.06)',
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
  },
  certIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: 'rgba(0, 240, 255, 0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  certContent: {
    flex: 1,
  },
  certTitle: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  certSource: {
    color: '#8b9bb4',
    fontSize: 13,
    marginTop: 2,
  },
  contactGrid: {
    flexDirection: 'row',
    gap: 40,
  },
  contactInfoCol: {
    flex: 1,
  },
  contactFormCol: {
    flex: 1.2,
    width: '100%',
  },
  contactIntro: {
    color: '#8b9bb4',
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 24,
  },
  infoRowContainer: {
    gap: 16,
    marginBottom: 30,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIcon: {
    marginRight: 16,
    width: 20,
  },
  infoText: {
    color: '#ffffff',
    fontSize: 15,
  },
  infoTextLink: {
    color: '#ffffff',
    fontSize: 15,
    textDecorationLine: 'underline',
    ...Platform.select({
      web: {
        cursor: 'pointer',
        '&:hover': {
          color: '#00f0ff',
        }
      }
    })
  },
  socialRow: {
    flexDirection: 'row',
    gap: 12,
  },
  socialCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.2s',
  },
  socialCircleHover: {
    borderColor: '#00f0ff',
    backgroundColor: 'rgba(0, 240, 255, 0.1)',
  },
  footer: {
    width: '100%',
    maxWidth: 1000,
    marginTop: 60,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.04)',
    alignItems: 'center',
  },
  footerText: {
    color: '#8b9bb4',
    fontSize: 13,
  },
  footerTech: {
    color: '#4a5d78',
    fontSize: 11,
    marginTop: 6,
  },
});

export default PortfolioScreen;
