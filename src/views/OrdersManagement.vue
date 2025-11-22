<template>
    <div class="container-fluid mt-4">
        <h2 class="mb-3">Orders Management</h2>

        <BaseTable :columns="orderColumns" :data="orders" :pagination="pagination" @page-changed="fetchOrders">
            <template #actions="{ row }">
                <router-link :to="`/dashboard/orders/${row.id}`" class="btn btn-info btn-sm">View</router-link>
            </template>
        </BaseTable>
    </div>
</template>

<script>
import { ref, onMounted } from "vue";
import api from "../services/api.js";
import { useToast } from "vue-toastification";
import BaseTable from "../components/BaseTable.vue";

export default {
    name: "OrdersManagement",
    components: { BaseTable },
    setup() {
        const orders = ref([]);
        const orderColumns = [
            { label: "ID", key: "id" },
            { label: "Order Number", key: "order_number" },
            { label: "Customer", key: "customer_name" },
            { label: "Total", key: "total_price" },
            { label: "Created At", key: "created_at" },
        ];
        const pagination = ref({ currentPage: 1, totalPages: 1 });
        const toast = useToast();

        const fetchOrders = async (page = 1) => {
            try {
                const res = await api.get(`/orders?page=${page}`);
                orders.value = res.data.data.map(o => ({
                    ...o,
                    total_price: Number(o.total_price)
                }));
                const meta = res.data.meta;
                pagination.value = {
                    currentPage: meta.current_page,
                    totalPages: Math.ceil(meta.total / meta.per_page)
                };
            } catch {
                toast.error("Failed to fetch orders");
            }
        };

        onMounted(() => fetchOrders());

        return { orders, orderColumns, pagination, fetchOrders };
    }
};
</script>
