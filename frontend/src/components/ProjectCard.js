import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Pressable, 
  Linking, 
  Platform 
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const ProjectCard = ({ title, description, tags, repoLink, demoLink, year }) => {
  
  const handleLinkPress = (url) => {
    if (url) {
      Linking.openURL(url).catch((err) => console.error("Error opening URL:", err));
    }
  };

  return (
    <View style={styles.cardContainer}>
      <Pressable
        style={({ hovered, pressed }) => [
          styles.card,
          Platform.OS === 'web' && hovered && styles.cardHovered,
          pressed && styles.cardPressed
        ]}
      >
        {/* Card Header (Year & Action Links) */}
        <View style={styles.headerRow}>
          <Text style={styles.yearText}>{year}</Text>
          <View style={styles.linksRow}>
            {repoLink && (
              <Pressable 
                onPress={() => handleLinkPress(repoLink)}
                style={({ hovered }) => [
                  styles.iconButton,
                  Platform.OS === 'web' && hovered && styles.iconButtonHovered
                ]}
              >
                <Feather name="github" size={18} color="#00f0ff" />
              </Pressable>
            )}
            {demoLink && (
              <Pressable 
                onPress={() => handleLinkPress(demoLink)}
                style={({ hovered }) => [
                  styles.iconButton,
                  Platform.OS === 'web' && hovered && styles.iconButtonHovered
                ]}
              >
                <Feather name="external-link" size={18} color="#00f0ff" />
              </Pressable>
            )}
          </View>
        </View>

        {/* Project Details */}
        <Text style={styles.titleText}>{title}</Text>
        <Text style={styles.descriptionText}>{description}</Text>

        {/* Technology Badges */}
        <View style={styles.tagsContainer}>
          {tags.map((tag, index) => (
            <View key={index} style={styles.tagBadge}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    marginVertical: 12,
    width: '100%',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.08)',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#00f0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 10,
    elevation: 2,
    transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
    ...Platform.select({
      web: {
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }
    })
  },
  cardHovered: {
    transform: [{ translateY: -6 }],
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
    borderColor: 'rgba(0, 240, 255, 0.3)',
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowColor: '#00f0ff',
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }]
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  yearText: {
    color: 'rgba(0, 240, 255, 0.7)',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  linksRow: {
    flexDirection: 'row',
  },
  iconButton: {
    padding: 6,
    borderRadius: 8,
    marginLeft: 8,
    backgroundColor: 'rgba(0, 240, 255, 0.05)',
    transition: 'background-color 0.2s',
  },
  iconButtonHovered: {
    backgroundColor: 'rgba(0, 240, 255, 0.15)',
  },
  titleText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  descriptionText: {
    color: '#8b9bb4',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagBadge: {
    backgroundColor: 'rgba(0, 240, 255, 0.05)',
    borderColor: 'rgba(0, 240, 255, 0.15)',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    color: '#00f0ff',
    fontSize: 11,
    fontWeight: '600',
  },
});

export default ProjectCard;
