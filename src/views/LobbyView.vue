<template>
  <main class="lobby">
    <h1>Lobby</h1>
    <p>Rums-ID: {{ roomId }}</p>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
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
    }
  }
}
</script>
