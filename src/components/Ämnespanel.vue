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
        <MinStapel :distribution="distribution" :colors="categoryColors" />
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import MinStapel from '@/components/MinStapel.vue'
import generalSubjects from '../../server/data/General_subject.json'

const subjectCategories = [...new Set(Object.values(generalSubjects).flat())]

const categoryColors = {
  Matematik: '#562c29',
  Ekonomi: '#ab5852',
  Biologi: '#cb9979',
  Kemi: '#eadaa0',
  Samhälle: '#d69e49',
  Fysik: '#838469',
  Miljö: '#657268',
  IT: '#476066'
}


/*Sparar valda ämnen i en array*/
const selectedSubjects = ref([])


/*Klick: lägger till eller tar bort ämnet från arrayen beroende på om det redan finns där*/
function toggleSubject(category) {
  if (selectedSubjects.value.includes(category)) {
    selectedSubjects.value = selectedSubjects.value.filter(
      (subject) => subject !== category
    )
  } else {
    selectedSubjects.value = [...selectedSubjects.value, category]
  }
}


/* Fördelning i andel (0–1) av valda ämnen */
const distribution = computed(() => {
  const n = selectedSubjects.value.length
  const result = {}
  for (const subject of selectedSubjects.value) {
    result[subject] = 1 / n
  }
  return result
})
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