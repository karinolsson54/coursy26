<template>
  <main class="create-room">
    <h1>{{ t('createRoom') }}</h1>
    <p> {{ t('createRoomInfo') }}</p>
    <button class="create-room-button"
      type="button" @click="generateRoomCode">
      {{ t('createRoom') }}    
    </button>
    <p v-if="roomId" class="room-code" aria-live="polite">
      {{ t('roomCode') }}: {{ roomId }}
    </p>
  </main>
  <section v-if="roomId" class="participant-list">
    <p>{{ lobbyCount }} antal personer i lobbyn</p>
    <h2>Deltagare som är redo:</h2>
    <p v-if="roomData.participants?.length === 0">
      Ingen deltagare ännu. 
    </p>   
    <article v-for="participant in roomData.participants" :key="participant.id">
      <strong>{{ participant.name }}</strong>
      <span v-if="participant.locked"> - låst</span>
      <span v-else> - har inte låst</span>

      <button type="button" @click="removeParticipant(participant.id)">
        Ta bort
      </button>
    </article>
  </section>
</template>

<script>
import io from 'socket.io-client';
import { t, lang, setLang } from '@/language'
const socket = io("https://programkompassen.onrender.com");

export default {
  name: 'CreateView',
  data: function () {
    return {
      lang: localStorage.getItem("lang") || "en",
      roomId: "",
      question: "",
      answers: ["", ""],
      questionNumber: 0,
      roomData: {},
      uiLabels: {},
      lobbyCount: 0
    }
  },
  created: function () {
    socket.on( "uiLabels", labels => this.uiLabels = labels );
    socket.on( "roomData", data => this.roomData = data );
    socket.on( "participantsUpdate", p => this.roomData.participants = p );
    socket.on( "randomCourseQuestion", question => {
      this.question = question.q;
      this.answers = question.a;
      this.addQuestion();
    });
    socket.on("lobbyCounterUpdate", this.updateLobbyCount);
    socket.emit( "getUILabels", this.lang );
  },

  beforeUnmount: function () {
    socket.off("lobbyCounterUpdate", this.updateLobbyCount);
  },

  methods: {
    t,
    generateRoomCode: function () {
      const digits = String(Math.floor(Math.random() * 1000000)).padStart(6, "0");
      this.roomId = digits.slice(0, 3) + "-" + digits.slice(3);
      this.createRoom();
    },
    createRoom: function () {
      socket.emit("createRoom", {roomId: this.roomId, lang: this.lang })
      socket.emit("joinRoom", this.roomId);
    },
    removeParticipant: function(participantId) {
      socket.emit("removeParticipant", {
        roomId: this.roomId,
        participantId: participantId
      });
    },
    startPoll: function () {
      socket.emit("startPoll", this.roomId)
    },
    addQuestion: function () {
      socket.emit("addQuestion", {pollId: this.roomId, q: this.question, a: this.answers } )
    },
    getRandomCourseQuestion: function () {
      socket.emit("getRandomCourseQuestion", this.lang);
    },
    addAnswer: function () {
      this.answers.push("");
    },
    runQuestion: function () {
      socket.emit("runQuestion", {pollId: this.roomId, questionNumber: this.questionNumber})
    },
    updateLobbyCount: function(count) {
      this.lobbyCount = count;
    }
  }
}
</script>

<style scoped>
.create-view {
  display: grid;
  justify-items: center;
  align-content: start;
  gap: 1rem;
  padding: 2rem;
  
}

.room-code {
  font-size: 1.5rem;
  font-weight: bold;
  letter-spacing: 0.1em;
}

.create-room-button {
  background-color: rgb(153, 0, 0);
  color: white;
  border-radius: 6px;
  cursor: pointer;
  height: 2rem; 
  padding: 0 1rem; 
  font-weight: 600;
  font-size: 1.2rem;
}
</style>
