<template>
  <WrapTheCard title="المنتج">
    <b-card no-body>
      <b-card-body>
        <b-row>
          <FormFInput
            label="اسم المنتج"
            store-key="name"
            :module-name="moduleName"
          />
          <FormFInput
            label="الوصف"
            store-key="description"
            :module-name="moduleName"
          />
          <FormFInput
            label="السعر"
            store-key="price"
            :module-name="moduleName"
          />
          <FormFInput
            label="الكمية في المخزن"
            store-key="stockQuantity"
            :module-name="moduleName"
          />
          <FormFInput
            label="Sku"
            store-key="sku"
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
