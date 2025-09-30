<template>
  <el-form-item
      :label="label"
      :prop="id"
      :rules="rules"
      :error="error || undefined"
      :required="required"
      class="w-full"
  >
    <el-select
        v-if="as === 'select'"
        :model-value="modelValue"
        @update:modelValue="$emit('update:modelValue', $event)"
        :name="id"
        :id="id"
        :disabled="disabled"
        class="w-full"
        v-bind="$attrs"
    >
      <slot />
    </el-select>
    <el-input
        v-else
        :model-value="modelValue"
        @update:modelValue="$emit('update:modelValue', $event)"
        :name="id"
        :id="id"
        :type="as === 'textarea' ? 'textarea' : type"
        :disabled="disabled"
        v-bind="$attrs"
    >
      <template #suffix v-if="$slots.icon">
        <slot name="icon" />
      </template>
    </el-input>
  </el-form-item>
</template>

<script setup>
defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  as: { type: String, default: 'input' },
  modelValue: { type: [String, Number], default: '' },
  error: { type: String, default: '' },
  required: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  rules: { type: [Object, Array], default: () => [] }
})

defineEmits(['update:modelValue'])
</script>

