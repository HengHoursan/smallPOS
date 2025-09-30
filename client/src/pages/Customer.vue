<template>
  <Loader v-if="isLoading" />
  <div class="px-4 sm:px-6 lg:px-8 min-h-screen py-8">
    <!-- Page Header -->
    <header class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-base font-semibold leading-6 text-white">Customers</h1>
        <p class="mt-2 text-sm text-gray-400">
          A list of all the customers in your account including their
          information.
        </p>
      </div>
      <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
        <base-button @click="openDialog()" type="primary">
          Add New Customer
        </base-button>
      </div>
      <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none"></div>
    </header>

    <!-- Customers Table -->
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
                  Email
                </th>
                <th
                  scope="col"
                  class="px-3 py-3.5 text-left text-sm font-semibold text-white"
                >
                  Phone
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
              <tr v-for="(customer, index) in customers" :key="customer.id">
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ index + 1 }}
                </td>
                <td
                  class="py-4 pr-3 pl-4 text-sm font-medium text-white whitespace-nowrap sm:pl-0"
                >
                  {{ customer.name }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ customer.email }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ customer.phone }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  <el-tag
                    :type="customer.status === 'active' ? 'success' : 'danger'"
                    effect="light"
                  >
                    {{ customer.status }}
                  </el-tag>
                </td>
                <td
                  class="relative py-4 pr-4 pl-3 text-center text-sm font-medium whitespace-nowrap sm:pr-0"
                >
                  <div class="flex gap-[5px] items-center justify-center">
                    <base-button
                      @click="openDialog(customer)"
                      link
                      type="primary"
                    >
                      Edit
                    </base-button>
                    <base-button
                      link
                      type="danger"
                      @click="handleDeleteCustomer(customer.id)"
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
      :title="isEditing ? 'Edit Customer' : 'Add New Customer'"
      v-model="isOpenDialog"
      width="600px"
      @closed="resetForm"
    >
      <el-form
        ref="customerFormRef"
        :model="customerForm"
        label-width="120px"
        class="flex flex-col gap-y-4"
      >
        <BaseInput
          id="name"
          label="Name"
          v-model="customerForm.name"
          required
          placeholder="Enter customer name"
          :rules="formRules.name"
        />
        <BaseInput
          id="email"
          label="Email"
          type="email"
          v-model="customerForm.email"
          required
          placeholder="Enter customer email"
          :rules="formRules.email"
        />
        <BaseInput
          id="phone"
          label="Phone"
          v-model="customerForm.phone"
          required
          placeholder="Enter customer phone"
          maxlength="10"
          :rules="formRules.phone"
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
  getAllCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../api/customer.js";
import { ElMessageBox, ElMessage } from "element-plus";
import Loader from "../components/Loader.vue";

const customers = ref([]);
const isLoading = ref(false);
const isEditing = ref(false);
const isOpenDialog = ref(false);
const customerForm = ref({
  name: "",
  email: "",
  phone: "",
});
const customerFormRef = ref(null);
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
  email: [
    { required: true, message: "Email is required", trigger: "blur" },
    { type: "email", message: "Email is invalid", trigger: ["blur", "change"] },
  ],
  phone: [
    { required: true, message: "Phone is required", trigger: "blur" },
    {
      pattern: /^\d{9,10}$/,
      message: "Phone must be 9-10 digits",
      trigger: "blur",
    },
  ],
};

const openDialog = (customer) => {
  isOpenDialog.value = true;
  if (customer) {
    isEditing.value = true;
    customerForm.value = { ...customer };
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
  customerForm.value = {
    name: "",
    email: "",
    phone: "",
  };
  customerFormRef.value?.resetFields();
};
const validateForm = () => {
  customerFormRef.value.validate(async (valid) => {
    if (valid) {
      await handleSubmit();
    }
  });
};
const buttonText = computed(() =>
  isEditing.value ? "Update Customer" : "Add Customer"
);
const fetchCustomers = async () => {
  try {
    const getCustomers = await getAllCustomers();
    customers.value = getCustomers.customers;
  } catch (error) {
    console.error("Error getting customers:", error);
  }
};
const handleSubmit = async () => {
  try {
    isLoading.value = true;
    if (isEditing.value) {
      await updateCustomer(customerForm.value.id, customerForm.value);
      closeDialog();
      await new Promise((resolve) => setTimeout(resolve, 2000));
      ElMessage.success("Customer updated successfully");
    } else {
      await createCustomer(customerForm.value);
      closeDialog();
      await new Promise((resolve) => setTimeout(resolve, 2000));
      ElMessage.success("Customer created successfully");
    }
    await fetchCustomers();
  } catch (error) {
    console.error("Error saving customer:", error);
    ElMessage.error("Error saving customer.");
  } finally {
    isLoading.value = false;
  }
};
const handleDeleteCustomer = async (customerId) => {
  try {
    await ElMessageBox.confirm(
      "Are you sure you want to delete this customer?",
      "Delete Confirmation",
      {
        confirmButtonText: "Delete",
        cancelButtonText: "Cancel",
        type: "warning",
      }
    );
    isLoading.value = true;
    await deleteCustomer(customerId);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    ElMessage.success("Customer deleted successfully");
    await fetchCustomers();
  } catch (error) {
    if (error) {
      console.error("Delete error:", error);
    }
  } finally {
    isLoading.value = false;
  }
};
onMounted(async () => {
  await fetchCustomers();
});
</script>
