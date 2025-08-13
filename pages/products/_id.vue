<template>
  <div>
    <ModulesStoresSettingsProductsHeroCard :module-name="moduleName"  />
    <ModulesStoresSettingsStoresButtonsCard :module-name="moduleName" :store-id="storeId" />
    <UtilsTheFrontTable
      :headers="headers"
      path="modules/storesSettings/products"
      :module-name="moduleName"
      :custom-data="rows"
      :edit-icon="true"
    />
  </div>
</template>
<script>

export default {
  name: 'Products',
  async asyncData({ $axios, store, params }) {
    const moduleName = 'modules/storesSettings/products'
    const storeId = params.id
    try {
      const { content } = await $axios.$get('/Product/GetByStore', {
        params: {
          id: storeId
        }
      })

      await store.dispatch(`${moduleName}/getAllDataFromApi`, content)

      return { moduleName, storeId }
    } catch (err) {
    }
    return {
      moduleName,
      storeId
    }
  },
  data() {
    return {
      headers: [
        {
          key: 'num',
          label: '',
          sortable: true
        },
        {
          key: 'name',
          label: 'الاسم',
          sortable: true
        },
        {
          key: 'description',
          label: 'الوصف',
          sortable: true
        },
        {
          key: 'price',
          label: 'السعر',
          sortable: true
        },
        {
          key: 'stockQuantity',
          label: 'الكمية في المخزن',
          sortable: true
        },
        {
          key: 'storeName',
          label: 'اسم المتجر',
          sortable: true
        },
        {
          key: 'actions',
          label: 'إجراءات',
          sortable: true
        }
      ]
    }
  },
  head() {
    return {
      title: 'المتاجر'
    }
  }
}
</script>

<style lang="scss" scoped>
</style>
