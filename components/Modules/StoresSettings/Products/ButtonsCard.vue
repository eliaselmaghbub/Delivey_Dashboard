<template>
  <b-card>
    <b-row class="justify-content-center align-items-center row-buttons">
    </b-row>
  </b-card>
</template>

<script>
export default {
  props: {
    moduleName: {
      type: String,
      default: null
    },
    storeId: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      loading: false
    }
  },
  computed: {
    display() {
      return this.$store.getters[`${this.moduleName}/display`]
    },
    fields() {
      return this.$store.getters[`${this.moduleName}/fields`]
    }
  },
  methods: {
    async save() {
      this.loading = true
      if (this.fields.id) {
        await this.$store.dispatch(`${this.moduleName}/updateInDB`)
      } else {
        await this.$store.dispatch(`${this.moduleName}/addToDB`, this.storeId)
      }
      await this.$nuxt.refresh()
      this.loading = await false
    },
    async reset() {
      this.loadingNew = true
      await this.$store.dispatch(`${this.moduleName}/resetData`)
      this.loadingNew = false
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
