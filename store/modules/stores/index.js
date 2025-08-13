export const state = () => ({
  apiModule: '/Store/GetStores',
  apiModuleCreate: '/Store/CreateStore',
  apiModuleUpdate: 'Store/UpdateStore',
  apiModuleDelete: 'Store/DeleteStore',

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
    name: null,
    address: null,
    description: null,
    email: null,
    phoneNumber: null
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

  async searchCity({ state, dispatch, commit }, payload) {
    const { fields } = state

    if (fields.branchId) {
      const { content } = await this.$axios.$get(
        `City/GetCitiesByBranchId?BranchId=${fields.branchId}`
      )

      dispatch('getAllDataFromApi', content)
    }
  },

  async addToDB({ state, dispatch }) {
    try {
      const { apiModuleCreate, fields } = state

      const schema = {
        name: fields.name,
        description: fields.description,
        phoneNumber: fields.phoneNumber,
        email: fields.email,
        address: fields.address
      }

      if (!fields.name) {
        return await this.$toast.error('يجب إدخال الاسم')
      }

      if (!fields.phoneNumber) {
        return await this.$toast.error('يجب إدخال رقم الهاتف')
      }

      const content = await this.$axios.$post(apiModuleCreate, schema)
      if (content.content == null) {
        return this.$toast.error(content.messages[0])
      }

      await this.$toast.success('تمت عملية الإضافة بنجاح')
      await dispatch('resetData')
    } catch (error) {
    }
  },

  async updateInDB({ state, dispatch }) {
    try {
      const { apiModuleUpdate, fields } = state

      const schema = {
        name: fields.name,
        description: fields.description,
        phoneNumber: fields.phoneNumber,
        email: fields.email,
        address: fields.address
      }

      const content = await this.$axios.$post(apiModuleUpdate, schema)

      if (content.content == null) {
        return this.$toast.error(content.messages[0])
      }

      await this.$toast.success('تمت عملية التعديل بنجاح')
      await dispatch('resetData')
    } catch (error) {
    }
  },

  editRow({ commit }, { item }) {
    commit('setFieldValue', {
      key: 'name',
      value: item.name
    })

    commit('address', {
      key: 'address',
      value: item.address
    })

    commit('setFieldValue', {
      key: 'description',
      value: item.description
    })
    commit('setFieldValue', {
      key: 'phoneNumber',
      value: item.phoneNumber
    })
    commit('setFieldValue', {
      key: 'email',
      value: item.email
    })
  },

  async deleteFromDB({ state }, payload) {
    try {
      const { apiModuleDelete } = state

      const { content } = await this.$axios.$delete(
        `${apiModuleDelete}?id=${payload.item.cityId}`
      )
      console.log(content)
    } catch (error) {
    }
  },

  resetData({ commit }) {
    commit('setFieldValue', { key: 'name', value: null })
    commit('setFieldValue', { key: 'branchId', value: null })
    commit('setFieldValue', { key: 'price', value: null })
    // Object.keys(state.fields).forEach((field, i) => {
    //   commit('setFieldValue', { key: field, value: null })
    // })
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
