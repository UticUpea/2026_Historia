<template>
  <div>
    <div class="fondo">
      <div class="background-fondo-1" style="left: 50%;">   
        <img :src="logoUrl" alt="Logo Institución" />   
      </div>
    </div>
    <HeaderCustom />
    <router-view />
    <FooterCustom /> 
  </div>
</template>

<script>
import HeaderCustom from "@/components/HeaderCustom.vue";
import FooterCustom from "@/components/FooterCustom.vue";
import { mapState, mapGetters } from "vuex";
import api from "@/plugins/axios";

export default {
  name: "AppWrapper",
  
  components: {
    HeaderCustom,
    FooterCustom,
  },

  computed: {
    ...mapState([
      "Institucion",
      "InstitucionContenido",
      "InstitucionRecursos",
      "statusImg",
    ]),
    
    ...mapGetters([
      'institucionLogo',
      'institucionColors',
      'portadas',
      'linksExternos'
    ]),

    logoUrl() {
      return this.institucionLogo;
    },

    institucionColors() {
      return this.Institucion?.Descripcion?.colorinstitucion?.[0] || {};
    }
  },

  methods: {
    applyThemeColors() {
      const colors = this.institucionColors;
      if (colors.color_primario) {
        document.documentElement.style.setProperty('--main-color', colors.color_primario);
      }
      if (colors.color_secundario) {
        document.documentElement.style.setProperty('--main-color-2', colors.color_secundario);
      }
      if (colors.color_terciario) {
        document.documentElement.style.setProperty('--main-color-3', colors.color_terciario);
      }
    },
    updateDocumentMeta() {
      const nombre = this.Institucion?.Descripcion?.institucion_nombre || 'UPEA';
      const logo = this.institucionLogo;
      
      const titleEl = document.querySelector("#title-page");
      if (titleEl) titleEl.innerHTML = nombre;
      document.title = nombre;
      
      const icoEl = document.querySelector("#ico");
      if (icoEl && logo) {
        icoEl.setAttribute("href", logo);
      }
    },

    setupCarouselBackgrounds() {
      const portadas = this.portadas;
      if (!portadas || portadas.length === 0) return;

      const applyBg = (selector, filename) => {
        const el = document.querySelector(selector);
        if (el && filename) {
          const imgUrl = api.getImageUrl(filename);
          el.setAttribute("style", `background-image: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url("${imgUrl}"); background-size: cover;`);
        }
      };

      if (portadas[0]?.portada_imagen) {
        applyBg(".banner-image-1", portadas[0].portada_imagen);
        applyBg(".banner-img", portadas[0].portada_imagen);
      }
      if (portadas[1]?.portada_imagen) {
        applyBg(".banner-image-2", portadas[1].portada_imagen);
      }
      if (portadas[2]?.portada_imagen) {
        applyBg(".banner-image-3", portadas[2].portada_imagen);
      }

      if (portadas.length > 1) {
        let index = 0;
        setInterval(() => {
          index = (index + 1) % portadas.length;
          if (portadas[index]?.portada_imagen) {
            applyBg(".banner-img", portadas[index].portada_imagen);
          }
        }, 5000);
      }
    },

    async loadInstitucionData() {
      try {
        this.$store.commit('loadOn');
        
        const result = await this.$store.dispatch('fetchInstitucionData');
        
        if (result.success) {
          this.applyThemeColors();
          this.updateDocumentMeta();
          this.setupCarouselBackgrounds();
        } else {
          console.error('❌ Error cargando datos de institución');
          if (result.error?.code === 'ERR_NETWORK') {
            this.$router.push('/error_network');
          }
        }
      } catch (error) {
        console.error('Error en loadInstitucionData:', error);
        if (error.code === 'ERR_NETWORK') {
          this.$router.push('/error_network');
        }
      } finally {
        this.$store.commit('loading');
      }
    }
  },

  async created() {
    await this.loadInstitucionData();
  }
};
</script>