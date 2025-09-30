<template>
  <Loader v-if="isLoading" />
  <div class="px-4 sm:px-6 lg:px-8 min-h-screen py-8">
    <!-- Page Header -->
    <div class="sm:flex sm:items-center">
      <div class="sm:flex-auto">
        <h1 class="text-base font-semibold leading-6 text-white">Users</h1>
        <p class="mt-2 text-sm text-gray-400">
          A list of all the users in your account including their information.
        </p>
      </div>
      <div class="mt-4 sm:mt-0 sm:ml-16 sm:flex-none"></div>
    </div>

    <!-- Users Table -->
    <div class="mt-8 flow-root">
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
                  Role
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
              <tr v-for="(user, index) in users" :key="user.id">
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ index + 1 }}
                </td>
                <td
                  class="py-4 pr-3 pl-4 text-sm font-medium text-white whitespace-nowrap sm:pl-0"
                >
                  {{ user.name }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ user.email }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ user.phone }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  {{ user.role }}
                </td>
                <td class="px-3 py-4 text-sm text-gray-400 whitespace-nowrap">
                  <el-tag
                    :type="user.status === 'active' ? 'success' : 'danger'"
                    effect="light"
                  >
                    {{ user.status }}
                  </el-tag>
                </td>
                <td
                  class="relative py-4 pr-4 pl-3 text-center text-sm font-medium whitespace-nowrap sm:pr-0"
                >
                  <div class="flex gap-[5px] items-center justify-center">
                    <base-button
                      v-if="user.status !== 'active'"
                      link
                      type="primary"
                      @click="handleUpdateStatus(user.id, 'active')"
                    >
                      Able User
                    </base-button>
                    <base-button
                      v-if="user.status === 'active'"
                      link
                      type="danger"
                      @click="handleUpdateStatus(user.id, 'inactive')"
                      :disabled="user.id === currentUser?.id"
                    >
                      Disable User
                    </base-button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted ,computed} from "vue";
import BaseButton from "../components/BaseButton.vue";
import { getAllUsers, updateUserStatus, getCurrentUser } from "../api/user.js";
import { ElMessage } from "element-plus";
import Loader from "../components/Loader.vue";
const users = ref([]);
const currentUser = ref(null);
const isLoading = ref(false);
const fetchUsers = async () => {
  try {
    const getUsers = await getAllUsers();
    users.value = getUsers;
    users.value = users.value.filter(user => user.role !== 'superadmin');
    console.log("This is user data:", users.value);
  } catch (error) {
    console.error("Error getting users:", error);
  }
};
const handleUpdateStatus = async (id, status) => {
  console.log("User ID:", id);
  try {
    isLoading.value = true;
    await updateUserStatus(id, status);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    await fetchUsers();
    ElMessage.success({
      message: "User status updated successfully!",
      duration: 2000,
    });
  } catch (error) {
    console.error("Error updating user status:", error);
  } finally {
    isLoading.value = false;
  }
};
onMounted(async () => {
  isLoading.value = true;
  try {
    const [currentUserData] = await Promise.all([
      getCurrentUser(),
      fetchUsers(),
    ]);
    currentUser.value = currentUserData;
  } catch (error) {
    console.error("Error on mount:", error);
  } finally {
    isLoading.value = false;
  }
});
</script>
