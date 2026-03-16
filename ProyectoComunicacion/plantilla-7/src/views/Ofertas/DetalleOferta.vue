<template>
  <div class="carousel" style="height: calc(50vh - 35px);">
    <div class="carousel-item" style="height: calc(50vh - 35px);">
      <div class="carousel-img container-background-3" style="position: absolute; background-size: cover;"></div>
      <div class="carousel-img banner-img" style="position: absolute;"></div>
      
      <div class="carousel-text zoomIn animated">
        <h1 class="display-4 text-white mb-3 mt-0 mt-lg-5">OFERTAS ACADÉMICAS</h1>
        <div class="d-inline-flex text-white">
          <p class="m-0"><a class="text-white" href="/">{{ institucionNombre }}</a></p>
          <p class="m-0 px-2">/</p>
          <p class="m-0">DETALLE DE OFERTA</p>
        </div>
      </div>
    </div>
  </div>

  <div class="container text-center py-5">
    <div class="row">
      <div class="col-lg-8 zoomIn animated">
        <div v-if="!oferta && !errorGet" class="text-center py-5">
          <h4>Cargando información de la oferta...</h4>
        </div>
        <div v-else-if="errorGet" class="text-center py-5">
          <h4 class="text-danger">❌ Oferta no encontrada</h4>
          <button class="btn btn-color mt-3" @click="clickBack">Volver atrás</button>
        </div>
        <div v-else-if="oferta" class="position-relative">
          <a :href="getImageUrl(oferta.ofertas_imagen)" target="_blank">
            <img 
              :src="getImageUrl(oferta.ofertas_imagen)"
              alt="img"
              style="cursor: zoom-in; width: 100%; border-radius: 8px;"
            />
          </a>
          
          <h3 class="m-0 mt-3">{{ oferta.ofertas_titulo }}</h3>
          <div class="pt-4 pb-2 text-left"> 
            <p>
              <i class="fa fa-calendar"></i> 
              <b>Fecha Inscripciones:</b>
              <br>
              {{ formatDate(oferta.ofertas_inscripciones_ini) }} - 
              {{ formatDate(oferta.ofertas_inscripciones_fin) }}
            </p>
            
            <p v-if="oferta.ofertas_fecha_examen">
              <i class="fa fa-calendar-check"></i> 
              <b>Fecha Examen:</b> {{ formatDate(oferta.ofertas_fecha_examen) }}
            </p>
            
            <p v-if="oferta.ofertas_referencia">
              <i class="fa fa-info-circle"></i> 
              <b>Referencias:</b> {{ oferta.ofertas_referencia }}
            </p>
            
            <p v-if="oferta.ofertas_estado !== undefined">
              <i class="fa fa-check-circle"></i> 
              <b>Estado:</b> {{ oferta.ofertas_estado === 1 ? "Activo" : "Inactivo" }}
            </p>
          </div>
          <div class="mb-5 text-left">
            <b>Descripción de la Oferta</b>
            <p v-html="oferta.ofertas_descripcion"></p>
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
  name: "DetalleOferta",
  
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
    ...mapGetters(['ofertas']),

    institucionNombre() {
      return this.Institucion?.Descripcion?.institucion_nombre || 'la Carrera';
    },
    oferta() {
      const id = parseInt(this.$route.params.idOfer);
      return this.ofertas.find(o => o.ofertas_id === id) || null;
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
    oferta: {
      handler(newVal) {
        if (!newVal && this.ofertas.length > 0) {
          this.errorGet = true;
          console.warn('Oferta no encontrada con ID:', this.$route.params.idOfer);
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

img {
  border-radius: 8px;
  transition: transform 0.3s ease;
}

img:hover {
  transform: scale(1.01);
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

/* Responsive */
@media (max-width: 768px) {
  .carousel-text h1 {
    font-size: 2rem !important;
  }
}
</style>