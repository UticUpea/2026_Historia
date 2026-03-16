<template>
  <!-- Page Header Start -->
  <div class="carousel" style="height: calc(50vh - 35px);">
    <div class="carousel-item" style="height: calc(50vh - 35px);">
      <div class="carousel-img" style="position: absolute; background-size: cover; background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(asets/img/BackGround-UPEA-08.jpg);"></div>
      <div class="carousel-img banner-img"></div>
      
      <div class="carousel-text zoomIn animated">
        <h1 class="display-4 text-white mb-3 mt-0 mt-lg-5">VIDEOS</h1>
        <div class="d-inline-flex text-white">
          <p class="m-0"><a class="text-white" href="/">{{ institucionNombre }}</a></p>
          <p class="m-0 px-2">/</p>
          <p class="m-0">VIDEOS</p>
        </div>
      </div>
    </div>
  </div>
  <div class="container py-5">
    <div class="row">
      <div class="col-lg-8">
        <div class="">
          <div class="service-box-section set-bg text-center" data-setbg="">
            <div class="blog-area pd-top-120 pd-bottom-120">
              <div class="container">
                <div class="">
                  <div class="mb-5">
                    <form action="" @submit.prevent="buscar">
                      <div class="input-group">
                        <input type="text" class="form-control form-control-lg" 
                               placeholder="Buscar video"
                               v-model="search"
                               @input="buscar"/>
                        <div class="input-group-append">
                          <span class="input-group-text bg-transparent text-primary" @click="buscar">
                            <i class="fa fa-search"></i>
                          </span>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div class="" v-if="searchGet">
                    <h3 v-if="videosBusqueda.length == 0">
                      No se encontraron resultados para "{{ search }}".
                    </h3>
                    <div class="row justify-content-center" v-else>
                      <div class="col-12">
                        <h3>{{ videosBusqueda.length }} resultados</h3>
                        <hr />
                      </div>
                      <div class="col-lg-12 zoom" 
                           v-for="(vid, index) of videosBusqueda"
                           :key="index">
                        <div class="solid-service-box">
                          <iframe
                            :src="vid.video_enlace"
                            frameborder="0"
                            style="border-radius: 5px" 
                            width="100%" 
                            height="300px" 
                            allowfullscreen
                          />
                          <br>
                          <h5>{{ vid.video_titulo }}</h5>
                          <p v-html="vid.video_breve_descripcion"></p>
                          <hr color="black" size="3px">		
                        </div>
                      </div>          
                    </div>
                  </div>
                  <div v-else class="row justify-content-center">
                    <div v-if="videos.length == 0">
                      <h1>SIN VIDEOS</h1>
                    </div>
                    <div v-else class="col-lg-12" 
                         v-for="(vid, index) of videos"
                         :key="index">
                      <div class="solid-service-box">
                        <iframe
                          :src="vid.video_enlace"
                          frameborder="0"
                          style="border-radius: 5px" 
                          width="100%" 
                          height="300px"
                          allowfullscreen
                        />
                        <br>
                        <h5>{{ vid.video_titulo }}</h5>
                        <p v-html="vid.video_breve_descripcion"></p>
                        <hr color="black" size="3px">
                      </div>
                    </div>
                  </div>   
                </div>
              </div>
            </div>          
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
import SidebarCustom from "@/components/SidebarCustom.vue";
import { mapState, mapGetters } from "vuex";

export default {
  name: "VideosView",
  
  components: {
    SidebarCustom,
  },
  
  data() {
    return {
      search: "",
      searchGet: false,
    };
  },
  
  computed: {

    ...mapState(["Institucion"]),
    ...mapGetters(['videos']),

    institucionNombre() {
      return this.Institucion?.Descripcion?.institucion_nombre || 'la Carrera';
    },

    videosBusqueda() {
      if (!this.search.trim()) return this.videos;
      const term = this.search.toLowerCase();
      return this.videos.filter(vid => 
        vid.video_titulo?.toLowerCase().includes(term) ||
        vid.video_breve_descripcion?.toLowerCase().includes(term) ||
        vid.video_tipo?.toLowerCase().includes(term)
      );
    }
  },
  methods: {
    buscar() {
      this.searchGet = this.search.trim() !== "";
    }
  },
};
</script>

<style scoped>

.solid-service-box {
  margin-bottom: 2rem;
  padding: 1.5rem;
  border-radius: 8px;
  background: white;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.solid-service-box:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

.solid-service-box h5 {
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #333;
}

.solid-service-box p {
  font-size: 0.95rem;
  color: #666;
  line-height: 1.6;
}

.solid-service-box iframe {
  border-radius: 8px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* Responsive */
@media (max-width: 768px) {
  .solid-service-box {
    padding: 1rem;
  }
  
  .carousel-text h1 {
    font-size: 2rem !important;
  }
}
</style>