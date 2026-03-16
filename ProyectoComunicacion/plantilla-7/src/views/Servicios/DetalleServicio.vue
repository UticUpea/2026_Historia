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
          <p class="m-0">DETALLE DEL SERVICIO</p>
        </div>
      </div>
    </div>
  </div>
  <div class="container text-center py-5">
    <div class="row">
      <div class="col-lg-8 zoomIn animated">
        <div v-if="!servicio && !errorGet" class="text-center py-5">
          <h4>Cargando información del servicio...</h4>
        </div>
        <div v-else-if="errorGet" class="text-center py-5">
          <h4 class="text-danger">❌ Servicio no encontrado</h4>
          <button class="btn btn-color mt-3" @click="clickBack">Volver atrás</button>
        </div>
        <div v-else-if="servicio" class="position-relative">
          <img style="width:100%; border-radius: 8px; margin-bottom: 1.5rem;"
               :src="getImageUrl(servicio.serv_imagen)"
               alt="img"/>     
          <h3 class="m-0">SERVICIO</h3>
          <div class="pt-4 pb-2 text-left"> 
            <h4 class="font-weight-bold">{{ servicio.serv_nombre }}</h4>
            <p v-if="servicio.serv_registro">
              <i class="fa fa-calendar"></i> 
              <b>Registro:</b> {{ formatDate(servicio.serv_registro) }}
            </p>
            <p v-if="servicio.serv_nro_celular && servicio.serv_nro_celular !== 2147483647">
              <i class="fa fa-phone"></i> 
              <b>Contacto:</b> +591 {{ servicio.serv_nro_celular }}
            </p>
            <p v-if="servicio.serv_active">
              <i class="fa fa-check-circle"></i> 
              <b>Estado:</b> {{ servicio.serv_active === "1" ? "Activo" : "Inactivo" }}
            </p>
          </div>
          <div class="mb-5 text-left">
            <b>Descripción</b>
            <p v-html="servicio.serv_descripcion"></p>
          </div>
          <div v-if="servicio.imagen && servicio.imagen.length > 0" class="mb-5 text-left">
            <b>Galería</b>
            <div class="row mt-3">
              <div class="col-4 mb-2" v-for="(img, index) of servicio.imagen" :key="index">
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
          <div v-if="servicio.serv_nro_celular && servicio.serv_nro_celular !== 2147483647" class="mb-4">
            <a 
              :href="'https://wa.me/591' + servicio.serv_nro_celular" 
              target="_blank"
              class="btn btn-success"
            >
              <i class="fab fa-whatsapp"></i> Contactar por WhatsApp
            </a>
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
  name: "DetalleServicio",
  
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
    ...mapGetters(['servicios']),

    institucionNombre() {
      return this.Institucion?.Descripcion?.institucion_nombre || 'la Carrera';
    },
    servicio() {
      const id = parseInt(this.$route.params.idServ);
      return this.servicios.find(s => s.serv_id === id) || null;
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
    servicio: {
      handler(newVal) {
        if (!newVal && this.servicios.length > 0) {
          this.errorGet = true;
          console.warn('Servicio no encontrado con ID:', this.$route.params.idServ);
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

.btn-success {
  background-color: #28a745;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: background-color 0.3s ease;
}

.btn-success:hover {
  background-color: #218838;
  color: white;
}

/* Responsive */
@media (max-width: 768px) {
  .carousel-text h1 {
    font-size: 2rem !important;
  }
}
</style>