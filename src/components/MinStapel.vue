<template>
    <div class="MyBar">
      <span v-if="!Object.keys(distribution).length" class="empty">
        Min Stapel
      </span>
  
      <!-- Lägger till en div för varje ämne i distributionen, med höjd och färg baserat på andelen -->
      <div
        v-for="(share, subject) in distribution"
        :key="subject"
        class="segment"
        :style="{ height: share * 100 + '%', backgroundColor: colors[subject] }"
        :title="subject + ': ' + Math.round(share * 100) + '%'"
      >
        {{ subject }}
      </div>
    </div>
  </template>

/*Andel per ämne i distributionen, med färg baserat på kategorifärgerna*/
<script setup>
defineProps({
    distribution: {
        type: Object,
        default: () => ({})
    },
    colors: {
        type: Object,
        default: () => ({})
    }
})

</script>

<style scoped>
.MyBar {
    background-color: rgb(255, 255, 255);
    border-radius: 12px;
    color: black;
    display: flex;
    flex-direction: column-reverse;
    overflow: hidden;
    height: 100%;
    min-height: 0;
    max-width: 100%;
}

.empty {
margin:auto;
}

.segment {
    width: 100%;
    flex-shrink: 0;
    display: grid;
    place-items: center;
    justify-content: center;
    color: white;
    font-size: 0.8rem;
    transition: height 0.3s ease; /*mjuk animation*/
}
</style>