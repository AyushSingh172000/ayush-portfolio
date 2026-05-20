import React, { useState, useEffect } from 'react';
import { Text, StyleSheet, View } from 'react-native';

const Typewriter = ({ 
  words = ["Full-Stack Developer", "React Native Developer", "CRM Builder"], 
  typingSpeed = 100, 
  deletingSpeed = 50, 
  delayBetweenWords = 1500 
}) => {
  const [currentText, setCurrentText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [cursorVisible, setCursorVisible] = useState(true);

  // Blinking cursor effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 500);
    return () => clearInterval(cursorInterval);
  }, []);

  // Typewriter typing and deleting logic
  useEffect(() => {
    let timer;
    const activeWord = words[wordIndex];

    if (isDeleting) {
      // Deleting letters
      timer = setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1));
      }, deletingSpeed);
    } else {
      // Typing letters
      timer = setTimeout(() => {
        setCurrentText(activeWord.slice(0, currentText.length + 1));
      }, typingSpeed);
    }

    // Handlers for switching states
    if (!isDeleting && currentText === activeWord) {
      // Completed typing, wait then start deleting
      timer = setTimeout(() => setIsDeleting(true), delayBetweenWords);
    } else if (isDeleting && currentText === '') {
      // Completed deleting, move to next word
      setIsDeleting(false);
      setWordIndex(prev => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        {currentText}
        <Text style={[styles.cursor, { opacity: cursorVisible ? 1 : 0 }]}>|</Text>
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00f0ff', // Electric cyan accent
    letterSpacing: 0.5,
  },
  cursor: {
    color: '#00f0ff',
    fontWeight: 'bold',
  },
});

export default Typewriter;
