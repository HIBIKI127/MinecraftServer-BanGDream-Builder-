<template>
  <div class="app">
    <header class="header">
      <div class="container">
        <h1 class="logo">BanGDream!Builder!</h1>
        <nav class="nav">
          <router-link to="/" class="nav-item">主页</router-link>
          <router-link to="/gallery" class="nav-item">画廊</router-link>
          <router-link to="/map" class="nav-item">服务器地图</router-link>
        </nav>
      </div>
    </header>
    <main class="main">
      <router-view />
    </main>
    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 BanGDream!Builder! 服务器</p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: rgba(0, 0, 0, 0.8);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.logo {
  font-size: 1.8rem;
  font-weight: 700;
  color: #4CAF50;
  margin: 0;
  padding: 20px 0;
  text-shadow: 0 0 10px rgba(76, 175, 80, 0.5);
}

.nav {
  display: flex;
  gap: 20px;
  padding: 20px 0;
}

.nav-item {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 10px 15px;
  border-radius: 5px;
  transition: all 0.3s ease;
  position: relative;
}

.nav-item:hover {
  background: rgba(76, 175, 80, 0.2);
  color: #4CAF50;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(76, 175, 80, 0.3);
}

.nav-item.router-link-active {
  background: #4CAF50;
  color: white;
}

.main {
  flex: 1;
  padding: 40px 0;
}

.footer {
  background: rgba(0, 0, 0, 0.9);
  color: white;
  text-align: center;
  padding: 30px 0;
  margin-top: auto;
}

@media (max-width: 768px) {
  .header .container {
    flex-direction: column;
    align-items: center;
  }

  .nav {
    margin-top: 10px;
  }
}
</style>