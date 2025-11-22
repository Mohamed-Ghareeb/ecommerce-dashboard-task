<template>
  <div class="table-responsive">
    <!-- Table -->
    <table class="table table-bordered table-hover">
      <thead class="table-dark">
        <tr>
          <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
          <th v-if="$slots.actions">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in data" :key="row.id">
          <td v-for="col in columns" :key="col.key">{{ row[col.key] }}</td>
          <td v-if="$slots.actions">
            <slot name="actions" :row="row"></slot>
          </td>
        </tr>
        <tr v-if="data.length === 0">
          <td :colspan="columns.length + ($slots.actions ? 1 : 0)" class="text-center">
            No data available.
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Pagination -->
    <nav v-if="pagination.totalPages > 1" aria-label="Page navigation">
      <ul class="pagination justify-content-center">
        <li class="page-item" :class="{ disabled: pagination.currentPage === 1 }">
          <button class="page-link" @click="changePage(pagination.currentPage - 1)">Previous</button>
        </li>

        <li class="page-item" v-for="page in pagination.totalPages" :key="page" 
            :class="{ active: page === pagination.currentPage }">
          <button class="page-link" @click="changePage(page)">{{ page }}</button>
        </li>

        <li class="page-item" :class="{ disabled: pagination.currentPage === pagination.totalPages }">
          <button class="page-link" @click="changePage(pagination.currentPage + 1)">Next</button>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script>
export default {
  name: "BaseTable",
  props: {
    columns: { type: Array, required: true },
    data: { type: Array, required: true },
    pagination: { 
      type: Object, 
      default: () => ({
        currentPage: 1,
        totalPages: 1
      })
    }
  },
  emits: ["page-changed"],
  methods: {
    changePage(page) {
      if (page < 1 || page > this.pagination.totalPages) return;
      this.$emit("page-changed", page);
    }
  }
};
</script>
