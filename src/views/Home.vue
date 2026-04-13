<template>
  <div class="home">
    <!-- 英雄区域 -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">欢迎来到 BanGDream!Builder! 服务器</h1>
        <p class="hero-subtitle">探索我们精心建造的游戏世界，与朋友一起创造奇迹</p>
        <div class="hero-buttons">
          <a href="/gallery" class="btn">查看画廊</a>
          <a href="/map" class="btn">浏览地图</a>
        </div>
      </div>
    </section>

    <!-- 服务器信息 -->
    <section class="server-info">
      <div class="container">
        <h2 class="section-title">服务器信息</h2>
        <div class="info-cards">
          <div class="card info-card">
            <h3>服务器地址</h3>
            <p>-----</p>
          </div>
          <div class="card info-card">
            <h3>游戏版本</h3>
            <p>1.20.1-fabric</p>
          </div>
          <div class="card info-card">
            <h3>在线人数</h3>
            <p>{{ onlinePlayers }} / 100</p>
          </div>
          <div class="card info-card">
            <h3>服务器状态</h3>
            <p :class="serverStatusClass">{{ serverStatus }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 特色内容 -->
    <section class="features">
      <div class="container">
        <h2 class="section-title">服务器特色</h2>
        <div class="feature-cards">
          <div class="card feature-card">
            <div class="feature-icon">🏰</div>
            <h3>精美建筑</h3>
            <p>由专业建筑团队打造的各种风格建筑，从现代都市到中世纪城堡</p>
          </div>
          <div class="card feature-card">
            <div class="feature-icon">🌍</div>
            <h3>广阔地图</h3>
            <p>超过10000x10000的地图面积，包含各种地形和生物群系</p>
          </div>
          <div class="card feature-card">
            <div class="feature-icon">👥</div>
            <h3>友好社区</h3>
            <p>活跃的玩家社区，定期举办活动和比赛</p>
          </div>
          <div class="card feature-card">
            <div class="feature-icon">⚡</div>
            <h3>高性能服务器</h3>
            <p>专业服务器硬件，确保流畅的游戏体验</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      onlinePlayers: null,
      serverStatus: '在线',
      serverStatusClass: 'status-online'
    }
  }
}
</script>

<style scoped>
.home {
  min-height: 100vh;
}

.hero {
  height: 80vh;
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/src/assets/home/401dd081a8e72ef76f11dcb335eccf42.jpg');
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: white;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at center, transparent 0%, rgba(0, 0, 0, 0.5) 100%);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  padding: 0 20px;
  animation: fadeIn 1s ease-out;
}

.hero-title {
  font-size: 3.5rem;
  margin-bottom: 20px;
  text-shadow: 0 0 20px rgba(76, 175, 80, 0.5);
  color: #4CAF50;
}

.hero-subtitle {
  font-size: 1.5rem;
  margin-bottom: 40px;
  opacity: 0.9;
}

.hero-buttons {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.server-info {
  padding: 80px 0;
  background: rgba(255, 255, 255, 0.05);
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 50px;
  color: #4CAF50;
  text-shadow: 0 0 10px rgba(76, 175, 80, 0.3);
}

.info-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.info-card {
  padding: 30px;
  text-align: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(76, 175, 80, 0.2);
}

.info-card h3 {
  color: #4CAF50;
  margin-bottom: 15px;
}

.status-online {
  color: #4CAF50;
  font-weight: bold;
}

.features {
  padding: 80px 0;
}

.feature-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.feature-card {
  padding: 40px;
  text-align: center;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(76, 175, 80, 0.2);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 20px;
}

.feature-card h3 {
  color: #4CAF50;
  margin-bottom: 15px;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.2rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
}
</style>