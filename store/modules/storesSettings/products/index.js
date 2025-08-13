export const state = () => ({
  apiModule: '/stores',
  apiModuleCreate: '/Product/Create ',
  apiModuleUpdate: '/Product/Update',
  apiModuleDelete: '/Product/Delete',
  table: {
    totalItems: 0,
    allData: [],
    filters: null,
    search: null,
    page: 1,
    perPage: 25
  },
  lists: {},

  fields: {
    id: null,
    storeId: null,
    name: null,
    description: null,
    price: null,
    stockQuantity: null,
    sku: null,
    category: null,
    image: null
  },
  display: {}
})

export const getters = {
  table: state => state.table,
  lists: state => state.lists,
  fields: state => state.fields,
  display: state => state.display
}

export const actions = {
  async getAllDataFromApi({ commit }, payload) {
    payload.forEach((item, i) => (item.num = i + 1))
    await commit('setTableValue', { key: 'allData', value: payload })
    commit('setTableValue', { key: 'totalItems', value: payload.length })
  },

  getAllListsFromApi({ commit }, payload) {},

  async addToDB({ state, dispatch }, payload) {
    try {
      const { apiModuleCreate, fields } = state
      const formData = new FormData()

      formData.append('Name', fields.name)
      formData.append('Description', fields.description)
      formData.append('Price', fields.price)
      formData.append('StockQuantity', fields.stockQuantity)
      formData.append('SKU', fields.sku)
      formData.append('StoreId', payload)
      formData.append('Category', 1)

      if (fields.image) {
        formData.append('ImageFiles', [fields.image])
      }

      const content = await this.$axios.$post(apiModuleCreate, formData)

      if (content.content == null) {
        return this.$toast.error(content.messages[0])
      }

      await this.$toast.success('تمت عملية الإضافة بنجاح')
      await dispatch('resetData')
    } catch (error) {
      console.error(error)
    }
  },
  async updateInDB({ state, dispatch }, payload) {
    try {
      const { apiModuleUpdate, fields } = state
      const formData = new FormData()

      formData.append('Id', fields.id)
      formData.append('Name', fields.name)
      formData.append('Description', fields.description)
      formData.append('Price', fields.price)
      formData.append('StockQuantity', fields.stockQuantity)
      formData.append('SKU', fields.sku)
      formData.append('StoreId', payload)
      formData.append('Category', 1)

      if (fields.image) {
        formData.append('ImageFiles', [fields.image])
      }

      const content = await this.$axios.$post(apiModuleUpdate, formData)

      if (content.content == null) {
        return this.$toast.error(content.messages[0])
      }

      await this.$toast.success('تمت عملية الإضافة بنجاح')
      await dispatch('resetData')
    } catch (error) {
      console.error(error)
    }
  },
  editRow({ commit }, { item }) {
    commit('setFieldValue', {
      key: 'name',
      value: item.name
    })

    commit('setFieldValue', {
      key: 'price',
      value: item.price
    })
    commit('setFieldValue', {
      key: 'id',
      value: item.id
    })
    commit('setFieldValue', {
      key: 'description',
      value: item.description
    })
    commit('setFieldValue', {
      key: 'stockQuantity',
      value: item.stockQuantity
    })
    commit('setFieldValue', {
      key: 'sku',
      value: item.sku
    })
  },
  async getDataByQuery({ state, dispatch }, payload) {
    const { apiModule, fields } = state

    const schema = {
      name: fields.name,
      address: fields.address,
      mobile: fields.mobile,
      phone: fields.phone
    }

    const params = {
      ...schema
    }
    const { data } = await this.$axios.$get(`${apiModule}/filter`, {
      params
    })

    dispatch('getAllDataFromApi', data)
  },

  deleteFromDB({ state }, payload) {
    try {
      return this.$axios.$post(`${state.apiModuleDelete}`, {
        id: payload
      })
    } catch (error) {}
  },

  resetData({ commit, state }) {
    Object.keys(state.fields).forEach((field, i) => {
      commit('setFieldValue', { key: field, value: null })
    })

    commit('setDisplayValue', { key: 'id', value: null })
  }
}

export const mutations = {
  setTableValue(state, { key, value, push = false }) {
    if (push) {
      state.table[key] = [...state.table[key], ...value]
      return
    }

    state.table[key] = value
  },
  setListsValue(state, { key, value }) {
    state.lists[key] = value
  },
  setFieldValue(state, { key, value }) {
    state.fields[key] = value
  },
  setDisplayValue(state, { key, value }) {
    state.display[key] = value
  }
}
