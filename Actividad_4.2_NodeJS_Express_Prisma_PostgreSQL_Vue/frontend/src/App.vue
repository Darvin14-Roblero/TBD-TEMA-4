<script setup>
import { onMounted, reactive, ref } from "vue";

const API = "http://localhost:3000/api/productos";
const productos = ref([]);
const cargando = ref(false);
const mensaje = ref("");
const error = ref("");
const editando = ref(false);
const formulario = reactive({ id: null, nombre: "", descripcion: "", precio: "", stock: 0 });

function limpiar() {
  Object.assign(formulario, { id: null, nombre: "", descripcion: "", precio: "", stock: 0 });
  editando.value = false;
}
async function cargarProductos() {
  cargando.value = true; error.value = "";
  try {
    const r = await fetch(API);
    if (!r.ok) throw new Error("No se pudieron consultar los productos.");
    productos.value = await r.json();
  } catch (e) { error.value = e.message; }
  finally { cargando.value = false; }
}
async function guardar() {
  mensaje.value = ""; error.value = "";
  const payload = {
    nombre: formulario.nombre,
    descripcion: formulario.descripcion,
    precio: Number(formulario.precio),
    stock: Number(formulario.stock)
  };
  const url = editando.value ? `${API}/${formulario.id}` : API;
  try {
    const r = await fetch(url, {
      method: editando.value ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await r.json();
    if (!r.ok) throw new Error(data.errores?.join(" ") || data.mensaje || "No se pudo guardar.");
    mensaje.value = editando.value ? "Producto actualizado correctamente." : "Producto registrado correctamente.";
    limpiar();
    await cargarProductos();
  } catch (e) { error.value = e.message; }
}
function editar(p) {
  Object.assign(formulario, {
    id: p.id, nombre: p.nombre, descripcion: p.descripcion || "",
    precio: Number(p.precio), stock: p.stock
  });
  editando.value = true;
  mensaje.value = ""; error.value = "";
}
async function eliminar(id) {
  if (!confirm("¿Deseas eliminar este producto?")) return;
  mensaje.value = ""; error.value = "";
  try {
    const r = await fetch(`${API}/${id}`, { method: "DELETE" });
    const data = await r.json();
    if (!r.ok) throw new Error(data.mensaje || "No se pudo eliminar.");
    mensaje.value = data.mensaje;
    await cargarProductos();
  } catch (e) { error.value = e.message; }
}
onMounted(cargarProductos);
</script>

<template>
  <main class="container">
    <header class="hero">
      <div>
        <p class="eyebrow">ACTIVIDAD 4.2 · NODE.JS + VUE</p>
        <h1>Gestión de productos</h1>
        <p>Frontend Vue conectado a una API REST desarrollada con Express, Prisma y PostgreSQL.</p>
      </div>
      <span class="status">API REST</span>
    </header>

    <p v-if="mensaje" class="notice success">{{ mensaje }}</p>
    <p v-if="error" class="notice danger">{{ error }}</p>

    <section class="panel">
      <div class="section-heading">
        <div><p class="eyebrow">FORMULARIO</p><h2>{{ editando ? "Actualizar producto" : "Registrar producto" }}</h2></div>
        <button v-if="editando" class="button secondary" @click="limpiar">Cancelar edición</button>
      </div>
      <form @submit.prevent="guardar" class="form-grid">
        <label>Nombre<input v-model.trim="formulario.nombre" required maxlength="100" placeholder="Ej. Teclado" /></label>
        <label>Descripción<input v-model.trim="formulario.descripcion" maxlength="250" placeholder="Descripción del producto" /></label>
        <label>Precio<input v-model="formulario.precio" type="number" min="0" step="0.01" required /></label>
        <label>Stock<input v-model="formulario.stock" type="number" min="0" step="1" required /></label>
        <div class="actions"><button class="button primary" type="submit">{{ editando ? "Guardar cambios" : "Registrar producto" }}</button></div>
      </form>
    </section>

    <section class="panel">
      <div class="section-heading">
        <div><p class="eyebrow">BASE DE DATOS</p><h2>Productos registrados</h2></div>
        <button class="button secondary" @click="cargarProductos">Actualizar lista</button>
      </div>
      <p v-if="cargando" class="muted">Cargando productos...</p>
      <div class="table-wrap" v-else>
        <table>
          <thead><tr><th>ID</th><th>Producto</th><th>Descripción</th><th>Precio</th><th>Stock</th><th>Acciones</th></tr></thead>
          <tbody>
            <tr v-for="p in productos" :key="p.id">
              <td>#{{ p.id }}</td><td class="product-name">{{ p.nombre }}</td><td>{{ p.descripcion || "—" }}</td>
              <td>{{ Number(p.precio).toFixed(2) }}</td><td>{{ p.stock }}</td>
              <td class="row-actions"><button class="button small secondary" @click="editar(p)">Editar</button><button class="button small danger-button" @click="eliminar(p.id)">Eliminar</button></td>
            </tr>
            <tr v-if="productos.length === 0"><td colspan="6" class="empty">No hay productos registrados todavía.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
    <footer>Actividad 4.2 · Consumo de API REST con Vue.js</footer>
  </main>
</template>
