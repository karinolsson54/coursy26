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
    lobbyInfo: 'När du skapat din ideala ämnesfördelning i stapeln till vänster kan du ange ett namn och låsa in din ämnes-stapel genom att klicka på "Redo". Rumsägaren sätter igång spelet när alla i rummet är redo!',
    submit: 'Redo', noRoom: 'Det finns inget rum med det rums-ID:t.', name: "Namn", locked: "Låst", waitingForLock: "Väntar på att låsa", 
    removedFromLobby: "Du har tagits bort från lobbyn.", removeParticipant: "Ta bort", participants: "Deltagare i lobbyn"},
  en: { createRoom: 'Create room', startPage: 'Start page', roomID: 'Room-ID', clear: 'Clear', 
    subjects: 'Subjects', percent: 'Percent', myBar: 'My bar', invalidRoom: 'Invalid room ID', 
    roomCode: 'Room code', createRoomInfo: 'Create a room and share the code with your friends to...', 
    lobbyInfo: 'When you have created your ideal subject distribution you can enter your name and click "Ready" to lock in your subject bar. The room owner will start the game when all participant are ready!',
    submit: 'Ready', noRoom: 'There is no room with that room ID.',   name: "Name", locked: "Locked", waitingForLock: "Waiting to lock",
    removedFromLobby: "You have been removed from the lobby.", removeParticipant: "Remove", participants: "Participants in lobby"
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