import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Pressable, 
  ActivityIndicator, 
  Platform 
} from 'react-native';

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' or 'error'
  const [statusMsg, setStatusMsg] = useState('');

  // Input focus tracking
  const [focusedField, setFocusedField] = useState(null);

  const validate = () => {
    let tempErrors = {};
    if (!form.name.trim()) tempErrors.name = 'Name is required';
    if (!form.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      tempErrors.email = 'Invalid email address';
    }
    if (!form.message.trim()) tempErrors.message = 'Message is required';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);
    setStatus(null);
    setStatusMsg('');

    const backendUrl = process.env.EXPO_PUBLIC_BACKEND_URL || 'http://localhost:5000';
    
    try {
      const response = await fetch(`${backendUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setStatusMsg('Thank you! Your message has been sent successfully.');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setStatusMsg(data.message || 'Failed to send message. Please try again later.');
      }
    } catch (err) {
      console.error('Submit API error:', err);
      setStatus('error');
      setStatusMsg('Network error. Please make sure the backend is running and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.formCard}>
      <Text style={styles.formTitle}>Send a Message</Text>
      
      {status && (
        <View style={[
          styles.statusBox, 
          status === 'success' ? styles.successBox : styles.errorBox
        ]}>
          <Text style={[
            styles.statusText,
            status === 'success' ? styles.successText : styles.errorText
          ]}>
            {statusMsg}
          </Text>
        </View>
      )}

      {/* Name Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Full Name</Text>
        <TextInput
          style={[
            styles.input,
            focusedField === 'name' && styles.inputFocused,
            errors.name && styles.inputError
          ]}
          placeholder="John Doe"
          placeholderTextColor="#4a5d78"
          value={form.name}
          onChangeText={(val) => {
            setForm({ ...form, name: val });
            if (errors.name) setErrors({ ...errors, name: null });
          }}
          onFocus={() => setFocusedField('name')}
          onBlur={() => setFocusedField(null)}
          editable={!loading}
        />
        {errors.name && <Text style={styles.errorLabel}>{errors.name}</Text>}
      </View>

      {/* Email Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={[
            styles.input,
            focusedField === 'email' && styles.inputFocused,
            errors.email && styles.inputError
          ]}
          placeholder="john@example.com"
          placeholderTextColor="#4a5d78"
          keyboardType="email-address"
          autoCapitalize="none"
          value={form.email}
          onChangeText={(val) => {
            setForm({ ...form, email: val });
            if (errors.email) setErrors({ ...errors, email: null });
          }}
          onFocus={() => setFocusedField('email')}
          onBlur={() => setFocusedField(null)}
          editable={!loading}
        />
        {errors.email && <Text style={styles.errorLabel}>{errors.email}</Text>}
      </View>

      {/* Message Input */}
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Message</Text>
        <TextInput
          style={[
            styles.input,
            styles.textArea,
            focusedField === 'message' && styles.inputFocused,
            errors.message && styles.inputError
          ]}
          placeholder="Hi Ayush, let's collaborate on..."
          placeholderTextColor="#4a5d78"
          multiline
          numberOfLines={5}
          value={form.message}
          onChangeText={(val) => {
            setForm({ ...form, message: val });
            if (errors.message) setErrors({ ...errors, message: null });
          }}
          onFocus={() => setFocusedField('message')}
          onBlur={() => setFocusedField(null)}
          editable={!loading}
        />
        {errors.message && <Text style={styles.errorLabel}>{errors.message}</Text>}
      </View>

      {/* Submit Button */}
      <Pressable
        onPress={handleSubmit}
        disabled={loading}
        style={({ hovered, pressed }) => [
          styles.submitButton,
          loading && styles.submitButtonDisabled,
          Platform.OS === 'web' && hovered && !loading && styles.submitButtonHovered,
          pressed && !loading && styles.submitButtonPressed
        ]}
      >
        {loading ? (
          <ActivityIndicator color="#0a0e17" size="small" />
        ) : (
          <Text style={styles.submitButtonText}>Send Message</Text>
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  formCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.02)',
    borderWidth: 1,
    borderColor: 'rgba(0, 240, 255, 0.08)',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    ...Platform.select({
      web: {
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }
    })
  },
  formTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  statusBox: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
    borderWidth: 1,
  },
  successBox: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderColor: 'rgba(16, 185, 129, 0.3)',
  },
  errorBox: {
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  statusText: {
    fontSize: 14,
    textAlign: 'center',
  },
  successText: {
    color: '#10b981',
  },
  errorText: {
    color: '#ef4444',
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    color: '#8b9bb4',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    color: '#ffffff',
    fontSize: 15,
    ...Platform.select({
      web: {
        outlineStyle: 'none',
        transition: 'all 0.2s',
      }
    })
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  inputFocused: {
    borderColor: '#00f0ff',
    shadowColor: '#00f0ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 3,
    backgroundColor: 'rgba(0, 240, 255, 0.02)',
  },
  inputError: {
    borderColor: '#ef4444',
  },
  errorLabel: {
    color: '#ef4444',
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#00f0ff',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    transition: 'all 0.2s',
  },
  submitButtonDisabled: {
    backgroundColor: 'rgba(0, 240, 255, 0.4)',
  },
  submitButtonHovered: {
    backgroundColor: '#00cce0',
    shadowColor: '#00f0ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  submitButtonPressed: {
    transform: [{ scale: 0.98 }]
  },
  submitButtonText: {
    color: '#0a0e17',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ContactForm;
