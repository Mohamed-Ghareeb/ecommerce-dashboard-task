<template>
  <div class="d-flex vh-100">
    <!-- Main content -->
    <div class="flex-fill d-flex flex-column">
      <!-- Dashboard stats -->
      <div class="container-fluid p-4 flex-fill overflow-auto">
        <h2 class="mb-4">Dashboard Home</h2>
        <div class="row g-3">
          <div class="col-12 col-sm-6 col-lg-3">
            <div class="card text-center">
              <div class="card-body">
                <h5 class="card-title">Total Orders</h5>
                <p class="card-text fs-3 text-success">{{ statistics.total_orders_count }}</p>
              </div>
            </div>
          </div>
          <div class="col-12 col-sm-6 col-lg-3">
            <div class="card text-center">
              <div class="card-body">
                <h5 class="card-title">Total Revenue</h5>
                <p class="card-text fs-3 text-success">${{ statistics.total_revenues }}</p>
              </div>
            </div>
          </div>
          <div class="col-12 col-sm-6 col-lg-3">
            <div class="card text-center">
              <div class="card-body">
                <h5 class="card-title">Active Products</h5>
                <p class="card-text fs-3 text-success">{{ statistics.active_products }}</p>
              </div>
            </div>
          </div>
          <div class="col-12 col-sm-6 col-lg-3">
            <div class="card text-center">
              <div class="card-body">
                <h5 class="card-title">Out of Stock</h5>
                <p class="card-text fs-3 text-danger">{{ statistics.out_of_stock_products }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script>
import { ref, onMounted } from 'vue';
import api from '../services/api.js';
import { useToast } from 'vue-toastification';

export default {
  name: 'DashboardHome',
  setup() {
    const statistics = ref({
      total_orders_count: 0,
      total_revenues: 0,
      active_products: 0,
      out_of_stock_products: 0,
    });

    const userName = ref(localStorage.getItem('userName') || 'User');
    const toast = useToast();

    const fetchStatistics = async () => {
      try {
        const res = await api.get('/dashboard/statistics');
        if (res.data.status === 'success') {
          statistics.value = res.data.data;
        }
      } catch (err) {
        toast.error('Failed to load dashboard statistics.');
      }
    };

 

    onMounted(fetchStatistics);

    return { statistics, userName };
  },
};
</script>
