<template>
    <div class="container mt-4">
        <h2 class="mb-3">Order Details</h2>

        <div v-if="order">
            <h4>Order #{{ order.order_number }}</h4>
            <p><strong>Customer:</strong> {{ order.customer?.name || 'N/A' }}</p>
            <p><strong>Phone:</strong> {{ order.phone }}</p>
            <p><strong>Address:</strong> {{ order.address }}</p>
            <p><strong>Total:</strong> ${{ order.total_price }}</p>
            <p><strong>Created At:</strong> {{ order.created_at }}</p>

            <h5 class="mt-4">Items</h5>
            <table class="table table-bordered">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Quantity</th>
                        <th>Price</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="item in order.order_items" :key="item.id">
                        <td>{{ item.product.name }}</td>
                        <td>{{ item.quantity }}</td>
                        <td>${{ Number(item.price).toFixed(2) }}</td>
                    </tr>
                    <tr v-if="order.order_items.length === 0">
                        <td colspan="3" class="text-center">No items</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div v-else class="text-center mt-5">
            <p>Loading order details...</p>
        </div>
    </div>
</template>

<script>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import api from "../services/api.js";
import { useToast } from "vue-toastification";

export default {
    name: "OrderDetails",
    setup() {
        const route = useRoute();
        const order = ref(null);
        const toast = useToast();

        const fetchOrder = async () => {
            try {
                const res = await api.get(`/orders/${route.params.id}`);
                order.value = res.data.data; // Resource بيرجع البيانات داخل data
            } catch {
                toast.error("Failed to fetch order details");
            }
        };

        onMounted(fetchOrder);

        return { order };
    }
};
</script>
