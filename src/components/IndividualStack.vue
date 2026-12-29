<template>
    <div class="MyBar">
      <span v-if="!Object.keys(distribution).length" class="empty">
        {{ t('myBar') }}
      </span>
  
      <!-- Lägger till en div för varje ämne i distributionen, med höjd och färg baserat på andelen -->
      <div
        v-for="(share, subject, index) in distribution"
        :key="subject"
        class="segment"
        :style="{ height: share * 100 + '%', backgroundColor: colors[subject] }"
        :title="subjectName(subject) + ': ' + Math.round(share * 100) + '%'"
      >
        <span class="segment-label">
        <span>{{ subjectName(subject) }}</span>
        <span>{{ Math.round(share * 100) }}%</span>
        </span>

      <!-- Handtag i överkanten, men inte på den överste biten-->
       <div
        v-if="index < Object.keys(distribution).length - 1"
        class="handle"
        @mousedown="dragMouseDown(index, $event)"
       ></div>
      </div>
    </div>
  </template>

<script setup>

import { t, subjectName } from '@/language' /* Om options API görs måste metod t läggas till, se CreateView.vue methods */

/*Andel per ämne i distributionen, med färg baserat på kategorifärgerna*/

  const props = defineProps({
      distribution: {
          type: Object,
          default: () => ({})
      },
      colors: {
          type: Object,
          default: () => ({})
      }
  })
  const emit = defineEmits(['update:distribution'])

  var pos2 = 0, pos4 = 0;
  var dragIndex = 0, barHeight = 0;

  function dragMouseDown(index, e) {
    e = e || window.event;
    e.preventDefault();
    dragIndex = index;
    barHeight = e.target.closest('.MyBar').getBoundingClientRect().height;
    // get the mouse cursor position at startup:
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    // call a function whenever the cursor moves:
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    // calculate the new cursor position:
    pos2 = e.clientY - pos4;
    pos4 = e.clientY;
    // flyttar andel mellan två grannsegment
    const entries = Object.entries(props.distribution);
    const [lowerName, lowerShare] = entries[dragIndex];
    const [upperName, upperShare] = entries[dragIndex + 1];
    const pairTotal = lowerShare + upperShare;
    const newLower = Math.min(pairTotal - 0.05, Math.max(0.05, lowerShare + pos2 / barHeight));

    emit('update:distribution', {
      ...props.distribution,
      [lowerName]: newLower,
      [upperName]: pairTotal - newLower
    });
    }

  function closeDragElement() {
    /* stop moving when mouse button is released:*/
    document.onmouseup = null;
    document.onmousemove = null;
  }


</script>

<style scoped>
.MyBar {
    background-color: rgb(255, 255, 255);
    border-radius: 12px;
    color: black;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    flex: 1;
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
    color: black;
    font-size: 0.8rem;
    position: relative
}

.segment-label {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.handle{
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 100%;
    height: 10px;
    cursor: ns-resize;
    z-index: 1;
}

.handle::after {
    content: '';
    position: absolute;
    top: 4px;
    left: 50%;
    width: 40px;
    transform: translateX(-50%);
    height: 2px;
    background-color: white;
    border-radius: 1px;
}
</style>