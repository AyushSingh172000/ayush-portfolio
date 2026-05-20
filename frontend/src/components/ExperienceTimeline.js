import React from 'react';
import { StyleSheet, Text, View, Platform } from 'react-native';

const experiences = [
  {
    company: "Vijatshi Software Pvt. Ltd.",
    role: "Software Developer",
    period: "Feb 2025 – Present",
    location: "Noida, UP",
    achievements: [
      "Built 3 production React Native Expo 54 apps (Rhinotech, Coriander, DMS)",
      "Implemented Expo Push Notifications across all apps",
      "Designed full-stack CRM using Frappe + Vue.js 3",
      "Integrated Meta Leads API & Google Sheets API",
      "Built Chart.js real-time analytics dashboard",
      "Extended ERPNext modules with Python",
      "Mentored 2 interns, led sprint planning and code reviews"
    ]
  }
];

const ExperienceTimeline = () => {
  return (
    <View style={styles.container}>
      {experiences.map((exp, index) => (
        <View key={index} style={styles.timelineItem}>
          {/* Vertical line and dot indicator */}
          <View style={styles.indicatorColumn}>
            <View style={styles.dot} />
            {index < experiences.length - 1 && <View style={styles.line} />}
          </View>

          {/* Content Card */}
          <View style={styles.contentCard}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.roleText}>{exp.role}</Text>
                <Text style={styles.companyText}>{exp.company}</Text>
              </View>
              <View style={styles.metaContainer}>
                <Text style={styles.periodText}>{exp.period}</Text>
                <Text style={styles.locationText}>{exp.location}</Text>
              </View>
            </View>

            {/* Achievements checklist */}
            <View style={styles.achievementsList}>
              {exp.achievements.map((ach, achIndex) => (
                <View key={achIndex} style={styles.bulletRow}>
                  <Text style={styles.bulletSymbol}>•</Text>
                  <Text style={styles.bulletText}>{ach}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    width: '100%',
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  indicatorColumn: {
    alignItems: 'center',
    marginRight: 16,
    width: 20,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#00f0ff', // Cyan dot
    borderWidth: 3,
    borderColor: '#0a0e17', // Match BG
    shadowColor: '#00f0ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 4,
    marginTop: 6,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: 'rgba(0, 240, 255, 0.15)',
    marginTop: 4,
  },
  contentCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.08)',
    borderRadius: 16,
    padding: 20,
    ...Platform.select({
      web: {
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }
    })
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
    paddingBottom: 12,
    marginBottom: 12,
  },
  roleText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  companyText: {
    color: '#00f0ff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 2,
  },
  metaContainer: {
    alignItems: 'flex-end',
    ...Platform.select({
      web: {
        textAlign: 'right',
      }
    })
  },
  periodText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '500',
  },
  locationText: {
    color: '#8b9bb4',
    fontSize: 12,
    marginTop: 2,
  },
  achievementsList: {
    gap: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletSymbol: {
    color: '#00f0ff',
    marginRight: 8,
    fontSize: 14,
    lineHeight: 18,
  },
  bulletText: {
    color: '#8b9bb4',
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },
});

export default ExperienceTimeline;
