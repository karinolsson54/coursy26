<template>
  <main class="lobby">
    <h1>Lobby</h1>
    <h2>Rums-ID: {{ roomId }}</h2>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <p>Gör din ideologiska ämnesfördelning och klicka sedan på "Skicka"</p>
    <p>för att kunna jämföra med andra deltagare i samma rum.</p>
    <section>
    <button class="submit-button"
      type="button"
      @click="submitSubjectLobby()">
      Skicka
      </button>
    </section>
  </main>
</template>

<script>
import io from 'socket.io-client';
const socket = io("localhost:3000");

export default {
  name: 'LobbyView',
  data: function () {
    return {
      roomId: "",
      errorMessage: ""
    }
  },
  created: function () {
    this.roomId = this.$route.params.id;
    socket.on("roomJoinError", this.handleRoomJoinError);
    socket.emit("joinRoom", this.roomId);
  },
  beforeUnmount: function () {
    socket.off("roomJoinError", this.handleRoomJoinError);
  },
  methods: {
    handleRoomJoinError: function (message) {
      this.errorMessage = message;
    },
    submitSubjectLobby: function () { 
      socket.emit(this.roomId, this.userDistribution)
    }
  }
}
</script>

<style scoped>

.submit-button {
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