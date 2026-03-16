<template>
  <!-- Page Header Start -->
  <div class="carousel" style="height: calc(50vh - 35px);">
    <div class="carousel-item" style="height: calc(50vh - 35px);">
      <div class="carousel-img container-background-3" style="position: absolute; background-size: cover;"></div>
      <div class="carousel-img banner-img" style="position: absolute;"></div>
      
      <div class="carousel-text zoomIn animated">
        <h1 class="display-4 text-white mb-3 mt-0 mt-lg-5">PUBLICACIONES</h1>
        <div class="d-inline-flex text-white">
          <p class="m-0"><a class="text-white" href="/">{{ institucionNombre }}</a></p>
          <p class="m-0 px-2">/</p>
          <p class="m-0">DETALLE DE PUBLICACIÓN</p>
        </div>
      </div>
    </div>
  </div>

  <div class="container text-center py-5">
    <div class="row">
      <div class="col-lg-8 zoomIn animated">
        <div v-if="!publicacion && !errorGet" class="text-center py-5">
          <h4>Cargando información de la publicación...</h4>
        </div>
        <div v-else-if="errorGet" class="text-center py-5">
          <h4 class="text-danger">❌ Publicación no encontrada</h4>
          <button class="btn btn-color mt-3" @click="clickBack">Volver atrás</button>
        </div>
        <div v-else-if="publicacion" class="position-relative">
          <a :href="getImageUrl(publicacion.publicaciones_imagen)" target="_blank">
            <img 
              :src="getImageUrl(publicacion.publicaciones_imagen)"
              alt="img"
              style="cursor: zoom-in; width: 100%; border-radius: 8px;"
            />
          </a>
          <h3 class="m-0 mt-3">PUBLICACIÓN</h3>
          <div class="pt-4 pb-2 text-left"> 
            <h4 class="font-weight-bold">{{ publicacion.publicaciones_titulo }}</h4>
            <p>
              <i class="fa fa-calendar"></i> 
              <b>Fecha:</b> {{ formatDate(publicacion.publicaciones_fecha) }}
            </p>
            <p v-if="publicacion.publicaciones_autor">
              <i class="fa fa-user"></i> 
              <b>Autor:</b> {{ publicacion.publicaciones_autor }}
            </p>
            <p v-if="publicacion.publicaciones_tipo">
              <i class="fa fa-tag"></i> 
              <b>Tipo:</b> {{ publicacion.publicaciones_tipo }}
            </p>
          </div>
          <div class="mb-5 text-left">
            <b>Descripción</b>
            <p v-html="publicacion.publicaciones_descripcion"></p>
          </div>
          <div v-if="publicacion.publicaciones_documento" class="mb-4 text-left">
            <b>Documento Adjunto</b>
            <div class="mt-2">
              <a 
                :href="getPdfUrl(publicacion.publicaciones_documento)" 
                target="_blank"
                class="btn btn-primary"
              >
                <i class="fa fa-download"></i> Descargar Documento
              </a>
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
  name: "DetallePublicacion",
  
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
    ...mapGetters(['publicaciones']),

    institucionNombre() {
      return this.Institucion?.Descripcion?.institucion_nombre || 'la Carrera';
    },
    publicacion() {
      const id = parseInt(this.$route.params.idPub);
      return this.publicaciones.find(p => p.publicaciones_id === id) || null;
    }
  },

  methods: {
    getImageUrl(filename) {
      return api.getImageUrl(filename);
    },
    getPdfUrl(filename) {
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
    publicacion: {
      handler(newVal) {
        if (!newVal && this.publicaciones.length > 0) {
          this.errorGet = true;
          console.warn('Publicación no encontrada con ID:', this.$route.params.idPub);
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

.btn-primary {
  background-color: #007bff;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.3s ease;
}

.btn-primary:hover {
  background-color: #0056b3;
  color: white;
}

/* Responsive */
@media (max-width: 768px) {
  .carousel-text h1 {
    font-size: 2rem !important;
  }
}
</style>