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

  socket.on('createRoom', function(d) {
    data.createRoom(d.roomId, d.lang)
    socket.emit('roomData', data.getRoom(d.roomId));
  });

  socket.on('addQuestion', function(d) {
    data.addQuestion(d.pollId, {q: d.q, a: d.a});
    socket.emit('questionUpdate', data.activateQuestion(d.pollId));
  });

  function joinRoom(roomId) {
    if (!data.roomExists(roomId)) {
      socket.emit('roomJoinError', 'Det finns inget rum med det rums-ID:t.');
      return;
    }

    socket.join(roomId);
    socket.emit('questionUpdate', data.activateQuestion(roomId))
    socket.emit('submittedAnswersUpdate', data.getSubmittedAnswers(roomId));
  }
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