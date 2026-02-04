<template>
  <main class="app">
    <header>
      <h1>Image to Vue</h1>
      <p>Upload a UI screenshot and generate Vue 3 SFC or HTML + Tailwind.</p>
    </header>

    <section class="panel">
      <form @submit.prevent="handleSubmit">
        <label>
          UI Image (PNG/JPG)
          <input type="file" accept="image/png,image/jpeg" @change="onFileChange" />
        </label>

        <label>
          Output format
          <select v-model="format">
            <option value="vue">Vue 3 SFC</option>
            <option value="html">HTML + Tailwind</option>
          </select>
        </label>

        <button type="submit" :disabled="isLoading || !file">
          {{ isLoading ? "Generating..." : "Generate" }}
        </button>
      </form>

      <p v-if="error" class="error">{{ error }}</p>
    </section>

    <section v-if="code" class="panel">
      <h2>Generated Code</h2>
      <pre><code>{{ code }}</code></pre>
    </section>

    <section v-if="layout" class="panel">
      <h2>Layout JSON</h2>
      <pre><code>{{ layout }}</code></pre>
    </section>
  </main>
</template>

<script setup>
import { ref } from "vue";

const file = ref(null);
const format = ref("vue");
const code = ref("");
const layout = ref("");
const error = ref("");
const isLoading = ref(false);

function onFileChange(event) {
  const [selected] = event.target.files;
  file.value = selected || null;
}

async function handleSubmit() {
  if (!file.value) {
    return;
  }

  error.value = "";
  isLoading.value = true;
  code.value = "";
  layout.value = "";

  try {
    const formData = new FormData();
    formData.append("image", file.value);
    formData.append("format", format.value);

    const response = await fetch("/api/generate", {
      method: "POST",
      body: formData
    });

    const payload = await response.json();
    if (!response.ok) {
      throw new Error(payload.error || "Request failed");
    }

    code.value = payload.code;
    layout.value = JSON.stringify(payload.layout, null, 2);
  } catch (err) {
    error.value = err.message;
  } finally {
    isLoading.value = false;
  }
}
</script>

<style scoped>
.app {
  font-family: "Inter", system-ui, sans-serif;
  max-width: 960px;
  margin: 0 auto;
  padding: 32px;
  display: grid;
  gap: 24px;
}

header h1 {
  margin-bottom: 4px;
}

.panel {
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px;
  background: #fff;
}

form {
  display: grid;
  gap: 16px;
}

label {
  display: grid;
  gap: 8px;
  font-weight: 600;
}

input[type="file"],
select {
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 8px;
}

button {
  background: #111827;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-weight: 600;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #b91c1c;
}

pre {
  background: #0f172a;
  color: #e2e8f0;
  padding: 16px;
  border-radius: 8px;
  overflow: auto;
}
</style>
