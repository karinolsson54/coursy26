<template>
  <div class="subject-panel">
    <section class="kursinfo">
      <button
        v-for="category in subjectCategories"
        :key="category"
        type="button"
        class="subject-button"
        :class="{ selected: selectedSubjects.includes(category) }"
        :style="{ backgroundColor: categoryColors[category] }"
        @click="toggleSubject(category)"
      >
        {{ category }}
      </button>

    
    </section>

    <!-- Räknar procenten för varje ämne -->
    <section class="percentage">
        Procent
        <p v-for="(share, subject) in distribution" :key="subject">
          {{ subject }}: {{ Math.round(share * 100) }}%
        </p>
    </section>
    <section class="MyBarSection">
    <button class="clearButton"
        type="button"
        @click="clearSubjectsList()">
        Rensa
    </button>
    <IndividualStack v-model:distribution="distribution" :colors="categoryColors" />    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import IndividualStack from '@/components/IndividualStack.vue'
import generalSubjects from '../../server/data/General_subject.json'

<<<<<<< HEAD:src/components/LeftSidePanel.vue
const subjectCategories = ['Biologi',
  'Ekonomi',
  'Fysik',
  'IT',
  'Kemi',
  'Matematik',
  'Miljö',
  'Samhälle',
  'Teknik',]
=======
const emit = defineEmits(['distribution-changed'])

const subjectCategories = [...new Set(Object.values(generalSubjects).flat())]
>>>>>>> Test-av-annan-uträkning:src/components/Ämnespanel.vue

const categoryColors = {
  Biologi:   '#7ed957',  // grön
  Ekonomi:   '#ff7a7a',  // röd/korall
  Fysik:     '#ffb347',  // orange
  IT:        '#5ec8ff',  // ljusblå
  Kemi:      '#ffe94d',  // gul
  Matematik: '#ff8ad8',  // rosa/magenta
  Miljö:     '#4fe0c0',  // turkos
  Samhälle:  '#c8a2ff',  // lila
  Teknik:    '#b08a5a',  // brun
  Optional:  '#d0d0d0',  // neutral ljusgrå
}

/*Andlen av valda ämnen i distributionen, med färg baserat på kategorifärgerna*/
const distribution = ref({})

/*Valda ämnen = nycklarna i distribtion, räknas automatiskt ut*/
const selectedSubjects = computed(() => Object.keys(distribution.value))

function clearSubjectsList() {
  distribution.value={}
}

/* Klick: lägger till eller tar bort ämnet. De andra ämnena justeras proportionellt */
function toggleSubject(category) {
  const current = distribution.value
  const subjects = Object.keys(current)   // alla valda ämnen (plural)
  const result = {}


  if (category in current) {
    // Ta bort ämnet
    const removed = current[category]
    const remaining = 1 - removed
    for (const subject of subjects) {     // ett ämne i taget (singular)
      if (subject === category) continue
      // Skydd: om det borttagna ämnet hade allt, dela lika i stället
      result[subject] = remaining > 0
        ? current[subject] / remaining
        : 1 / (subjects.length - 1)
    }                                     // loopen slutar HÄR, efter result-raden
  } else {
    // Lägg till ämnet
    const n = subjects.length
    for (const subject of subjects) {
      result[subject] = current[subject] * n / (n + 1)
    }
    result[category] = 1 / (n + 1)
  }

<<<<<<< HEAD:src/components/LeftSidePanel.vue
const sortedKeys = Object.keys(result).sort((a, b) => a.localeCompare(b, 'sv'));
const sorted = {}
=======
  distribution.value = result

  emit('distribution-changed', distribution.value)
}
>>>>>>> Test-av-annan-uträkning:src/components/Ämnespanel.vue

for (const key of sortedKeys) {

sorted[key] = result[key]


}
distribution.value = sorted
}


</script>

<style>
.subject-panel {
  display: grid;
  grid-template-columns: 2fr 1fr 3fr;
  grid-template-rows: minmax(0, 1fr);
  gap: 1rem;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  padding: 1rem;
  background-color: rgb(230, 230, 230);  
}

.kursinfo {
  grid-column: 1;
  grid-row: 1;
  min-height: 0;
  overflow-y: auto;
  
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

}

.MyBarSection {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  min-height: 0;
}

.clearButton {
  background-color: rgb(153, 0, 0);
  color: white;
  border-radius: 6px;
  cursor: pointer;
  height: 2rem;          /* kollegans rad, tillbaka */
  padding: 0 1rem;       /* var 0.5rem 1rem: ingen vertikal padding, annars ryms inte texten */
  font-size: 1.3rem;
  font-weight: bold;
}

.subject-button.selected {
  outline: 3px solid black;
  font-weight: bold;
}
.subject-button {
  width: 100%;
  display: grid;
  min-height: 3rem;
  box-sizing: border-box;
  flex-shrink: 0;

  grid-template-columns: minmax(0, 1fr);
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  text-align: left;
  cursor: pointer;
  border-radius: 4px;
}

.rectangle-choosing {
  
  grid-column: 3 / 5;
  grid-row: 1 / 5;
  place-self: stretch;
  margin: 3.5rem 2.833rem;

  
}

.choosing-button {
  grid-column: 3 / 5;
  grid-row: 2;
  margin: 3.5rem 2.833rem;
  min-height: 3rem;
  
}
</style>