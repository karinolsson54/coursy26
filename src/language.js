import { ref } from 'vue'

export const lang = ref(localStorage.getItem('lang') || 'sv')

export function setLang(l) {
  lang.value = l
  localStorage.setItem('lang', l)
}

const messages = {
  sv: { createRoom: 'Skapa rum', startPage: 'Startsida', roomID: 'Rums-ID', clear: 'Rensa', 
    subjects: 'Ämnen', percent: 'Procent', myBar: 'Min stapel', invalidRoom: 'Ogiltigt rums-ID', 
    roomCode: 'Rums-kod', createRoomInfo: 'Skapa ett rum och dela koden med dina vänner för att...', 
    lobbyInfo: 'Skapa din ideologiska ämnesfördelning och klicka sedan på "Skicka" för att kunna jämföra med andra deltagare i samma rum.',
    submit: 'Skicka', noRoom: 'Det finns inget rum med det rums-ID:t.'},
  en: { createRoom: 'Create room', startPage: 'Start page', roomID: 'Room-ID', clear: 'Clear', 
    subjects: 'Subjects', percent: 'Percent', myBar: 'My bar', invalidRoom: 'Invalid room ID', 
    roomCode: 'Room code', createRoomInfo: 'Create a room and share the code with your friends to...', 
    lobbyInfo: 'Create your ideological subject distribution and then click "Submit" to compare with other participants in the same room.',
    submit: 'Submit', noRoom: 'There is no room with that room ID.'
  },
}

export function t(key) {
  return messages[lang.value][key] ?? key
}

const subjectNames = {
  sv: { Optional: 'Valfritt' },
  en: {
    'Biologi, bioteknik & medicin': 'Biology, Biotech & Medicine', 'Industriell ekonomi': 'Industrial Economics', 'Fysik': 'Physics', 'Data & IT': 'Data & IT', 'Kemi & material': 'Chemistry & Materials', 'Elektro & reglerteknik': 'Electrical & Control Eng.',
    'Matematik': 'Mathematics', 'Energi, miljö & geovetenskap': 'Energy, Environment & Earth science', 'Samhälle & Humaniora': 'Society & Humanities', 'Maskin & bygg': 'Mechanical & Civil', Optional: 'Optional'
  }

}

export function subjectName(subject) {
  return subjectNames[lang.value]?.[subject] ?? subject
}