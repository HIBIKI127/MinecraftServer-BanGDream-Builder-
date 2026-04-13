<template>
  <div class="map">
    <div class="container">
      <h1 class="page-title">服务器地图</h1>
      <p class="page-subtitle">探索我们服务器的广阔世界</p>
      
      <div class="map-container">
        <div class="map-wrapper">
          <img src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Minecraft%20server%20map%20overview%20with%20different%20biomes%20and%20structures&image_size=landscape_16_9" alt="服务器地图" class="map-image" />
          
          <!-- 地图标记点 -->
          <div class="map-marker spawn" style="top: 50%; left: 50%;" @click="showMarkerInfo('出生点', '服务器的出生点和主城')">
            <div class="marker-icon">🏠</div>
          </div>
          <div class="map-marker castle" style="top: 30%; left: 70%;" @click="showMarkerInfo('中世纪城堡', '由Builder1建造的宏伟城堡')">
            <div class="marker-icon">🏰</div>
          </div>
          <div class="map-marker city" style="top: 60%; left: 40%;" @click="showMarkerInfo('现代城市', '由Builder2建造的现代化城市')">
            <div class="marker-icon">🏙️</div>
          </div>
          <div class="map-marker shrine" style="top: 40%; left: 20%;" @click="showMarkerInfo('日式神社', '由Builder3建造的传统神社')">
            <div class="marker-icon">⛩️</div>
          </div>
          <div class="map-marker pyramid" style="top: 70%; left: 80%;" @click="showMarkerInfo('沙漠金字塔', '由Builder6建造的神秘金字塔')">
            <div class="marker-icon">🔺</div>
          </div>
        </div>
      </div>

      <!-- 地图控制 -->
      <div class="map-controls">
        <button class="btn control-btn" @click="zoomIn">放大</button>
        <button class="btn control-btn" @click="zoomOut">缩小</button>
        <button class="btn control-btn" @click="resetMap">重置</button>
      </div>

      <!-- 地图信息 -->
      <div class="map-info">
        <h3>地图信息</h3>
        <ul>
          <li>地图大小: 10000 x 10000</li>
          <li>已探索区域: 65%</li>
          <li>生物群系数量: 12</li>
          <li>玩家建造数量: 48</li>
        </ul>
      </div>

      <!-- 标记点信息弹窗 -->
      <div v-if="markerInfo" class="marker-info popup">
        <h4>{{ markerInfo.title }}</h4>
        <p>{{ markerInfo.description }}</p>
        <button class="btn close-btn" @click="closeMarkerInfo">关闭</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Map',
  data() {
    return {
      zoomLevel: 1,
      markerInfo: null
    }
  },
  methods: {
    zoomIn() {
      if (this.zoomLevel < 2) {
        this.zoomLevel += 0.2;
        this.updateMapZoom();
      }
    },
    zoomOut() {
      if (this.zoomLevel > 0.6) {
        this.zoomLevel -= 0.2;
        this.updateMapZoom();
      }
    },
    resetMap() {
      this.zoomLevel = 1;
      this.updateMapZoom();
    },
    updateMapZoom() {
      const mapWrapper = document.querySelector('.map-wrapper');
      if (mapWrapper) {
        mapWrapper.style.transform = `scale(${this.zoomLevel})`;
      }
    },
    showMarkerInfo(title, description) {
      this.markerInfo = {
        title,
        description
      };
    },
    closeMarkerInfo() {
      this.markerInfo = null;
    }
  }
}
</script>

<style scoped>
.map {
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

.map-container {
  width: 100%;
  height: 600px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  background: rgba(255, 255, 255, 0.9);
  margin-bottom: 30px;
  position: relative;
}

.map-wrapper {
  width: 100%;
  height: 100%;
  position: relative;
  transition: transform 0.3s ease;
  transform-origin: center;
}

.map-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 地图标记点 */
.map-marker {
  position: absolute;
  transform: translate(-50%, -50%);
  cursor: pointer;
  transition: transform 0.3s ease;
}

.map-marker:hover {
  transform: translate(-50%, -50%) scale(1.2);
}

.marker-icon {
  font-size: 2rem;
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
}

.map-controls {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 30px;
}

.control-btn {
  min-width: 80px;
}

.map-info {
  background: rgba(255, 255, 255, 0.9);
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(76, 175, 80, 0.2);
}

.map-info h3 {
  color: #4CAF50;
  margin-bottom: 20px;
}

.map-info ul {
  list-style: none;
  padding: 0;
}

.map-info li {
  padding: 10px 0;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
}

.map-info li:last-child {
  border-bottom: none;
}

/* 标记点信息弹窗 */
.popup {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  max-width: 400px;
  width: 90%;
  animation: fadeIn 0.3s ease;
}

.popup h4 {
  color: #4CAF50;
  margin-bottom: 15px;
}

.popup p {
  margin-bottom: 20px;
  color: #666;
}

.close-btn {
  width: 100%;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2.5rem;
  }
  
  .map-container {
    height: 400px;
  }
  
  .map-controls {
    flex-wrap: wrap;
  }
}
</style>