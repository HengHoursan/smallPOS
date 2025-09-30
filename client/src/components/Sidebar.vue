<template>
  <div>
    <Loader v-if="isLoading" />
    <TransitionRoot as="template" :show="sidebarOpen">
      <Dialog class="relative z-50 lg:hidden" @close="sidebarOpen = false">
        <TransitionChild
          as="template"
          enter="transition-opacity ease-linear duration-300"
          enter-from="opacity-0"
          enter-to="opacity-100"
          leave="transition-opacity ease-linear duration-300"
          leave-from="opacity-100"
          leave-to="opacity-0"
        >
          <div class="fixed inset-0 bg-gray-900/80" />
        </TransitionChild>

        <div class="fixed inset-0 flex">
          <TransitionChild
            as="template"
            enter="transition ease-in-out duration-300 transform"
            enter-from="-translate-x-full"
            enter-to="translate-x-0"
            leave="transition ease-in-out duration-300 transform"
            leave-from="translate-x-0"
            leave-to="-translate-x-full"
          >
            <DialogPanel class="relative mr-16 flex w-full max-w-xs flex-1">
              <TransitionChild
                as="template"
                enter="ease-in-out duration-300"
                enter-from="opacity-0"
                enter-to="opacity-100"
                leave="ease-in-out duration-300"
                leave-from="opacity-100"
                leave-to="opacity-0"
              >
                <div
                  class="absolute top-0 left-full flex w-16 justify-center pt-5"
                >
                  <button
                    type="button"
                    class="-m-2.5 p-2.5"
                    @click="sidebarOpen = false"
                  >
                    <span class="sr-only">Close sidebar</span>
                    <XMarkIcon class="size-6 text-white" aria-hidden="true" />
                  </button>
                </div>
              </TransitionChild>
              <!-- Sidebar component, swap this element with another sidebar if you like -->
              <div
                class="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-900 px-6 pb-4 ring-1 ring-white/10"
              >
                <div class="flex h-16 shrink-0 items-center">
                  <img
                    class="h-8 w-auto"
                    src="https://tailwindui.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                    alt="Your Company"
                  />
                </div>
                <nav class="flex flex-1 flex-col">
                  <ul role="list" class="flex flex-1 flex-col gap-y-7">
                    <!-- General -->
                    <li>
                      <div class="text-xs/6 font-semibold text-gray-400">
                        General
                      </div>
                      <ul role="list" class="-mx-2 space-y-1">
                        <li v-for="item in generalNav" :key="item.name">
                          <a
                            href="#"
                            @click.prevent="navigate(item.to)"
                            :class="[
                              $route.path === item.to
                                ? 'bg-gray-800 text-white'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                              'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                            ]"
                          >
                            <component
                              :is="item.icon"
                              class="size-6 shrink-0"
                              aria-hidden="true"
                            />
                            {{ item.name }}
                          </a>
                        </li>
                      </ul>
                    </li>
                    <!-- People -->
                    <li>
                      <div class="text-xs/6 font-semibold text-gray-400">
                        People
                      </div>
                      <ul role="list" class="-mx-2 mt-2 space-y-1">
                        <li v-for="item in peopleNav" :key="item.name">
                          <a
                            href="#"
                            @click.prevent="navigate(item.to)"
                            :class="[
                              $route.path === item.to
                                ? 'bg-gray-800 text-white'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                              'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                            ]"
                          >
                            <component
                              :is="item.icon"
                              class="size-6 shrink-0"
                              aria-hidden="true"
                            />
                            {{ item.name }}
                          </a>
                        </li>
                      </ul>
                    </li>
                    <!-- Inventory -->
                    <li>
                      <div class="text-xs/6 font-semibold text-gray-400">
                        Inventory
                      </div>
                      <ul role="list" class="-mx-2 mt-2 space-y-1">
                        <li v-for="item in inventoryNav" :key="item.name">
                          <a
                            href="#"
                            @click.prevent="navigate(item.to)"
                            :class="[
                              $route.path === item.to
                                ? 'bg-gray-800 text-white'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                              'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                            ]"
                          >
                            <component
                              :is="item.icon"
                              class="size-6 shrink-0"
                              aria-hidden="true"
                            />
                            {{ item.name }}
                          </a>
                        </li>
                      </ul>
                    </li>
                    <!-- Sales -->
                    <li>
                      <div class="text-xs/6 font-semibold text-gray-400">
                        Sales
                      </div>
                      <ul role="list" class="-mx-2 mt-2 space-y-1">
                        <li v-for="item in salesNav" :key="item.name">
                          <a
                            href="#"
                            @click.prevent="navigate(item.to)"
                            :class="[
                              $route.path === item.to
                                ? 'bg-gray-800 text-white'
                                : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                              'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                            ]"
                          >
                            <component
                              :is="item.icon"
                              class="size-6 shrink-0"
                              aria-hidden="true"
                            />
                            {{ item.name }}
                          </a>
                        </li>
                      </ul>
                    </li>
                    <li class="mt-auto">
                      <a
                        href="#"
                        class="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold text-gray-400 hover:bg-gray-800 hover:text-white"
                      >
                        <Cog6ToothIcon
                          class="size-6 shrink-0"
                          aria-hidden="true"
                        />
                        Settings
                      </a>
                    </li>
                  </ul>
                </nav>
              </div>
            </DialogPanel>
          </TransitionChild>
        </div>
      </Dialog>
    </TransitionRoot>

    <div
      class="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col"
    >
      <div
        class="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-900 px-6 pb-4"
      >
        <div class="flex h-16 shrink-0 items-center">
          <img
            class="h-8 w-auto"
            src="https://tailwindui.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
            alt="Your Company"
          />
        </div>
        <nav class="flex flex-1 flex-col">
          <ul role="list" class="flex flex-1 flex-col gap-y-7">
            <!-- General -->
            <li>
              <ul role="list" class="-mx-2 space-y-1">
                <li v-for="item in generalNav" :key="item.name">
                  <a
                    href="#"
                    @click.prevent="navigate(item.to)"
                    :class="[
                      $route.path === item.to
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                      'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                    ]"
                  >
                    <component
                      :is="item.icon"
                      class="size-6 shrink-0"
                      aria-hidden="true"
                    />
                    {{ item.name }}
                  </a>
                </li>
              </ul>
            </li>
            <!-- People -->
            <li>
              <div class="text-xs/6 font-semibold text-gray-400">People</div>
              <ul role="list" class="-mx-2 mt-2 space-y-1">
                <li v-for="item in peopleNav" :key="item.name">
                  <a
                    href="#"
                    @click.prevent="navigate(item.to)"
                    :class="[
                      $route.path === item.to
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                      'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                    ]"
                  >
                    <component
                      :is="item.icon"
                      class="size-6 shrink-0"
                      aria-hidden="true"
                    />
                    {{ item.name }}
                  </a>
                </li>
              </ul>
            </li>
            <!-- Inventory -->
            <li>
              <div class="text-xs/6 font-semibold text-gray-400">Inventory</div>
              <ul role="list" class="-mx-2 mt-2 space-y-1">
                <li v-for="item in inventoryNav" :key="item.name">
                  <a
                    href="#"
                    @click.prevent="navigate(item.to)"
                    :class="[
                      $route.path === item.to
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                      'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                    ]"
                  >
                    <component
                      :is="item.icon"
                      class="size-6 shrink-0"
                      aria-hidden="true"
                    />
                    {{ item.name }}
                  </a>
                </li>
              </ul>
            </li>
            <!-- Sales -->
            <li>
              <div class="text-xs/6 font-semibold text-gray-400">Sales</div>
              <ul role="list" class="-mx-2 mt-2 space-y-1">
                <li v-for="item in salesNav" :key="item.name">
                  <a
                    href="#"
                    @click.prevent="navigate(item.to)"
                    :class="[
                      $route.path === item.to
                        ? 'bg-gray-800 text-white'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white',
                      'group flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold',
                    ]"
                  >
                    <component
                      :is="item.icon"
                      class="size-6 shrink-0"
                      aria-hidden="true"
                    />
                    {{ item.name }}
                  </a>
                </li>
              </ul>
            </li>
            <!-- <li class="mt-auto">
              <a
                href="#"
                class="group -mx-2 flex gap-x-3 rounded-md p-2 text-sm/6 font-semibold text-gray-400 hover:bg-gray-800 hover:text-white"
              >
                <Cog6ToothIcon class="size-6 shrink-0" aria-hidden="true" />
                Settings
              </a>
            </li> -->
          </ul>
        </nav>
      </div>
    </div>

    <div class="lg:pl-72">
      <div
        class="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-x-4 border-b border-gray-900 bg-gray-900 px-4 shadow-xs sm:gap-x-6 sm:px-6 lg:px-8"
      >
        <button
          type="button"
          class="-m-2.5 p-2.5 text-gray-700 lg:hidden"
          @click="sidebarOpen = true"
        >
          <span class="sr-only">Open sidebar</span>
          <Bars3Icon class="size-6" aria-hidden="true" />
        </button>

        <!-- Separator -->
        <div class="h-6 w-px bg-gray-900/10 lg:hidden" aria-hidden="true" />

        <div class="flex flex-1 gap-x-4 self-stretch lg:gap-x-6">
          <form class="grid flex-1 grid-cols-1" action="#" method="GET">
            <input
              type="search"
              name="search"
              aria-label="Search"
              class="col-start-1 row-start-1 block size-full bg-gray-900 pl-8 text-base text-white outline-hidden placeholder:text-gray-400 sm:text-sm/6"
              placeholder="Search"
            />
            <MagnifyingGlassIcon
              class="pointer-events-none col-start-1 row-start-1 size-5 self-center text-gray-400"
              aria-hidden="true"
            />
          </form>
          <div class="flex items-center gap-x-4 lg:gap-x-6">
            <button
              type="button"
              class="-m-2.5 p-2.5 text-gray-400 hover:text-gray-500"
            >
              <span class="sr-only">View notifications</span>
              <BellIcon class="size-6" aria-hidden="true" />
            </button>

            <!-- Separator -->
            <div
              class="hidden lg:block lg:h-6 lg:w-px lg:bg-gray-900/10"
              aria-hidden="true"
            />

            <!-- Profile dropdown -->
            <Menu as="div" class="relative">
              <MenuButton class="-m-1.5 flex items-center p-1.5">
                <span class="sr-only">Open user menu</span>
                <img
                  class="size-8 rounded-full bg-gray-50"
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                  alt=""
                />
                <span class="hidden lg:flex lg:items-center">
                  <span
                    class="ml-4 text-sm/6 font-semibold text-white"
                    aria-hidden="true"
                    >{{ userName || "Guest" }}</span
                  >
                  <ChevronDownIcon
                    class="ml-2 size-5 text-gray-400"
                    aria-hidden="true"
                  />
                </span>
              </MenuButton>
              <transition
                enter-active-class="transition ease-out duration-100"
                enter-from-class="transform opacity-0 scale-95"
                enter-to-class="transform opacity-100 scale-100"
                leave-active-class="transition ease-in duration-75"
                leave-from-class="transform opacity-100 scale-100"
                leave-to-class="transform opacity-0 scale-95"
              >
                <MenuItems
                  class="absolute right-0 z-10 mt-2.5 w-32 origin-top-right rounded-md bg-white py-2 ring-1 shadow-lg ring-gray-900/5 focus:outline-hidden"
                >
                  <MenuItem
                    v-for="item in userNavigation"
                    :key="item.name"
                    v-slot="{ active }"
                    class="text-red-600"
                  >
                    <a
                      :href="item.href"
                      :class="[
                        active ? 'bg-gray-50 outline-hidden' : '',
                        'block px-3 py-1 text-sm/6 text-gray-900',
                      ]"
                      @click.prevent="item.onclick && item.onclick()"
                      >{{ item.name }}</a
                    >
                  </MenuItem>
                </MenuItems>
              </transition>
            </Menu>
          </div>
        </div>
      </div>

      <main class="py-10 text-white">
        <div class="px-4 sm:px-6 lg:px-8">
          <router-view></router-view>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { getCurrentUser, logoutUser } from "../api/user";
import { ElMessage } from "element-plus";
import "element-plus/es/components/message/style/css";
import {
  Dialog,
  DialogPanel,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
  TransitionChild,
  TransitionRoot,
} from "@headlessui/vue";
import {
  Bars3Icon,
  BellIcon,
  ChartPieIcon,
  Cog6ToothIcon,
  HomeIcon,
  UsersIcon,
  XMarkIcon,
  TagIcon,
  CubeIcon,
  ArchiveBoxIcon,
  ScaleIcon,
} from "@heroicons/vue/24/outline";
import { ChevronDownIcon, MagnifyingGlassIcon } from "@heroicons/vue/20/solid";
import Loader from "./Loader.vue";

const router = useRouter();
const navigate = (to) => router.push(to);
const userName = ref("");
const userRole = ref("");
const isLoading = ref(false);
const sidebarOpen = ref(false);
const fetchUser = async () => {
  try {
    const user = await getCurrentUser();
    userName.value = user?.name || "";
    userRole.value = user?.role || "";
  } catch {
    userName.value = "";
    userRole.value = "";
  }
};
onMounted(() => {
  fetchUser();
});
const handleSignOut = async () => {
  isLoading.value = true;
  try {
    await logoutUser();
    await new Promise((resolve) => setTimeout(resolve, 2000));
    router.push("/");
    ElMessage.success({
      message: "Signed out successfully",
      duration: 2000,
    });
  } catch (error) {
    ElMessage.error("Sign out failed", error);
  } finally {
    isLoading.value = false;
  }
};
// General
const generalNav = [
  { name: "Dashboard", to: "/sidebar/dashboard", icon: HomeIcon },
];

// People
const basePeopleNav = [
  { name: "Users", to: "/sidebar/users", icon: UsersIcon },
  { name: "Customers", to: "/sidebar/customers", icon: UsersIcon },
];

const peopleNav = computed(() => {
  if (userRole.value === "cashier") {
    return basePeopleNav.filter((item) => item.name !== "Users");
  }
  return basePeopleNav;
});

// Inventory
const inventoryNav = [
  { name: "Categories", to: "/sidebar/categories", icon: TagIcon },
  { name: "Products", to: "/sidebar/products", icon: CubeIcon },
  { name: "Inventories", to: "/sidebar/inventories", icon: ArchiveBoxIcon },
  { name: "Units", to: "/sidebar/units", icon: ScaleIcon },
];

// Sales
const salesNav = [{ name: "Sales", to: "/sidebar/sales", icon: ChartPieIcon }];

// User menu
const userNavigation = [
  // { name: "Your profile", href: "#" },
  { name: "Sign out", href: "#", onclick: handleSignOut },
];
</script>
