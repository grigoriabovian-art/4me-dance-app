import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

const DANCE_OPTIONS = [
  'Хореография на каблуках',
  'Танцы на пилоне',
  'Трюки на пилоне',
  'Танцы на стрипах',
  'Растяжка',
  'Джаз фанк',
];

export default function BookingScreen() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedDance, setSelectedDance] = useState(null);

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim() || !selectedDance) {
      Alert.alert('Заполните все поля', 'Пожалуйста, укажите имя, телефон и выберите направление.');
      return;
    }
    Alert.alert(
      'Заявка отправлена',
      `${name}, мы свяжемся с вами по номеру ${phone} для записи на "${selectedDance}".`
    );
    setName('');
    setPhone('');
    setSelectedDance(null);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>ЗАПИСЬ</Text>
          <Text style={styles.headerSubtitle}>
            Оставьте заявку, и мы подберем для вас удобное время
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Text style={styles.label}>ИМЯ</Text>
          <TextInput
            style={styles.input}
            placeholder="Введите ваше имя"
            placeholderTextColor="#555555"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />

          <Text style={styles.label}>ТЕЛЕФОН</Text>
          <TextInput
            style={styles.input}
            placeholder="+7 (___) ___-__-__"
            placeholderTextColor="#555555"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>НАПРАВЛЕНИЕ</Text>
          <View style={styles.optionsGrid}>
            {DANCE_OPTIONS.map((option) => {
              const isSelected = selectedDance === option;
              return (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.optionButton,
                    isSelected && styles.optionButtonSelected,
                  ]}
                  onPress={() => setSelectedDance(option)}
                  activeOpacity={0.7}
                >
                  <Text
                    style={[
                      styles.optionText,
                      isSelected && styles.optionTextSelected,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          activeOpacity={0.85}
        >
          <Text style={styles.submitText}>ЗАПИСАТЬСЯ</Text>
        </TouchableOpacity>

        {/* Fine print */}
        <Text style={styles.finePrint}>
          Нажимая кнопку, вы соглашаетесь с условиями обработки персональных данных
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#050505',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 3,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#B3B3B3',
    lineHeight: 20,
  },
  form: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B3B3B3',
    letterSpacing: 2,
    marginBottom: 10,
    marginTop: 20,
  },
  input: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    paddingHorizontal: 18,
    paddingVertical: 16,
    fontSize: 15,
    color: '#FFFFFF',
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  optionButton: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  optionButtonSelected: {
    borderColor: '#FF007F',
    backgroundColor: 'rgba(255, 0, 127, 0.1)',
  },
  optionText: {
    fontSize: 13,
    color: '#888888',
    fontWeight: '600',
  },
  optionTextSelected: {
    color: '#FF007F',
  },
  submitButton: {
    backgroundColor: '#FF007F',
    borderRadius: 16,
    marginHorizontal: 20,
    marginTop: 36,
    paddingVertical: 18,
    alignItems: 'center',
    shadowColor: '#FF007F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 3,
  },
  finePrint: {
    fontSize: 11,
    color: '#555555',
    textAlign: 'center',
    marginTop: 16,
    paddingHorizontal: 40,
    lineHeight: 16,
  },
});
