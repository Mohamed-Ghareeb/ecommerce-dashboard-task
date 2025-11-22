<template>
    <div class="d-flex justify-content-center align-items-center vh-100 bg-light">
        <div class="card p-4 shadow" style="max-width: 400px; width: 100%;">
            <h1 class="text-center mb-4">Login</h1>
            <form @submit.prevent="login">
                <div class="mb-3">
                    <input v-model="email" type="email" class="form-control" placeholder="Email" required />
                </div>
                <div class="mb-3">
                    <input v-model="password" type="password" class="form-control" placeholder="Password" required />
                </div>
                <button type="submit" class="btn btn-success w-100">Login</button>
            </form>
            <p class="text-center mt-3">
                Don't have an account?
                <router-link to="/register">Register here</router-link>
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
    name: 'LoginPage',
    setup() {
        const email = ref('');
        const password = ref('');
        const router = useRouter();
        const toast = useToast();

        const login = async () => {
            if (!email.value || !password.value) {
                toast.error('Email and password are required!');
                return;
            }

            try {
                const res = await api.post('/auth/login', {
                    email: email.value,
                    password: password.value,
                });
                localStorage.setItem('token', res.data.token);
                localStorage.setItem('userName', res.data.user.name || 'User');
                toast.success('Logged in successfully!');
                router.push('/dashboard');
            } catch (err) {                
                toast.error('Login failed. Check your credentials.');
            }
        };

        return { email, password, login };
    },
};
</script>
