<template>
  <!-- <div>
    Poll link: 
    <input type="text" v-model="roomId">
    <button v-on:click="createPoll">
      Create poll
    </button>
    <div>
      {{ uiLabels.question }}:
      <input type="text" v-model="question">
      <div>
        Answers:
        <input v-for="(_, i) in answers" 
               v-model="answers[i]" 
               v-bind:key="'answer' + i">
        <button v-on:click="addAnswer">
          Add answer alternative
        </button>
      </div>
    </div>
    <button v-on:click="addQuestion">
      Add question
    </button>
    <button v-on:click="getRandomCourseQuestion">
      {{ uiLabels.randomCourseQuestion }}
    </button>
    <input type="number" v-model="questionNumber">
    <button v-on:click="startPoll">
      Start poll
    </button>
    <button v-on:click="runQuestion">
      Run question
    </button>
    <router-link v-bind:to="'/result/' + roomId">Check result</router-link>
    Data: {{ pollData }}
  </div>-->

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
</template>

<script>
import io from 'socket.io-client';
import { t, lang, setLang } from '@/language'
const socket = io("localhost:3000");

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
    socket.emit( "getUILabels", this.lang );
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
