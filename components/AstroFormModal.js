import React, { useState, useEffect } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import DropDownPicker from "react-native-dropdown-picker";

export default function AstroFormModal({ visible, onClose }) {
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [location, setLocation] = useState('');
  const [currentCity, setCurrentCity] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    { label: "Мужской", value: "male" },
    { label: "Женский", value: "female" },
  ]);

  // Debug log to see if modal receives the visible prop
  useEffect(() => {
    console.log('AstroFormModal visible prop:', visible);
  }, [visible]);

  // Close dropdown when modal closes
  useEffect(() => {
    if (!visible) {
      setOpen(false);
    }
  }, [visible]);

  const handleSubmit = () => {
    console.log('Form submitted:', {
      name,
      birthDate,
      location,
      currentCity,
      gender,
      email
    });
    onClose();
  };

  const handleClose = () => {
    setOpen(false); // Close dropdown first
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={handleClose}
    >
      <View style={styles.overlay}>
        <View style={[styles.modalBox, { zIndex: open ? 1000 : 1 }]}>
          <ScrollView 
            contentContainerStyle={{ paddingHorizontal: 20 }}
            nestedScrollEnabled={true}
            showsVerticalScrollIndicator={false}
          >
            <Text style={styles.title}>🌟 Астрологическая анкета</Text>

            <Text style={styles.label}>Имя *</Text>
            <TextInput
              style={styles.input}
              placeholder="Введите ваше имя"
              value={name}
              onChangeText={setName}
            />

            <Text style={styles.label}>Дата рождения (ДД/ММ/ГГГГ) *</Text>
            <TextInput
              style={styles.input}
              placeholder="Например: 14/09/1995"
              value={birthDate}
              onChangeText={setBirthDate}
              keyboardType="numeric"
            />

            <Text style={styles.label}>Город рождения</Text>
            <TextInput
              style={styles.input}
              placeholder="Введите город"
              value={location}
              onChangeText={setLocation}
            />

            <Text style={styles.label}>Текущий город</Text>
            <TextInput
              style={styles.input}
              placeholder="Введите город"
              value={currentCity}
              onChangeText={setCurrentCity}
            />

            <Text style={styles.label}>Пол</Text>
            <View style={styles.dropdownWrapper}>
              <DropDownPicker
                open={open}
                value={gender}
                items={items}
                setOpen={setOpen}
                setValue={setGender}
                setItems={setItems}
                placeholder="Выберите пол"
                style={styles.dropdown}
                dropDownContainerStyle={[
                  styles.dropdownContainer,
                  { zIndex: 1000 }
                ]}
                zIndex={1000}
                zIndexInverse={3000}
              />
            </View>

            {/* Add extra space when dropdown is open */}
            {open && <View style={{ height: 120 }} />}

            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="Введите email"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />

            <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
              <Text style={styles.submitBtnText}>✨ Отправить данные</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelBtn} onPress={handleClose}>
              <Text style={styles.cancelBtnText}>Отмена</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { 
    flex: 1, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  modalBox: { 
    width: '90%', 
    maxHeight: '80%',
    backgroundColor: '#fff', 
    borderRadius: 18, 
    paddingVertical: 20 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    marginBottom: 20,
    color: '#333'
  },
  label: { 
    marginBottom: 6, 
    fontWeight: '600', 
    fontSize: 14,
    color: '#333'
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 12, 
    padding: 12, 
    marginBottom: 15,
    fontSize: 16
  },
  dropdownWrapper: {
    marginBottom: 15,
    zIndex: 1000,
  },
  dropdown: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    minHeight: 48,
  },
  dropdownContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 12,
    zIndex: 1000,
  },
  submitBtn: { 
    backgroundColor: '#667eea', 
    borderRadius: 12, 
    padding: 16, 
    alignItems: 'center', 
    marginTop: 10 
  },
  submitBtnText: {
    color: '#fff', 
    fontWeight: '600',
    fontSize: 16
  },
  cancelBtn: {
    marginTop: 10,
    padding: 10
  },
  cancelBtnText: {
    color: '#667eea', 
    textAlign: 'center',
    fontSize: 16
  }
});