<template>
    <div class="d-flex vh-100">
        <!-- Sidebar -->
        <div class="bg-dark text-white p-3" style="width: 250px;">
            <h4 class="mb-4">Dashboard</h4>
            <ul class="nav flex-column">
                <li class="nav-item mb-2">
                    <router-link class="nav-link text-white" to="/dashboard">Home</router-link>
                </li>
                <li class="nav-item mb-2">
                    <router-link class="nav-link text-white" to="/dashboard/products">Products</router-link>
                </li>
                <li class="nav-item">
                    <router-link class="nav-link text-white" to="/dashboard/orders">Orders</router-link>
                </li>
            </ul>
        </div>

        <!-- Main content -->
        <div class="flex-fill d-flex flex-column">
            <!-- Navbar -->
            <nav class="navbar navbar-light bg-light px-4 border-bottom">
                <div class="dropdown ms-auto">
                    <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown"
                        aria-expanded="false">
                        {{ userName }}
                    </button>

                    <ul class="dropdown-menu dropdown-menu-end">
                        <li><button class="dropdown-item" @click="logout">Logout</button></li>
                    </ul>
                </div>

            </nav>

            <!-- Page Content -->
            <div class="container-fluid p-4 flex-fill overflow-auto">
                <router-view />
            </div>
        </div>
    </div>
</template>

<script>
import { ref } from "vue";
import router from "../router";
import { useToast } from "vue-toastification";

export default {
    name: "DashboardLayout",

    setup() {
        const toast = useToast();
        const userName = ref(localStorage.getItem("userName") || "User");

        const logout = () => {
            localStorage.removeItem("token");
            localStorage.removeItem("userName");
            toast.success("Logged out successfully.");
            router.push("/login");
        };

        return { userName, logout };
    },
};
</script>
