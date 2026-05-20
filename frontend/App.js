import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, StatusBar } from 'react-native';
import BackgroundMesh from './src/components/BackgroundMesh';
import Navbar from './src/components/Navbar';
import PortfolioScreen from './src/screens/PortfolioScreen';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  const handleScrollStateChange = (sectionKey) => {
    setActiveSection(sectionKey);
  };

  const handleSectionSelect = (sectionKey) => {
    setActiveSection(sectionKey);
    // Invoke the scroll function registered by PortfolioScreen
    if (window.scrollToSection) {
      window.scrollToSection(sectionKey);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0a0e17" />
      <BackgroundMesh>
        <Navbar 
          activeSection={activeSection} 
          onSectionSelect={handleSectionSelect} 
        />
        <PortfolioScreen 
          onScrollStateChange={handleScrollStateChange} 
        />
      </BackgroundMesh>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0a0e17',
  },
});
