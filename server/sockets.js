import { send } from "vite";

function sockets(io, socket, data, staticData) {
  
  socket.on('getUILabels', function(lang) {
    socket.emit('uiLabels', staticData.getUILabels(lang));
  });

  socket.on('getRandomCourseQuestion', function(lang) {
    socket.emit('randomCourseQuestion', staticData.getRandomCourseQuestion(lang));
  });

  socket.on('getProgramDistribution', function(userDistribution) {
    if (!userDistribution || typeof userDistribution !== 'object' || Array.isArray(userDistribution)) {
      socket.emit('programMatchesError', 'Ogiltig användarfördelning.');
      return;
    }

    const matches = staticData.getTopProgramMatches(userDistribution);
    socket.emit('programMatches', matches);
  });

  function lobbyCount(roomId, leavingSocketId) {
    const members = io.adapter.rooms.get(roomId);
    if (!members) {
      return 0;
    }
    let count = 0;
    for (const memberId of members) {
      if (memberId !== leavingSocketId && !data.isRoomOwner(roomId, memberId)) {
        count++;
      }
    }
    return count;
  }

  function sendLobbyCount(roomId, leavingSocketId) {
    io.to(roomId).emit("lobbyCounterUpdate", lobbyCount(roomId, leavingSocketId));
  }

  socket.on('createRoom', function(d) {
    data.createRoom(d.roomId, d.lang, socket.id) //Spara rumskaparens socketID så den kan göra unika saker.
    socket.join(d.roomId);
    socket.emit('roomData', data.getRoom(d.roomId));
  });

  socket.on('lockLobbyProfile', function(d) { // Deltagare i rummet ska kunna låsa sitt namn och sin distribuering
    if (!d || !data.roomExists(d.roomId)) {
      socket.emit("lobbyProfileError", "Rummet finns inte.");
      return;
    }

    const name = typeof d.name === "string" ? d.name.trim() : "";

    if (name.length < 1) {
      socket.emit("lobbyProfileError", "Namnet måste vara minst ett tecken.");
      return;
    }

    if (name.length > 30) {
      socket.emit("lobbyProfileError", "Namnet får max vara 30 tecken.");
      return;
    }

    if (!d.distribution || Object.keys(d.distribution).length === 0) {
      socket.emit("lobbyProfileError", "Du måste välja minst ett ämne.");
      return;
    }

    socket.join(d.roomId);

    data.lockLobbyProfile(
      d.roomId,
      socket.id,
      name,
      d.distribution
    );

    io.to(d.roomId).emit(
      "participantsUpdate",
      data.getParticipants(d.roomId)
    );

    socket.emit("lobbyProfileLocked");
  });

  socket.on("removeParticipant", function(d) {
    if (!d || !data.isRoomOwner(d.roomId, socket.id)) {
      socket.emit("roomActionError", "Enbart rumsägaren kan ta bort användare från rummet.");
      return;
    }

    const participant = data.removeParticipant(d.roomId, d.participantId);

    if (!participant) {
      return;
    }

    io.to(participant.id).emit("removedFromLobby", {
      roomId: d.roomId,
      message: "Du har tagits bort från lobbyn."
    });

    /*
    const participantSocket = io.sockets.get(participant.id);
    if (participantSocket) {
      participantSocket.leave(d.roomId);
    }

    sendLobbyCount(d.roomId);
    */

    io.to(d.roomId).emit(
      "participantsUpdate",
      data.getParticipants(d.roomId)
    );
  });

  socket.on("leaveRoom", function(roomId) {
    if (!data.roomExists(roomId) || data.isRoomOwner(roomId, socket.id)) {
      return;
    }

    data.removeParticipant(roomId, socket.id);
    socket.leave(roomId);

    io.to(roomId).emit("participantsUpdate", data.getParticipants(roomId));

    sendLobbyCount(roomId);
  });

  socket.on('addQuestion', function(d) {
    data.addQuestion(d.pollId, {q: d.q, a: d.a});
    socket.emit('questionUpdate', data.activateQuestion(d.pollId));
  });

  function joinRoom(roomId) {
    if (!data.roomExists(roomId)) {
      socket.emit("roomJoinError", "Rummet finns inte");
      return;
    }

    socket.join(roomId);
    sendLobbyCount(roomId);
    socket.emit('participantsUpdate', data.getParticipants(roomId));
    socket.emit('questionUpdate', data.activateQuestion(roomId));
    socket.emit('submittedAnswersUpdate', data.getSubmittedAnswers(roomId));
  }

  socket.on("disconnecting", function() {
    for (const roomId of socket.rooms) {
      if (data.roomExists(roomId)) {
        sendLobbyCount(roomId, socket.id);
      }
    }
  });

  socket.on('joinRoom', joinRoom);
  socket.on('joinPoll', joinRoom);

  socket.on('participateInPoll', function(d) {
    data.participateInRoom(d.pollId, d.name);
    io.to(d.pollId).emit('participantsUpdate', data.getParticipants(d.pollId));
  });
  socket.on('startPoll', function(pollId) {
    io.to(pollId).emit('startPoll');
  })
  socket.on('runQuestion', function(d) {
    let question = data.activateQuestion(d.pollId, d.questionNumber);
    io.to(d.pollId).emit('questionUpdate', question);
    io.to(d.pollId).emit('submittedAnswersUpdate', data.getSubmittedAnswers(d.pollId));
  });

  socket.on('submitAnswer', function(d) {
    data.submitAnswer(d.pollId, d.answer);
    io.to(d.pollId).emit('submittedAnswersUpdate', data.getSubmittedAnswers(d.pollId));
  }); 
}

export { sockets };