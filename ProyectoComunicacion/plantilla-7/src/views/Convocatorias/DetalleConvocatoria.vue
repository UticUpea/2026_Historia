<template>
  <div>
    <div class="carousel" style="height: calc(50vh - 35px);">
      <div class="carousel-item" style="height: calc(50vh - 35px);">
        <div class="carousel-img container-background-3" style="position: absolute; background-size: cover;"></div>
        <div class="carousel-img banner-img" style="position: absolute;"></div>
        
        <div class="carousel-text zoomIn animated">
          <h1 class="display-4 text-white mb-3 mt-0 mt-lg-5">CONVOCATORIA</h1>
          <div class="d-inline-flex text-white">
            <p class="m-0"><a class="text-white" href="/">{{ institucionNombre }}</a></p>
            <p class="m-0 px-2">/</p>
            <p class="m-0">DETALLE</p>
          </div>
        </div>
      </div>
    </div>

    <div class="container text-center py-5">
      <div class="row">
        <div class="col-lg-8 zoomIn animated">
          
          <!-- Loading state -->
          <div v-if="!convocatoria && !errorGet" class="text-center py-5">
            <h4>Cargando información de la convocatoria...</h4>
          </div>
          
          <!-- Error state -->
          <div v-else-if="errorGet" class="text-center py-5">
            <h4 class="text-danger">❌ Convocatoria no encontrada</h4>
            <button class="btn btn-color mt-3" @click="clickBack">Volver atrás</button>
          </div>
          
          <!-- Convocatoria content -->
          <div v-else-if="convocatoria" class="position-relative">
            
            <!-- Imagen con zoom -->
            <a :href="getImageUrl(convocatoria.con_foto_portada)" target="_blank">
              <img 
                :src="getImageUrl(convocatoria.con_foto_portada)"
                alt="img"
                style="cursor: zoom-in; width: 100%; border-radius: 8px;"
              />
            </a>
            <h4 class="mt-3">{{ convocatoria.con_titulo }}</h4>
            <hr>
            <p>
              <b>Fechas:</b>
              {{ formatDate(convocatoria.con_fecha_inicio) }} -
              {{ formatDate(convocatoria.con_fecha_fin) }}
            </p>
            <hr>
            <b>Descripción</b>
            <p v-html="convocatoria.con_descripcion"></p>
            <p v-if="convocatoria.tipo_conv_comun?.tipo_conv_comun_titulo" class="mt-3">
              <i class="fa fa-tag"></i> 
              <b>Tipo:</b> {{ convocatoria.tipo_conv_comun.tipo_conv_comun_titulo }}
            </p>
            <p v-if="convocatoria.con_estado !== undefined">
              <i class="fa fa-check-circle"></i> 
              <b>Estado:</b> {{ convocatoria.con_estado === "1" ? "Activo" : "Inactivo" }}
            </p>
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
  </div>
</template>

<script>
import { mapState, mapGetters } from "vuex";
import SidebarCustom from "@/components/SidebarCustom.vue";
import api from "@/plugins/axios";

export default {
  name: "DetalleConvocatoria",
  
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
    ...mapGetters(['convocatorias']),

    institucionNombre() {
      return this.Institucion?.Descripcion?.institucion_nombre || 'la Carrera';
    },
    convocatoria() {
      const id = parseInt(this.$route.params.idConv);
      return this.convocatorias.find(c => c.idconvocatorias === id) || null;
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
    convocatoria: {
      handler(newVal) {
        if (!newVal && this.convocatorias.length > 0) {
          this.errorGet = true;
          console.warn('Convocatoria no encontrada con ID:', this.$route.params.idConv);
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