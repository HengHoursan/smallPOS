<script setup>
import { ElMessage } from "element-plus";
import { useRouter } from "vue-router";
import { ref } from "vue";
import { registerUser } from "../../api/user";
import Loader from "../../components/Loader.vue";
const navigate = useRouter();
const isShowpassword = ref(false);
const isLoading = ref(false);
const registerForm = ref({
  name: "",
  phone: "",
  email: "",
  password: "",
});

const handleRegister = async (e) => {
  e.preventDefault();
  isLoading.value = true;
  try {
    await registerUser(registerForm.value);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    navigate.push("/");
    ElMessage.success({
      message: "Registration successful!",
      duration: 2000,
    });
  } catch (error) {
    console.error("Registration error:", error);
  } finally {
    isLoading.value = false;
  }
};
const navigateToLogin = async () => {
  isLoading.value = true;
  await new Promise((resolve) => setTimeout(resolve, 1500));
  isLoading.value = false;
  navigate.push("/");
};
</script>

<template>
  <Loader v-if="isLoading" />
  <div
    class="flex min-h-full flex-1 flex-col justify-center px-5 py-12 lg:px-8"
  >
    <div class="sm:mx-auto sm:w-full sm:max-w-sm">
      <img
        class="mx-auto h-10 w-auto"
        src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
        alt="Your Company"
      />
      <h2
        class="mt-10 text-center text-2xl/9 font-bold tracking-tight text-white"
      >
        Create a new account
      </h2>
      <p class="text-center text-gray-400 text-sm">
        Please provide your details below to create your account.
      </p>
    </div>

    <div class="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
      <form class="space-y-6" action="#" method="POST" @submit="handleRegister">
        <div>
          <label for="name" class="block text-sm/6 font-medium text-gray-100"
            >Full Name</label
          >
          <div class="mt-2">
            <input
              type="text"
              name="name"
              id="name"
              autocomplete="name"
              required
              v-model="registerForm.name"
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              placeholder="Enter your full name"
            />
          </div>
        </div>

        <div>
          <label for="phone" class="block text-sm/6 font-medium text-gray-100"
            >Phone Number</label
          >
          <div class="mt-2">
            <input
              type="tel"
              name="phone"
              id="phone"
              autocomplete="tel"
              required
              v-model="registerForm.phone"
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              placeholder="Enter your phone number"
            />
          </div>
        </div>
        <div>
          <label for="email" class="block text-sm/6 font-medium text-gray-100"
            >Email Address</label
          >
          <div class="mt-2">
            <input
              type="email"
              name="email"
              id="email"
              autocomplete="email"
              required
              v-model="registerForm.email"
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              placeholder="Enter your email"
            />
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between">
            <label
              for="password"
              class="block text-sm/6 font-medium text-gray-100"
              >Password</label
            >
          </div>
          <div class="mt-2">
            <input
              :type="isShowpassword ? 'text' : 'password'"
              name="password"
              id="password"
              autocomplete="current-password"
              required
              v-model="registerForm.password"
              class="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              placeholder="Enter your password"
            />
          </div>
          <div class="mt-[20px]">
            <div class="space-y-5">
              <div class="flex gap-3">
                <div class="flex h-6 shrink-0 items-center">
                  <div class="group grid size-4 grid-cols-1">
                    <input
                      id="showpassword"
                      aria-describedby="showpassword-description"
                      name="show password"
                      type="checkbox"
                      checked=""
                      class="col-start-1 row-start-1 appearance-none rounded-sm border border-gray-300 bg-white checked:border-indigo-600 checked:bg-indigo-600 indeterminate:border-indigo-600 indeterminate:bg-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                      v-model="isShowpassword"
                    />
                    <svg
                      class="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-gray-950/25"
                      viewBox="0 0 14 14"
                      fill="none"
                    >
                      <path
                        class="opacity-0 group-has-checked:opacity-100"
                        d="M3 8L6 11L11 3.5"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        class="opacity-0 group-has-indeterminate:opacity-100"
                        d="M3 7H11"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </div>
                </div>
                <div class="text-sm/6">
                  <label for="showpassword" class="font-medium text-white"
                    >Show Password</label
                  >
                  <p id="showpassword-description" class="text-gray-400">
                    Enable this option to view your password.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <button
            type="submit"
            class="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 cursor-pointer"
          >
            Register
          </button>
        </div>
      </form>

      <p class="mt-10 text-center text-sm/6 text-gray-400">
        Already have an account?
        {{ " " }}
        <a
          class="font-semibold text-indigo-400 hover:text-indigo-300 cursor-pointer"
          @click="navigateToLogin"
          >Login now</a
        >
      </p>
    </div>
  </div>
</template>

<style scoped></style>
