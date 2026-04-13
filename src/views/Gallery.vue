<template>
  <div class="gallery">
    <div class="container">
      <h1 class="page-title">建筑画廊</h1>
      <p class="page-subtitle">欣赏我们服务器中精美的建筑作品</p>

      <div class="gallery-grid">
        <div v-for="(item, index) in galleryItems" :key="index" class="gallery-item card">
          <div class="gallery-image">
            <!-- 使用 item.image，此时它已经是构建后的正确路径 -->
            <img :src="item.image" :alt="item.title" @click="openLightbox(item)" />
          </div>
          <div class="gallery-info">
            <h3>{{ item.title }}</h3>
            <p>{{ item.description }}</p>
            <div class="gallery-meta">
              <span class="builder">{{ item.builder }}</span>
              <span class="date">{{ item.date }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 图片灯箱 -->
    <div v-if="lightboxItem" class="lightbox" @click="closeLightbox">
      <div class="lightbox-content" @click.stop>
        <img :src="lightboxItem.image" :alt="lightboxItem.title" />
        <div class="lightbox-info">
          <h3>{{ lightboxItem.title }}</h3>
          <p>{{ lightboxItem.description }}</p>
        </div>
        <button class="lightbox-close" @click="closeLightbox">×</button>
      </div>
    </div>
  </div>
</template>

<script>
// 1. 导入图片资源，让构建工具知道这些是依赖项
import imgCity1 from '../assets/gallery/2026-03-06_22.18.36.png'
import imgCity2 from '../assets/gallery/2026-03-28_22.49.55.png'
import imgCity3 from '../assets/gallery/2026-03-14_23.23.59.png'
import imgRing from '../assets/gallery/2026-03-13_17.21.06.png'

export default {
  name: 'Gallery',
  data() {
    return {
      lightboxItem: null,
      galleryItems: [
        {
          title: '现代城市',
          description: '现代化的城市建筑群，包含高楼大厦和基础设施',
          // 2. 使用导入的变量，构建时会自动替换为 dist 中的正确路径（含哈希值）
          image: imgCity1,
          builder: 'Builder2',
          date: '2026-03-10'
        },
        {
          title: '现代城市',
          description: '现代化的城市建筑群，包含高楼大厦和基础设施',
          image: imgCity2,
          builder: 'Builder2',
          date: '2026-03-10'
        },
        {
          title: '现代城市',
          description: '现代化的城市建筑群，包含高楼大厦和基础设施',
          image: imgCity3,
          builder: 'Builder2',
          date: '2026-03-10'
        },
        {
          title: 'RiNG',
          description: '位于池袋中心地段的LiveHouse,少女乐队的圣地',
          image: imgRing,
          builder: 'Builder2',
          date: '2026-03-10'
        },
      ]
    }
  },
  methods: {
    openLightbox(item) {
      this.lightboxItem = item;
      document.body.style.overflow = 'hidden';
    },
    closeLightbox() {
      this.lightboxItem = null;
      document.body.style.overflow = 'auto';
    }
  }
}
</script>

<style scoped>
.gallery {
  min-height: 100vh;
}

.page-title {
  text-align: center;
  font-size: 3rem;
  margin-bottom: 20px;
  color: #4CAF50;
  text-shadow: 0 0 10px rgba(76, 175, 80, 0.3);
}

.page-subtitle {
  text-align: center;
  font-size: 1.2rem;
  margin-bottom: 50px;
  color: #666;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 30px;
}

.gallery-item {
  overflow: hidden;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(76, 175, 80, 0.2);
}

.gallery-image {
  position: relative;
  overflow: hidden;
  height: 250px;
  cursor: pointer;
}

.gallery-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery-image:hover img {
  transform: scale(1.1);
}

.gallery-info {
  padding: 20px;
}

.gallery-info h3 {
  color: #4CAF50;
  margin-bottom: 10px;
}

.gallery-info p {
  color: #666;
  margin-bottom: 15px;
  font-size: 0.9rem;
}

.gallery-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.8rem;
  color: #999;
}

/* 灯箱样式 */
.lightbox {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: fadeIn 0.3s ease;
}

.lightbox-content {
  position: relative;
  max-width: 90%;
  max-height: 90%;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  animation: zoomIn 0.3s ease;
}

.lightbox-content img {
  width: 100%;
  height: auto;
  max-height: 70vh;
  object-fit: contain;
}

.lightbox-info {
  padding: 20px;
  background: white;
}

.lightbox-info h3 {
  color: #4CAF50;
  margin-bottom: 10px;
}

.lightbox-info p {
  color: #666;
}

.lightbox-close {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  font-size: 2rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.lightbox-close:hover {
  background: rgba(0, 0, 0, 0.8);
  transform: scale(1.1);
}

@keyframes zoomIn {
  from {
    transform: scale(0.8);
    opacity: 0;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }

  .gallery-grid {
    grid-template-columns: 1fr;
  }
}
</style>