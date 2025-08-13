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
  lists: {
    usersList: []
  },
  fields: {
    id: null,
    userId: null,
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
  async getAllDataFromApi({ commit }, payload) {
    payload.forEach((item, i) => (item.num = i + 1))
    await commit('setTableValue', { key: 'allData', value: payload })
    commit('setTableValue', { key: 'totalItems', value: payload.length })
  },

  async addToDB({ state, dispatch }) {
    try {
      const { fields } = state
      const formData = new FormData()

      formData.append('Name', fields.name)
      formData.append('Description', fields.description)
      formData.append('PhoneNumber', fields.phoneNumber)
      formData.append('Address', fields.address)
      formData.append('Email', fields.email)
      formData.append('MerchantId', fields.userId)
      if (fields.image) {
        formData.append('ImageFile', fields.image)
      }
      const { content } = await this.$axios.$post(state.apiModuleCreate, formData)
      if (content.content == null) {
        return this.$toast.error(content.messages[0])
      }

      await this.$toast.success('تمت عملية الإضافة بنجاح')
      await dispatch('resetData')
    } catch (error) {
      this.$toast.error('Something went wrong try again later')
    }
  },

  async updateInDB({ state, dispatch }) {
    try {
      const { fields } = state
      const formData = new FormData()

      formData.append('Id', fields.id)
      formData.append('Name', fields.name)
      formData.append('Description', fields.description)
      formData.append('PhoneNumber', fields.phoneNumber)
      formData.append('Address', fields.address)
      formData.append('Email', fields.email)
      formData.append('MerchantId', fields.userId)
      if (fields.image) {
        formData.append('ImageFile', fields.image)
      }

      const { content } = await this.$axios.$post(state.apiModuleUpdate, formData)

      if (content.content == null) {
        return this.$toast.error(content.messages[0])
      }

      await this.$toast.success('تمت عملية التعديل بنجاح')
      await dispatch('resetData')
    } catch (error) {
      this.$toast.error('Something went wrong try again later')
    }
  },

  editRow({ commit }, { item }) {
    commit('setFieldValue', {
      key: 'name',
      value: item.name
    })

    commit('setFieldValue', {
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

    commit('setFieldValue', {
      key: 'id',
      value: item.id
    })
    commit('setFieldValue', {
      key: 'userId',
      value: item.merchantId
    })
  },

  async deleteFromDB({ state }, payload) {
    try {
      return await this.$axios.$post(`${state.apiModuleDelete}`, {
        id: payload
      })
    } catch (error) {
    }
  },

  getAllListsFromApi({ commit }, payload) {
  },
  getAllListsFromApiUsers({ commit }, payload) {
    commit('setListsValue', {
      key: 'usersList',
      value: payload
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
