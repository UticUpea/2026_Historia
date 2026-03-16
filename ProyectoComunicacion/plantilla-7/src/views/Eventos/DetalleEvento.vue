<template>
  <!-- Page Header Start -->
  <div class="carousel" style="height: calc(50vh - 35px);">
    <div class="carousel-item" style="height: calc(50vh - 35px);">
      <div class="carousel-img container-background-3" style="position: absolute; background-size: cover;"></div>
      <div class="carousel-img banner-img" style="position: absolute;"></div>
      
      <div class="carousel-text zoomIn animated">
        <h1 class="display-4 text-white mb-3 mt-0 mt-lg-5">EVENTOS</h1>
        <div class="d-inline-flex text-white">
          <p class="m-0"><a class="text-white" href="/">{{ institucionNombre }}</a></p>
          <p class="m-0 px-2">/</p>
          <p class="m-0">DETALLE DEL EVENTO</p>
        </div>
      </div>
    </div>
  </div>

  <div class="container text-center py-5">
    <div class="row">
      <div class="col-lg-8 zoomIn animated">
        <div v-if="!evento && !errorGet" class="text-center py-5">
          <h4>Cargando información del evento...</h4>
        </div>
        <div v-else-if="errorGet" class="text-center py-5">
          <h4 class="text-danger">❌ Evento no encontrado</h4>
          <button class="btn btn-color mt-3" @click="clickBack">Volver atrás</button>
        </div>
        <div v-else-if="evento" class="position-relative">
          <a :href="getImageUrl(evento.evento_imagen)" target="_blank">
            <img 
              :src="getImageUrl(evento.evento_imagen)"
              alt="img"
              style="cursor: zoom-in; width: 100%; border-radius: 8px;"
            />
          </a>
          
          <h3 class="m-0 mt-3">{{ evento.evento_titulo }}</h3>
          <div class="pt-4 pb-2 text-left"> 
            <p>
              <i class="fa fa-calendar"></i> 
              <b>Fecha:</b> {{ formatDate(evento.evento_fecha) }}
            </p>
            <p>
              <i class="fa fa-clock"></i> 
              <b>Hora:</b> {{ evento.evento_hora }}
            </p>
            <p>
              <i class="fa fa-map-marker"></i> 
              <b>Lugar:</b> {{ evento.evento_lugar }}
            </p>
            <p v-if="evento.tipo_evento">
              <i class="fa fa-tag"></i> 
              <b>Tipo:</b> {{ evento.tipo_evento }}
            </p>
          </div>
          <div class="mb-5 text-left">
            <b>Descripción</b>
            <p v-html="evento.evento_descripcion"></p>
          </div>
          <div v-if="evento.galeria && evento.galeria.length > 0" class="mb-5 text-left">
            <b>Galería</b>
            <div class="row mt-3">
              <div class="col-4 mb-2" v-for="(img, index) of evento.galeria" :key="index">
                <a :href="getImageUrl(img)" target="_blank">
                  <img 
                    :src="getImageUrl(img)" 
                    alt="Galería" 
                    class="img-fluid rounded"
                    style="cursor: zoom-in;"
                  />
                </a>
              </div>
            </div>
          </div>
          <div class="text-center mt-4">
            <button class="btn btn-color" @click="clickBack">
              <i class="fa fa-arrow-left"></i> Volver atrás
            </button>
          </div>      
        </div>
      </div>
      <div class="col-lg-4 mt-5 mt-lg-0">
        <SidebarCustom></SidebarCustom>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from "vuex";
import SidebarCustom from "@/components/SidebarCustom.vue";
import api from "@/plugins/axios";

export default {
  name: "DetalleEvento",
  
  components: { 
    SidebarCustom 
  },
  
  data() {
    return {
      errorGet: false,
    };
  },
  
  computed: {
    ...mapState(["Institucion"]),
    ...mapGetters(['eventos']),

    institucionNombre() {
      return this.Institucion?.Descripcion?.institucion_nombre || 'la Carrera';
    },
    evento() {
      const id = parseInt(this.$route.params.idEv);
      return this.eventos.find(e => e.evento_id === id) || null;
    }
  },

  methods: {
    getImageUrl(filename) {
      return api.getImageUrl(filename);
    },
    formatDate(fecha) {
      if (!fecha) return '';
      const meses = [
        "enero", "febrero", "marzo", "abril", "mayo", "junio",
        "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
      ];
      const fechaCadena = fecha.substr(0, 10);
      const fechaArray = fechaCadena.split("-");
      return `${fechaArray[2]} de ${meses[parseInt(fechaArray[1]) - 1]} de ${fechaArray[0]}`;
    },
    clickBack() {
      this.$store.commit("clickLink");
      this.$router.go(-1);
    }
  },

  watch: {
    evento: {
      handler(newVal) {
        if (!newVal && this.eventos.length > 0) {
          this.errorGet = true;
          console.warn('Evento no encontrado con ID:', this.$route.params.idEv);
        } else {
          this.errorGet = false;
          this.$store.commit("loading");
        }
      },
      immediate: true
    }
  }
};
</script>

<style scoped>
img[style*="cursor: zoom-in"] {
  border-radius: 8px;
  margin-bottom: 1rem;
  transition: transform 0.3s ease;
}

img[style*="cursor: zoom-in"]:hover {
  transform: scale(1.02);
}

.btn-color {
  padding: 10px 25px;
  background-color: var(--main-color, #007bff);
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.btn-color:hover {
  background-color: var(--main-color-2, #0056b3);
}

@media (max-width: 768px) {
  .carousel-text h1 {
    font-size: 2rem !important;
  }
}
</style>