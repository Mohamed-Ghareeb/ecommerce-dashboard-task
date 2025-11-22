<template>
    <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div class="card p-4 shadow" style="max-width: 400px; width: 100%;">
            <h1 class="text-center mb-4">Register</h1>
            <form @submit.prevent="register">
                <div class="mb-3">
                    <input v-model="name" type="text" class="form-control" placeholder="Name" required />
                </div>
                <div class="mb-3">
                    <input v-model="email" type="email" class="form-control" placeholder="Email" required />
                </div>
                <div class="mb-3">
                    <input v-model="password" type="password" class="form-control" placeholder="Password" required />
                </div>
                <button type="submit" class="btn btn-success w-100">Register</button>
            </form>
            <p class="text-center mt-3">
                Already have an account?
                <router-link to="/login">Login here</router-link>
            </p>
        </div>
    </div>
</template>

<script>
import { ref } from 'vue';
import api from '../services/api.js';
import { useRouter } from 'vue-router';
import { useToast } from 'vue-toastification';

export default {
    name: 'RegisterPage',
    setup() {
        const name = ref('');
        const email = ref('');
        const password = ref('');
        const router = useRouter();
        const toast = useToast();

        const register = async () => {
            if (!name.value || !email.value || !password.value) {
                toast.error('Name, email, and password are required!');
                return;
            }

            try {
                await api.post('/auth/register', {
                    name: name.value,
                    email: email.value,
                    password: password.value,
                });
                toast.success('Registered successfully! You can login now.');
                router.push('/login');
            } catch (err) {
                toast.error('Registration failed. Please try again.');
            }
        };

        return { name, email, password, register };
    },
};
</script>
