<template>
  <Loader v-if="isLoading" />
  <div class="px-4 sm:px-6 lg:px-8 min-h-screen py-8">
    <!-- Page Header -->
    <header class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-base font-semibold leading-6 text-white">Categories</h1>
        <p class="mt-2 text-sm text-gray-400">
          A list of all the product categories in your account including their
          information.
        </p>
      </div>
      <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
        <base-button @click="openDialog()" type="primary">
          Add New Category
        </base-button>
      </div>
      <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none"></div>
    </header>

    <!-- Categories Table -->
    <main class="mt-8 flow-root">
      <div class="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div class="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
          <table class="min-w-full divide-y divide-gray-700">
            <thead>
              <tr>
                <th
                  scope="col"
                  class="py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-white sm:pl-0"
                >
                  #
                </th>
                <th
                  scope="col"
                  class="py-3.5 pr-3 pl-4 text-left text-sm font-semibold text-white sm:pl-0"
                >
                  Name
                </th>
                <th
                  scope="col"
                  class="px-3 py-3.5 text-left text-sm font-semibold text-white"
                >
                  Description
                </th>
                <th
                  scope="col"
                  class="px-3 py-3.5 text-left text-sm font-semibold text-white"
                >
                  Status
                </th>
                <th
                  scope="col"
                  class="relative py-3.5 pr-4 pl-3 sm:pr-0 text-center"
                >
                  Operations
                </th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-800">
              <tr v-for="(category, index) in categories" :key="category.id">
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ index + 1 }}
                </td>
                <td
                  class="py-4 pr-3 pl-4 text-sm font-medium text-white whitespace-nowrap sm:pl-0"
                >
                  {{ category.name }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ category.description ? category.description : 'No description' }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  <el-tag
                    :type="category.status === 'active' ? 'success' : 'danger'"
                    effect="light"
                  >
                    {{ category.status }}
                  </el-tag>
                </td>
                <td
                  class="relative py-4 pr-4 pl-3 text-center text-sm font-medium whitespace-nowrap sm:pr-0"
                >
                  <div class="flex gap-[5px] items-center justify-center">
                    <base-button
                      @click="openDialog(category)"
                      link
                      type="primary"
                    >
                      Edit
                    </base-button>
                    <base-button
                      link
                      type="danger"
                      @click="handleDeleteCategory(category.id)"
                    >
                      Delete
                    </base-button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
    <!-- dialog form -->
    <el-dialog
      v-model="isOpenDialog"
      width="600px"
      @closed="resetForm"
      :title="isEditing ? 'Edit Category' : 'Add New Category'"
    >
      <el-form
        ref="categoryFormRef"
        :model="categoryForm"
        label-width="120px"
        class="flex flex-col gap-y-4"
      >
        <BaseInput
          id="name"
          label="Name"
          v-model="categoryForm.name"
          required
          placeholder="Enter category name"
          :rules="formRules.name"
        />
        <BaseInput
          id="description"
          label="Description"
          v-model="categoryForm.description"
          placeholder="Enter category description (optional)"
        />
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <BaseButton @click="closeDialog" type="default">Close</BaseButton>
          <BaseButton type="primary" @click="validateForm" :loading="isLoading">
            {{ buttonText }}
          </BaseButton>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import BaseButton from "../components/BaseButton.vue";
import BaseInput from "../components/BaseInput.vue";
import {
  getAllcategories,
  createCategory,
  updateCategory,
  deleteCategory,
} from "../api/category.js";
import { ElMessageBox, ElMessage } from "element-plus";
import Loader from "../components/Loader.vue";

const categories = ref([]);
const isLoading = ref(false);
const isEditing = ref(false);
const isOpenDialog = ref(false);
const categoryForm = ref({
  name: "",
  description: "",
});
const categoryFormRef = ref(null);
const formRules = {
  name: [
    { required: true, message: "Name is required", trigger: "blur" },
    {
      min: 2,
      max: 50,
      message: "Name must be 2-50 characters",
      trigger: "blur",
    },
  ],
};

const openDialog = (category) => {
  isOpenDialog.value = true;
  if (category) {
    isEditing.value = true;
    categoryForm.value = { ...category };
  } else {
    isEditing.value = false;
    resetForm();
  }
};
const closeDialog = () => {
  isOpenDialog.value = false;
  isEditing.value = false;
  resetForm();
};
const resetForm = () => {
  isEditing.value = false;
  categoryForm.value = {
    name: "",
    description: "",
  };
  categoryFormRef.value?.resetFields();
};
const validateForm = () => {
  categoryFormRef.value.validate(async (valid) => {
    if (valid) {
      await handleSubmit();
    }
  });
};
const buttonText = computed(() =>
  isEditing.value ? "Update Category" : "Add Category"
);
const fetchCategories = async () => {
  try {
    const getCategories = await getAllcategories();
    categories.value = getCategories.categories;
  } catch (error) {
    console.error("Error getting categories:", error);
  }
};
const handleSubmit = async () => {
  try {
    isLoading.value = true;
    if (isEditing.value) {
      await updateCategory(categoryForm.value.id, categoryForm.value);
      closeDialog();
      await new Promise((resolve) => setTimeout(resolve, 2000));
      ElMessage.success("Category updated successfully");
    } else {
      await createCategory(categoryForm.value);
      closeDialog();
      await new Promise((resolve) => setTimeout(resolve, 2000));
      ElMessage.success("Category created successfully");
    }
    await fetchCategories();
  } catch (error) {
    console.error("Error saving category:", error);
    ElMessage.error("Error saving category.");
  } finally {
    isLoading.value = false;
  }
};
const handleDeleteCategory = async (categoryId) => {
  try {
    await ElMessageBox.confirm(
      "Are you sure you want to delete this category?",
      "Delete Confirmation",
      {
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel",
        type: "warning",
      }
    );
    isLoading.value = true;
    await deleteCategory(categoryId);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    ElMessage.success("Category deleted successfully");
    await fetchCategories();
  } catch (error) {
    if (error) {
      console.error("Delete error:", error);
    }
  } finally {
    isLoading.value = false;
  }
};
onMounted(async () => {
  fetchCategories();
});
</script>
