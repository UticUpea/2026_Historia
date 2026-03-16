<template>
  <!-- Page Header Start -->
  <div class="carousel" style="height: calc(50vh - 35px);">
    <div class="carousel-item" style="height: calc(50vh - 35px);">
      <div class="carousel-img" style="position: absolute; background-size: cover; background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(asets/img/BackGround-UPEA-08.jpg);"></div>
      <div class="carousel-img banner-img"></div>
      
      <div class="carousel-text">
        <h1 class="display-4 text-white mb-3 mt-0 mt-lg-5">VIDEO</h1>
        <div class="d-inline-flex text-white">
          <p class="m-0"><a class="text-white" href="/">{{ institucionNombre }}</a></p>
          <p class="m-0 px-2">/</p>
          <p class="m-0">DETALLE DE VIDEO</p>
        </div>
      </div>
    </div>
  </div>
  <div class="container text-center py-5">
    <div class="row">
      <div class="col-lg-8 zoomIn animated">
        <div v-if="!video && !errorGet" class="text-center py-5">
          <h4>Cargando información del video...</h4>
        </div>
        <div v-else-if="errorGet" class="text-center py-5">
          <h1 class="text-danger">❌ Video inexistente</h1>
          <button class="btn btn-color mt-3" @click="clickBack">Volver atrás</button>
        </div>
        <div v-else-if="video" class="position-relative">
          <iframe
            :src="video.video_enlace"
            style="width: 100%; aspect-ratio: 16/9; border-radius: 10px;"
            frameborder="0"
            allowfullscreen="allowfullscreen"
          />
          
          <h3 class="m-0 mt-3">VIDEOS</h3>
          <div class="pt-4 pb-2 text-left"> 
            <h4 class="font-weight-bold">{{ video.video_titulo }}</h4>
            
            <p v-if="video.video_tipo">
              <i class="fa fa-tag"></i> 
              <b>Tipo:</b> {{ video.video_tipo }}
            </p>
            
            <p v-if="video.video_estado !== undefined">
              <i class="fa fa-check-circle"></i> 
              <b>Estado:</b> {{ video.video_estado === 1 ? "Activo" : "Inactivo" }}
            </p>
          </div>
          <div class="mb-5 text-left">
            <b>Descripción</b>
            <p v-html="video.video_breve_descripcion"></p>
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

export default {
  name: "DetalleVideo",
  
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
    ...mapGetters(['videos']),

    institucionNombre() {
      return this.Institucion?.Descripcion?.institucion_nombre || 'la Carrera';
    },
    video() {
      const id = parseInt(this.$route.params.idVid);
      return this.videos.find(v => v.video_id === id) || null;
    }
  },

  methods: {
    clickBack() {
      this.$store.commit("clickLink");
      this.$router.go(-1);
    }
  },
  
  watch: {
    video: {
      handler(newVal) {
        if (!newVal && this.videos.length > 0) {
          this.errorGet = true;
          console.warn('Video no encontrado con ID:', this.$route.params.idVid);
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
iframe {
  border-radius: 10px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.3s ease;
}

iframe:hover {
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
  
  iframe {
    aspect-ratio: 16/9;
    height: auto;
  }
}
</style>