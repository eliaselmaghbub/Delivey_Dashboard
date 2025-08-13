<template>
  <WrapTheCard title="المتجر">
    <b-card no-body>
      <b-card-body>
        <b-row>
          <FormFVSelect
            label="التاجر"
            store-key="userId"
            list-key="usersList"
            :module-name="moduleName"
            label-select="name"
            value-select="userId"
            lg="4"
          />

          <FormFInput
            label="اسم المتجر"
            store-key="name"
            :module-name="moduleName"
          />
          <FormFInput
            label="الوصف"
            store-key="description"
            :module-name="moduleName"
          />
          <FormFInput
            label="العنوان"
            store-key="address"
            :module-name="moduleName"
          />
          <FormFInput
            label="رقم الهاتف"
            store-key="phoneNumber"
            :module-name="moduleName"
          />
          <FormFInput
            label="البريد الإلكتروني"
            store-key="email"
            :module-name="moduleName"
          />
          <FormFFile
            label="صورة"
            store-key="image"
            :module-name="moduleName"
          />
        </b-row>
      </b-card-body>
    </b-card>
  </WrapTheCard>
</template>

<script>
export default {
  props: {
    moduleName: {
      type: String,
      default: null
    }
  }
}
</script>

<style lang="scss" scoped></style>
