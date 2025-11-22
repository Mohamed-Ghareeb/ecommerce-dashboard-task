<template>
    <div class="container-fluid mt-4">
        <div class="d-flex justify-content-between align-items-center mb-3">
            <h2>Products Management</h2>
            <button class="btn btn-success" @click="openCreateModal">Add Product</button>
        </div>

        <!-- BaseTable component -->
        <BaseTable :columns="productColumns" :data="products" :pagination="pagination" @page-changed="fetchProducts">
            <template #actions="{ row }">
                <button class="btn btn-primary btn-sm me-1" @click="openEditModal(row)">Edit</button>
                <button class="btn btn-danger btn-sm" @click="confirmDelete(row.id)">Delete</button>
            </template>
        </BaseTable>

        <!-- Product Modal -->
        <div class="modal fade" id="productModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog">
                <div class="modal-content">
                    <form @submit.prevent="saveProduct">
                        <div class="modal-header">
                            <h5 class="modal-title">{{ isEditMode ? 'Edit Product' : 'Add Product' }}</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">
                            <div class="mb-3">
                                <label class="form-label">Name</label>
                                <input v-model="form.name" type="text" class="form-control" required />
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Price</label>
                                <input v-model.number="form.price" type="number" step="0.01" class="form-control"
                                    required />
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Stock</label>
                                <input v-model.number="form.stock" type="number" class="form-control" required />
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                            <button type="submit" class="btn btn-success">{{ isEditMode ? 'Update' : 'Create'
                            }}</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        <!-- Delete Modal -->
        <div class="modal fade" id="deleteModal" tabindex="-1" aria-hidden="true">
            <div class="modal-dialog modal-sm">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title text-danger">Confirm Delete</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">Are you sure you want to delete this product?</div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-danger" @click="deleteProduct">Delete</button>
                    </div>
                </div>
            </div>
        </div>

    </div>
</template>

<script>
import { ref, onMounted } from "vue";
import api from "../services/api.js";
import { useToast } from "vue-toastification";
import * as bootstrap from "bootstrap";
import BaseTable from "../components/BaseTable.vue";

export default {
    name: "ProductsManagement",
    components: { BaseTable },
    setup() {
        const products = ref([]);
        const productColumns = [
            { label: "ID", key: "id" },
            { label: "Name", key: "name" },
            { label: "Price", key: "price" },
            { label: "Stock", key: "stock" },
            { label: "Status", key: "status" },
        ];
        const pagination = ref({ currentPage: 1, totalPages: 1 });
        const form = ref({ id: null, name: "", price: 0, stock: 0 });
        const isEditMode = ref(false);
        const deleteId = ref(null);
        const toast = useToast();

        const fetchProducts = async (page = 1) => {
            try {
                const res = await api.get(`/products?page=${page}`);
                products.value = res.data.data.map(p => ({
                    ...p,
                    price: Number(p.price),
                    stock: Number(p.stock)
                }));
                const meta = res.data.meta;
                pagination.value = {
                    currentPage: meta.current_page,
                    totalPages: Math.ceil(meta.total / meta.per_page)
                };
            } catch {
                toast.error("Failed to fetch products");
            }
        };

        const openCreateModal = () => {
            isEditMode.value = false;
            form.value = { id: null, name: "", price: 0, stock: 0 };
            new bootstrap.Modal(document.getElementById("productModal")).show();
        };

        const openEditModal = (row) => {
            isEditMode.value = true;
            form.value = { ...row };
            new bootstrap.Modal(document.getElementById("productModal")).show();
        };

        const saveProduct = async () => {
            try {
                if (isEditMode.value) {
                    await api.put(`/products/${form.value.id}`, form.value);
                    toast.success("Product updated!");
                } else {
                    await api.post("/products", form.value);
                    toast.success("Product created!");
                }
                fetchProducts();
                bootstrap.Modal.getInstance(document.getElementById("productModal")).hide();
            } catch {
                toast.error("Operation failed!");
            }
        };

        const confirmDelete = (id) => {
            deleteId.value = id;
            new bootstrap.Modal(document.getElementById("deleteModal")).show();
        };

        const deleteProduct = async () => {
            try {
                await api.delete(`/products/${deleteId.value}`);
                toast.success("Product deleted!");
                fetchProducts();
                bootstrap.Modal.getInstance(document.getElementById("deleteModal")).hide();
            } catch {
                toast.error("Delete failed!");
            }
        };

        onMounted(() => fetchProducts());

        return {
            products,
            productColumns,
            pagination,
            form,
            isEditMode,
            fetchProducts,
            openCreateModal,
            openEditModal,
            saveProduct,
            confirmDelete,
            deleteProduct
        };
    }
};
</script>
