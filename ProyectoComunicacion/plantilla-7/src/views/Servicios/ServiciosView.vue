<template>
  <!-- Page Header Start -->
  <div class="carousel" style="height: calc(50vh - 35px);">
    <div class="carousel-item" style="height: calc(50vh - 35px);">
      <div class="carousel-img container-background-3" style="position: absolute; background-size: cover;"></div>
      <div class="carousel-img banner-img" style="position: absolute;"></div>
      
      <div class="carousel-text zoomIn animated">
        <h1 class="display-4 text-white mb-3 mt-0 mt-lg-5">SERVICIOS</h1>
        <div class="d-inline-flex text-white">
          <p class="m-0"><a class="text-white" href="/">{{ institucionNombre }}</a></p>
          <p class="m-0 px-2">/</p>
          <p class="m-0">SERVICIOS</p>
        </div>
      </div>
    </div>
  </div>
  <div class="container-fluid-secundary p-0 mb-5 pb-5" style="position: relative;">
    <div class="row justify-content-center animate-box wow animated">
      <div class="text-center mb-5">
        <h1 class="mt-2 mb-3">SERVICIOS MÁS RECIENTES</h1>       
      </div>
    </div>
    <div class="container"> 
      <Carousel :autoplay="5000" :items-to-show="1" :wrapAround="true" :transition="500" style="height: 400px;">
        <Slide class="" v-for="(serv, index) of serviciosRecientes" :key="index" style="height: 380px;">
          <router-link
            :to="'/detalleServicio/' + serv.serv_id"
            @click="$store.commit('clickLink')"
          >
            <img style="object-fit: cover; height: 300px;"
                 :src="getImageUrl(serv.serv_imagen)"
                 alt="img"
            />
            <h4>{{ serv.serv_nombre }}</h4> 
          </router-link>  
        </Slide>
        <template #addons>
          <Pagination />
          <Navigation />
        </template>
      </Carousel>
    </div>        
  </div>
  <div class="container">
    <div class="col-lg-4 mt-5 mt-lg-0">
      <div class="mb-5">
        <form action="" @submit.prevent="buscar">
          <div class="input-group">
            <input type="text" class="form-control form-control-lg" 
                   placeholder="Buscar servicio"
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
    </div>
    
    <div class="row">
      <div class="col-lg-8">
        <div class="service-box-section set-bg text-center" data-setbg="">
          <div class="blog-area pd-top-120 pd-bottom-120">
            <div class="container paused">
              <div class="">
                <div class="" v-if="searchGet">
                  <h3 v-if="serviciosBusqueda.length == 0">
                    No se encontraron resultados para "{{ search }}".
                  </h3>
                  <div class="row justify-content-center" v-else>
                    <div class="col-12">
                      <h3>{{ serviciosBusqueda.length }} resultados</h3>
                      <hr />
                    </div>
                    <div class="col-lg-5 col-md-6 zoom" 
                         v-for="(serv, index) of serviciosBusqueda"
                         :key="index">
                      <div class="solid-service-box">
                        <router-link
                          :to="'/detalleServicio/' + serv.serv_id"
                          @click="$store.commit('clickLink')"
                        >
                          <img :src="getImageUrl(serv.serv_imagen)"
                               alt="img"
                               width="300"
                          />
                        </router-link> 
                        <h5>{{ formatDate(serv.serv_registro) }}</h5>
                        <p v-if="serv.serv_nro_celular && serv.serv_nro_celular !== 2147483647">
                          <i class="fa fa-phone"></i> {{ serv.serv_nro_celular }}
                        </p>
                        <h3>
                          <router-link
                            :to="'/detalleServicio/' + serv.serv_id"
                            @click="$store.commit('clickLink')"
                          >
                            <h4>{{ serv.serv_nombre }}</h4>
                          </router-link>
                        </h3>
                        <router-link
                          :to="'/detalleServicio/' + serv.serv_id"
                          @click="$store.commit('clickLink')"
                          class="readmore-text"
                        >
                          Leer más
                        </router-link>
                      </div>
                    </div>          
                  </div>
                </div>
                <div v-else class="row justify-content-center">
                  <div v-if="servicios.length == 0">
                    <h1>NO HAY SERVICIOS</h1>
                  </div>
                  <div v-else class="col-lg-5 col-md-6 zoom" 
                       v-for="(serv, index) of servicios"
                       :key="index">
                    <div class="solid-service-box anim-down">
                      <router-link
                        :to="'/detalleServicio/' + serv.serv_id"
                        @click="$store.commit('clickLink')"
                      >
                        <img :src="getImageUrl(serv.serv_imagen)"
                             alt="img"
                             width="250"
                        />
                      </router-link> 
                      <h5>{{ formatDate(serv.serv_registro) }}</h5>
                      <p v-if="serv.serv_nro_celular && serv.serv_nro_celular !== 2147483647">
                        <i class="fa fa-phone"></i> {{ serv.serv_nro_celular }}
                      </p>
                      <h3>
                        <router-link
                          :to="'/detalleServicio/' + serv.serv_id"
                          @click="$store.commit('clickLink')"
                        >
                          <h4>{{ serv.serv_nombre }}</h4>
                        </router-link>
                      </h3>
                      <router-link
                        :to="'/detalleServicio/' + serv.serv_id"
                        @click="$store.commit('clickLink')"
                        class="readmore-text"
                      >
                        Leer más
                      </router-link>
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
import 'vue3-carousel/dist/carousel.css';
import { Carousel, Slide, Pagination, Navigation } from 'vue3-carousel';
import api from "@/plugins/axios";

export default {
  name: "ServiciosView",
  
  components: {
    SidebarCustom,
    Carousel, 
    Slide, 
    Pagination, 
    Navigation
  },
  
  data() {
    return {
      search: "",
      searchGet: false,
    };
  },
  
  computed: {

    ...mapState(["Institucion"]),
    ...mapGetters(['servicios']),

    institucionNombre() {
      return this.Institucion?.Descripcion?.institucion_nombre || 'la Carrera';
    },
    serviciosRecientes() {
      return this.servicios.slice(0, 5);
    },
    serviciosBusqueda() {
      if (!this.search.trim()) return this.servicios;
      const term = this.search.toLowerCase();
      return this.servicios.filter(serv => 
        serv.serv_nombre?.toLowerCase().includes(term) ||
        serv.serv_descripcion?.toLowerCase().includes(term)
      );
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

.solid-service-box img {
  border-radius: 8px;
  margin-bottom: 1rem;
  object-fit: cover;
}

.solid-service-box h4 {
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #333;
}

.solid-service-box h5,
.solid-service-box p {
  font-size: 0.9rem;
  color: #666;
  margin: 0.25rem 0;
}

.readmore-text {
  display: inline-block;
  margin-top: 1rem;
  color: var(--main-color, #007bff);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.readmore-text:hover {
  color: var(--main-color-2, #0056b3);
  text-decoration: underline;
}

.carousel__slide {
  padding: 10px;
}

.carousel__pagination {
  margin-top: 10px;
}

@media (max-width: 768px) {
  .solid-service-box {
    padding: 1rem;
  }
  
  .solid-service-box img {
    width: 100% !important;
    height: auto;
  }
  
  .carousel-text h1 {
    font-size: 2rem !important;
  }
}
</style>