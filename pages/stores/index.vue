<template>
  <div>
    <ModulesStoresSettingsStoresHeroCard :module-name="moduleName" />
    <ModulesStoresSettingsStoresButtonsCard :module-name="moduleName" />
    <UtilsTheFrontTable
      :headers="headers"
      path="modules/storesSettings/store"
      :module-name="moduleName"
      :edit-icon="true"
      :view-icon="true"
    />
  </div>
</template>
<script>
export default {
  name: 'Stores',
  async asyncData({ $axios, store }) {
    const moduleName = 'modules/storesSettings/stores'
    const { content } = await $axios.$get('/Store/GetStores')
    await store.dispatch(`${moduleName}/getAllDataFromApi`, content)
    const data = await $axios.$get('/UserManagement/GetUsers')
    await store.dispatch(`${moduleName}/getAllListsFromApiUsers`, data.content)
    return {
      moduleName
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
          key: 'address',
          label: 'العنوان',
          sortable: true
        },
        {
          key: 'phoneNumber',
          label: 'رقم الهاتف',
          sortable: true
        },
        {
          key: 'merchantName',
          label: 'اسم التاجر',
          sortable: true
        }, {
          key: 'productCount',
          label: 'عدد المنتجات',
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
