import Login from "../pages/auth/Login.vue";
import Register from "../pages/auth/Register.vue";
import Sidebar from "../components/Sidebar.vue";
import Dashboard from "../pages/Dashboard.vue";
import User from "../pages/User.vue";
import Customer from "../pages/Customer.vue";
import Category from "../pages/Category.vue";
import Product from "../pages/Product.vue";
import Inventory from "../pages/Inventory.vue";
import Unit from "../pages/Unit.vue";
import Sale from "../pages/Sale.vue";
import PageNotFound from "../pages/NotFound.vue";
import { createRouter, createWebHistory } from "vue-router";
const routes = [
  {
    path: "/",
    name: "LoginForm",
    component: Login,
  },
  {
    path: "/register",
    name: "RegisterForm",
    component: Register,
  },
  {
    path: "/sidebar",
    name: "SideBar",
    component: Sidebar,
    children: [
      {
        path: "dashboard",
        name: "Dashboard",
        component: Dashboard,
      },
      {
        path: "users",
        name: "Users",
        component: User,
      },
      {
        path: "customers",
        name: "Customers",
        component: Customer,
      },
      {
        path: "categories",
        name: "Categories",
        component: Category,
      },
      {
        path: "products",
        name: "Products",
        component: Product,
      },
      {
        path: "inventories",
        name: "Inventories",
        component: Inventory,
      },
      {
        path: "units",
        name: "Units",
        component: Unit,
      },
      {
        path: "sales",
        name: "Sales",
        component: Sale,
      },
      {
        path: ":pathMatch(.*)*",
        name: "PageNotFound",
        component: PageNotFound,
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "PageNotFound",
    component: PageNotFound,
  },
];
const router = createRouter({
  history: createWebHistory(),
  routes,
});
export default router;
