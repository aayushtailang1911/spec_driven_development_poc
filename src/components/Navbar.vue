<template>
  <nav class="navbar">
    <div class="brand">
      <router-link to="/">VOD Browser</router-link>
    </div>
    <div class="links">
      <router-link to="/">Home</router-link>
      <router-link to="/search">Search</router-link>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1rem 0;
  gap: 1rem;
}
.brand a {
  font-size: 1.2rem;
  font-weight: 700;
  color: #f8fafc;
}
.links {
  display: flex;
  gap: 1rem;
}
.links a {
  color: #cbd5e1;
  transition: color 0.2s ease;
}
.links a.router-link-active,
.links a:hover {
  color: #7dd3fc;
}
</style>
