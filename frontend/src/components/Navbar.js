import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  Pressable, 
  useWindowDimensions, 
  Platform 
} from 'react-native';
import { Feather, FontAwesome } from '@expo/vector-icons';

const navItems = [
  { key: 'hero', label: 'Home' },
  { key: 'about', label: 'About' },
  { key: 'skills', label: 'Skills' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
  { key: 'education', label: 'Education' },
  { key: 'certifications', label: 'Awards' },
  { key: 'contact', label: 'Contact' }
];

const Navbar = ({ activeSection, onSectionSelect }) => {
  const { width } = useWindowDimensions();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isMobile = width < 768;

  const handleNavClick = (sectionKey) => {
    onSectionSelect(sectionKey);
    setIsMobileMenuOpen(false);
  };

  const renderNavLinks = (horizontal = true) => {
    return navItems.map((item) => {
      const isActive = activeSection === item.key;
      return (
        <Pressable
          key={item.key}
          onPress={() => handleNavClick(item.key)}
          style={({ hovered, pressed }) => [
            styles.navLink,
            !horizontal && styles.navLinkVertical,
            isActive && styles.navLinkActive,
            Platform.OS === 'web' && hovered && styles.navLinkHovered,
            pressed && styles.navLinkPressed
          ]}
        >
          <Text style={[
            styles.navLinkText,
            isActive && styles.navLinkTextActive
          ]}>
            {item.label}
          </Text>
        </Pressable>
      );
    });
  };

  return (
    <View style={styles.outerContainer}>
      <View style={[styles.navbarContainer, isMobile && styles.navbarMobile]}>
        {/* Logo Section */}
        <Pressable 
          onPress={() => handleNavClick('hero')}
          style={styles.logoContainer}
        >
          <Text style={styles.logoText}>Ayush<Text style={styles.logoAccent}>.Dev</Text></Text>
        </Pressable>

        {/* Desktop Menu */}
        {!isMobile && (
          <View style={styles.desktopNavList}>
            {renderNavLinks(true)}
          </View>
        )}

        {/* Mobile Menu Icon */}
        {isMobile && (
          <Pressable 
            onPress={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={styles.menuIcon}
          >
            <Feather 
              name={isMobileMenuOpen ? "x" : "menu"} 
              size={24} 
              color="#00f0ff" 
            />
          </Pressable>
        )}
      </View>

      {/* Mobile Menu Dropdown */}
      {isMobile && isMobileMenuOpen && (
        <View style={styles.mobileDropdown}>
          {renderNavLinks(false)}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    position: 'absolute',
    top: 20,
    left: 0,
    right: 0,
    zIndex: 9999,
    alignItems: 'center',
    paddingHorizontal: 20,
    // Support web backdrop blur
    ...Platform.select({
      web: {
        position: 'fixed',
      }
    })
  },
  navbarContainer: {
    width: '100%',
    maxWidth: 1000,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(10, 14, 23, 0.75)', // Glassmorphism dark background
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.15)', // Electric cyan border
    borderRadius: 50,
    paddingVertical: 10,
    paddingHorizontal: 24,
    shadowColor: '#00f0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    ...Platform.select({
      web: {
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }
    })
  },
  navbarMobile: {
    borderRadius: 24,
    paddingVertical: 12,
  },
  logoContainer: {
    cursor: 'pointer',
  },
  logoText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 0.5,
  },
  logoAccent: {
    color: '#00f0ff', // Electric cyan accent
  },
  desktopNavList: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  navLink: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 2,
    transition: 'all 0.2s ease-in-out',
  },
  navLinkVertical: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    marginVertical: 4,
  },
  navLinkHovered: {
    backgroundColor: 'rgba(0, 240, 255, 0.08)',
  },
  navLinkPressed: {
    opacity: 0.7,
  },
  navLinkActive: {
    backgroundColor: 'rgba(0, 240, 255, 0.15)',
    borderColor: 'rgba(0, 240, 255, 0.3)',
    borderWidth: 1,
  },
  navLinkText: {
    color: '#8b9bb4', // Secondary muted text
    fontSize: 14,
    fontWeight: '500',
  },
  navLinkTextActive: {
    color: '#00f0ff', // Highlight active link
    fontWeight: 'bold',
  },
  menuIcon: {
    padding: 4,
  },
  mobileDropdown: {
    width: '100%',
    maxWidth: 500,
    marginTop: 10,
    backgroundColor: 'rgba(10, 14, 23, 0.95)',
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.15)',
    borderRadius: 20,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#00f0ff',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
    ...Platform.select({
      web: {
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }
    })
  }
});

export default Navbar;
