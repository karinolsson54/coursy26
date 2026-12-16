<template>
  <main class="start-grid">
    <section class="right-rectangles">
      <article
        v-for="match in programMatches"
        :key="match.programCode"
        class="rectangle"
      >
        <h2>{{ match.programName }}</h2>
        <p>{{ (match.score * 100).toFixed(1) }} % match</p>
      </article>
    </section>

    <p v-if="matchError" role="alert">
      {{ matchError }}
    </p>
  </main>

</template>

<script>
  import io from 'socket.io-client';

  const socket = io("localhost:3000");

  export default {
    name: 'StartView',

    props: {
      userDistribution: {
        type: Object,
        required: true
      }
    },

    data: function () {
      return {
        programMatches: [],
        matchError: ''
      }
    },

    created: function () {
      socket.on("programMatches", this.handleProgramMatches);
      socket.on("programMatchesError", this.handleProgramMatchesError);

      this.requestProgramMatches(this.userDistribution);
    },

    watch: {
      userDistribution: {
        deep: true,
        handler: function (newDistribution) {
          this.requestProgramMatches(newDistribution);
        }
      }
    },

    beforeUnmount: function () {
      socket.off("programMatches", this.handleProgramMatches);
      socket.off("programMatchesError", this.handleProgramMatchesError);
    },

    methods: {
      requestProgramMatches: function (distribution) {
        this.matchError = '';

        if (!distribution || Object.keys(distribution).length === 0) {
          this.programMatches = [];
          return;
        }

        socket.emit("getProgramDistribution", distribution);
      },

      handleProgramMatches: function (matches) {
        this.programMatches = matches;
      },

      handleProgramMatchesError: function (errorMessage) {
        this.matchError = errorMessage;
      }
    }
  }
</script>

<style scoped>
.start-grid {
  height: 100%;
  min-height: 0;
  display: grid;
}





.rectangle {
  min-width: 0;
  background-color: rgb(230, 230, 230);
  border-radius: 12px;
  color: black;
  display: grid;
  place-items: center;
  
}

/*
.rectangle-left {
  height: 100%;
  min-width: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  grid-template-rows: repeat(4, minmax(0, 1fr));
  background-color: #f5e492;
}*/





.right-rectangles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 5rem;
  padding: 5.25rem 3.5rem 2.5rem;
}


</style>
