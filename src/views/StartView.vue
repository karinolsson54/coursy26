<template>
  <main class="start-grid">
    <section class="right-rectangles">
      <div class="rectangle">Ruta 1</div>
      <div class="rectangle">Ruta 2</div>
      <div class="rectangle">Ruta 3</div>
    </section>
  </main>

</template>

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
