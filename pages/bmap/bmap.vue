<template>
  <view class="container">
    <!-- 地图 -->
    <view class="map-container" v-if="!mapError">
      <map
        id="bmap"
        :longitude="longitude"
        :latitude="latitude"
        :scale="scale"
        :markers="markers"
        :enable-satellite="enableSatellite"
        @labeltap="labeltap"
        @markertap="markertap"
        @callouttap="callouttap"
        @tap="mapBindtap"
        @error="onMapError"
        style="width: 100%; height: 100%;"
      />
    </view>

    <!-- 地图错误提示 -->
    <view class="map-error" v-if="mapError">
      <view class="error-icon">!</view>
      <view class="error-title">地图加载失败</view>
      <view class="error-message">{{ mapErrorMsg }}</view>
      <button class="retry-button" @tap="retryLoadMap">重试</button>
    </view>

    <!-- 车辆信息弹窗 -->
    <view class="popup" :class="{ show: showPopup }" @tap="hidePopup">
      <view class="popup-content" @tap.stop="stopPropagation">
        <view class="popup-handle"></view>
        <view class="popup-header">
          <text class="popup-title">{{ selectedBus ? selectedBus.name : '' }}</text>
          <view class="popup-close" @tap="hidePopup">×</view>
        </view>

        <view class="popup-body" v-if="selectedBus">
          <view class="info-row">
            <view class="info-item" style="width: 100%;">
              <text class="info-label">运动状态：</text>
              <text
                class="status-text"
                :class="selectedBus.movementStatus"
              >
                {{ selectedBus.movementStatus === 'moving' ? '运动中' : '停靠中' }}
              </text>
            </view>
          </view>

          <view class="bus-details" v-if="selectedBus.originalData">
            <view class="info-item" style="width: 100%;">
              <text class="info-label">座位数：</text>
              <text class="status-text capacity">{{ selectedBus.capacity }}座</text>
            </view>

            <view class="detail-item" v-if="selectedBus.originalData.angle !== undefined">
              <text class="detail-label">方向：</text>
              <text class="detail-value">{{ selectedBus.originalData.angle }}°</text>
            </view>

            <view class="detail-item" v-if="selectedBus.originalData.updateTime">
              <text class="detail-label">更新时间：</text>
              <text class="detail-value">{{ selectedBus.originalData.updateTime }}</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 巴士列表弹窗 -->
    <view class="bus-list-popup" :class="{ show: showBusList }" @tap="closeBusList">
      <view class="bus-list-content" @tap.stop="stopPropagation">
        <view class="popup-handle"></view>
        <view class="popup-header">
          <text class="popup-title">巴士列表</text>
          <view class="popup-close" @tap="closeBusList">×</view>
        </view>

        <view class="bus-list-body">
          <view class="bus-list-empty" v-if="!markers || markers.length === 0">
            <text>暂无可用的巴士数据</text>
          </view>

          <view class="bus-list" v-else>
            <view
              class="bus-item"
              v-for="item in sortedBusMarkers"
              :key="item.id"
              @tap="jumpToBus(item.id)"
            >
              <view class="bus-icon">
                <image src="/static/img/icon/bus.png" mode="aspectFit" />
              </view>
              <view class="bus-info">
                <view class="bus-name">{{ item.callout.content }}</view>
                <view class="bus-status">
                  <text
                    class="status-tag"
                    :class="item.movementStatus"
                  >
                    {{ item.movementStatus === 'moving' ? '运动中' : '停靠中' }}
                  </text>
                </view>
              </view>
              <view class="bus-arrow">›</view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 底部工具条 -->
    <view class="bottom-toolbar">
      <view class="toolbar-button search-button" @tap="startSearch">
        <view class="button-icon search-icon"></view>
        <text>查巴士</text>
      </view>
      <view class="toolbar-button menu-button" @tap="toggleMenu">
        <view class="button-icon">
          <view class="menu-icon"></view>
        </view>
        <text>菜单</text>
      </view>
    </view>

    <!-- 反馈按钮 -->
    <view class="feedback-button" @tap="showQrCode">
      <view class="feedback-icon">!</view>
      <text class="feedback-text">反馈</text>
    </view>

    <!-- 反馈弹窗 -->
    <view class="qrcode-popup" :class="{ show: _showQrCode }" @tap="hideQrCode">
      <view class="qrcode-content feedback-content" @tap.stop="stopPropagation">
        <view class="popup-header">
          <text class="popup-title">反馈方式</text>
          <view class="popup-close" @tap="hideQrCode">×</view>
        </view>
        <view class="feedback-body">
          <view class="feedback-section">
            <view class="feedback-section-title">方式一：扫描二维码</view>
            <view class="feedback-section-content">
              <image class="qrcode-image" src="/static/img/qrcode/qrcode.png" mode="aspectFit" />
              <text class="qrcode-tip">长按二维码可保存，扫描后跳转到飞书表格</text>
            </view>
          </view>
          <view class="feedback-section">
            <view class="feedback-section-title">方式二：微信原生反馈功能</view>
            <view class="feedback-section-content">
              <view class="wechat-feedback-guide">
                <text class="feedback-tip">1. 点击小程序右上角「...」</text>
                <text class="feedback-tip">2. 选择「反馈」或「建议」</text>
                <text class="feedback-tip">3. 填写您的反馈内容</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 菜单面板 -->
    <view class="menu-panel" :class="{ open: isMenuOpen }">
      <view class="menu-overlay" @tap="toggleMenu"></view>
      <view class="menu-content">
        <view class="menu-header">
          <text class="menu-title">功能菜单</text>
          <view class="menu-close" @tap="toggleMenu">×</view>
        </view>
        <view class="menu-list">
          <view class="menu-item" @tap="toggleSatellite">
            <view class="menu-item-icon satellite-icon"></view>
            <text>{{ mapLabel }}</text>
          </view>
          <view class="menu-item" @tap="queryRoute">
            <view class="menu-item-icon route-icon">
              <view class="route-arrow-head"></view>
            </view>
            <text>查询路线</text>
          </view>
          <view class="menu-item" @tap="coLinks">
            <view class="menu-item-icon poi-icon"></view>
            <text>友情链接</text>
          </view>
        </view>
      </view>
    </view>

    <!-- WebView -->
    <view class="webview-container" :class="{ show: showWebView }">
      <view class="webview-header">
        <view class="webview-back" @tap="hideWebView">返回</view>
        <text class="webview-title">{{ webViewTitle }}</text>
        <view class="webview-placeholder"></view>
      </view>
      <web-view v-if="showWebView" :src="webViewUrl" @error="onWebViewError" />
    </view>

    <!-- 联系方式弹窗 -->
    <view class="popup" :class="{ show: showContact }" @tap="hideContactInfo">
      <view class="popup-content" @tap.stop="stopPropagation">
        <view class="popup-handle"></view>
        <view class="popup-header">
          <text class="popup-title">{{ contactInfo.name }}</text>
          <view class="popup-close" @tap="hideContactInfo">×</view>
        </view>
        <view class="popup-body">
          <view class="contact-info">
            <view class="info-row">
              <view class="info-item" style="width: 100%;">
                <text class="info-label">电话：</text>
                <text class="status-text capacity" @tap="callPhone">{{ contactInfo.phone }}</text>
              </view>
            </view>
            <view class="contact-divider"></view>
            <view class="info-row">
              <view class="info-item" style="width: 100%;">
                <text class="info-label">微信：</text>
                <text class="status-text capacity" @tap="copyWechat">{{ contactInfo.wechat }}</text>
              </view>
            </view>
            <view class="info-tip">点击蓝色标签可复制对应内容</view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import api from '@/utils/geo-api.js'

const BUS_IMEI_LIST = [
  "868755133361683",
  "868755133360420",
  "868755133356980",
  "868755133365445",
  "868755133364588",
  "868755133362327"
]

const BUS_CAPACITY_MAP = {
  1: 13,
  2: 13,
  3: 13,
  4: 13,
  5: 23,
  6: 23
}

export default {
  data() {
    return {
      latitude: api.DEFAULT_MAP_CONFIG.latitude,
      longitude: api.DEFAULT_MAP_CONFIG.longitude,
      markers: [],
      isMenuOpen: false,
      showPopup: false,
      selectedBus: null,
      scale: api.DEFAULT_MAP_CONFIG.scale,
      enableSatellite: api.DEFAULT_MAP_CONFIG.enableSatellite,
      mapLabel: api.DEFAULT_MAP_CONFIG.enableSatellite ? '普通地图' : '卫星地图',
      showBusList: false,
      mapError: false,
      mapErrorMsg: '',
      _showQrCode: false,
      showWebView: false,
      webViewUrl: '',
      webViewTitle: '反馈',
      showContact: false,
      contactInfo: {
        name: '风车闲置当铺（万能回收）',
        phone: '17774103500',
        wechat: 'fengchetaoshe'
      },
      starMarker: {
        id: 999,
        latitude: 27.914005376308882,
        longitude: 120.68396144011069
      }
    }
  },
  computed: {
    sortedBusMarkers() {
      return [...this.markers].sort((a, b) => {
        const imeiA = a.originalData?.imei || ''
        const imeiB = b.originalData?.imei || ''
        const indexA = BUS_IMEI_LIST.indexOf(imeiA)
        const indexB = BUS_IMEI_LIST.indexOf(imeiB)
        if (indexA >= 0 && indexB >= 0) return indexA - indexB
        if (indexA >= 0) return -1
        if (indexB >= 0) return 1
        const busNumberA = parseInt(a.callout.content.replace(/[^0-9]/g, ''))
        const busNumberB = parseInt(b.callout.content.replace(/[^0-9]/g, ''))
        return busNumberA - busNumberB
      })
    }
  },
  onTabItemTap(item) {
	wx.vibrateShort({
		type: 'light', // 可选值：light、medium、heavy（部分安卓机型可能无效）
	});
  },
  onLoad() {
    uni.showLoading({ title: '正在加载...', mask: true })
    this.setupErrorHandling()
    this.addStarMarker()
    this.startBusLocationUpdate()
    uni.hideLoading()
  },
  methods: {
    setupErrorHandling() {
      // #ifdef APP-PLUS
      plus.globalEvent.addEventListener('unhandledrejection', (e) => {
        console.error('未处理的Promise错误:', e.reason)
      })
      // #endif
    },
    correctCoordinate(coordinate) {
      const LATITUDE_OFFSET = 0.002454621903121
      const LONGITUDE_OFFSET = 0.01053078776087
      return {
        latitude: parseFloat(coordinate.latitude) + LATITUDE_OFFSET,
        longitude: parseFloat(coordinate.longitude) + LONGITUDE_OFFSET
      }
    },
    getMovementStatus(bus) {
      return (bus.speed > 0 || bus.status === 1 || bus.status === 4) ? 'moving' : 'stopped'
    },
    async updateBusLocations() {
      try {
        const locations = await api.getBusLocations()
        if (!locations || locations.length === 0) return

        const starMarker = {
          id: 999,
          latitude: this.starMarker.latitude,
          longitude: this.starMarker.longitude,
          width: 25,
          height: 25,
          iconPath: '/static/img/icon/star.png',
          zIndex: 999,
          anchor: { x: 0.5, y: 0.5 },
          alpha: 0.8,
          callout: {
            content: ' 风车闲置当铺 ',
            color: '#1890ff',
            fontSize: 12,
            borderWidth: 1,
            borderRadius: 6,
            borderColor: '#1890ff',
            bgColor: '#fff',
            padding: 3,
            display: 'ALWAYS',
            textAlign: 'center'
          }
        }

        const busMarkers = locations.map((bus, index) => {
          if (!bus.lat || !bus.lon) return null
          const corrected = this.correctCoordinate({ latitude: bus.lat, longitude: bus.lon })
          const imeiIndex = BUS_IMEI_LIST.indexOf(bus.imei)
          const busNumber = imeiIndex !== -1 ? imeiIndex + 1 : index + 1
          const isBig = bus.imei === BUS_IMEI_LIST[4] || bus.imei === BUS_IMEI_LIST[5]
          const iconSize = isBig ? 35 : 25
          const status = this.getMovementStatus(bus)
          return {
            id: index + 1,
            latitude: corrected.latitude,
            longitude: corrected.longitude,
            width: iconSize,
            height: iconSize,
            iconPath: '/static/img/icon/bus.png',
            movementStatus: status,
            originalData: bus,
            rotate: bus.angle || 0,
            capacity: BUS_CAPACITY_MAP[busNumber] || '未知',
            callout: {
              content: ` 巴士${busNumber}号 `,
              color: status === 'moving' ? '#faad14' : '#52c41a',
              fontSize: 12,
              borderWidth: 1,
              borderRadius: 6,
              borderColor: status === 'moving' ? '#faad14' : '#52c41a',
              bgColor: '#fff',
              padding: 3,
              display: 'ALWAYS',
              textAlign: 'center'
            }
          }
        }).filter(Boolean)

        this.markers = [starMarker, ...busMarkers]
      } catch (e) {
        console.error('更新巴士位置失败:', e)
      }
    },
    startBusLocationUpdate() {
      this.updateBusLocations()
      setInterval(() => this.updateBusLocations(), 1000)
    },
    startSearch() {
      if (!this.markers || this.markers.length === 0) {
        uni.showToast({ title: '没有可用的巴士数据', icon: 'none' })
        return
      }
      this.showBusList = true
    },
    jumpToBus(id) {
      const bus = this.markers.find(m => m.id === id)
      if (!bus) return
      this.latitude = bus.latitude.toString()
      this.longitude = bus.longitude.toString()
      this.scale = 18
      this.showBusList = false
      this.selectedBus = {
        name: bus.callout.content,
        movementStatus: bus.movementStatus,
        originalData: bus.originalData,
        capacity: bus.capacity
      }
      this.showPopup = true
    },
    closeBusList() {
      this.showBusList = false
    },
    mapBindtap(e) {
      const { latitude, longitude } = e.detail
      this.latitude_a = (latitude - 0.002459621903121).toString()
      this.longitude_a = (longitude - 0.01063078776087).toString()
    },
    markertap(e) {
      const marker = this.markers.find(m => m.id === e.markerId)
      if (!marker) return
      if (marker.id === 999) {
        this.showContact = true
        return
      }
      this.latitude = marker.latitude.toString()
      this.longitude = marker.longitude.toString()
      this.scale = 18
      this.selectedBus = {
        name: marker.callout.content,
        movementStatus: marker.movementStatus,
        originalData: marker.originalData,
        capacity: marker.capacity
      }
      this.showPopup = true
    },
    callouttap(e) {
      this.markertap(e)
    },
    labeltap(e) {
      this.markertap(e)
    },
    hidePopup() {
      this.showPopup = false
    },
    stopPropagation() {},
    toggleMenu() {
      this.isMenuOpen = !this.isMenuOpen
    },
    toggleSatellite() {
      this.enableSatellite = !this.enableSatellite
      this.mapLabel = this.enableSatellite ? '普通地图' : '卫星地图'
      this.isMenuOpen = false
      uni.showToast({
        title: this.enableSatellite ? '已切换到卫星地图' : '已切换到普通地图',
        icon: 'none'
      })
    },
    queryRoute() {
      uni.showToast({ title: '路线查询功能开发中', icon: 'none' })
    },
    coLinks() {
      // 跳转到友情链接
    },
    onMapError(e) {
      console.error('地图加载错误:', e)
      this.mapError = true
      this.mapErrorMsg = e.detail?.errMsg || '地图组件初始化失败，请重试'
    },
    retryLoadMap() {
      this.mapError = false
      this.mapErrorMsg = ''
      setTimeout(() => {
        // 重新初始化地图
      }, 1000)
    },
    showQrCode() {
      this._showQrCode = true
    },
    hideQrCode() {
      this._showQrCode = false
    },
    showWebView() {
      this.showWebView = true
    },
    hideWebView() {
      this.showWebView = false
    },
    onWebViewError() {
      uni.showToast({ title: '网页加载失败', icon: 'none' })
      this.hideWebView()
    },
    addStarMarker() {
      // 已在 updateBusLocations 中添加
    },
    showContactInfo() {
      this.showContact = true
    },
    hideContactInfo() {
      this.showContact = false
    },
    callPhone() {
      uni.setClipboardData({
        data: this.contactInfo.phone,
        success: () => uni.showToast({ title: '电话号码已复制', icon: 'success' })
      })
    },
    copyWechat() {
      uni.setClipboardData({
        data: this.contactInfo.wechat,
        success: () => uni.showToast({ title: '微信号已复制', icon: 'success' })
      })
    }
  }
}
</script>

<style>
	page {
	  height: 100%;
	  width: 100%;
	  display: flex;
	  flex-direction: column;
	}
	
	bmap {
	  width: 100%;
	  height: 100%;
	  flex: 1;
	}
	
	.container {
	  padding: 20rpx;
	  display: flex;
	  flex-direction: column;
	  gap: 20rpx;
	}
	
	.button-container {
	  display: flex;
	  align-items: center;
	  padding: 20rpx;
	  gap: 20rpx;
	}
	
	.main-buttons {
	  flex: 1;
	  display: flex;
	  gap: 20rpx;
	}
	
	.custom-btn {
	  flex: 1;
	  height: 80rpx !important;
	  line-height: 80rpx !important;
	  margin: 0 !important;
	  font-size: 32rpx;
	  border-radius: 10rpx;
	}
	
	.bottom-nav {
	  position: fixed;
	  bottom: 20px;
	  left: 0;
	  right: 0;
	  display: flex;
	  justify-content: center;
	  z-index: 100;
	}
	
	.nav-btn {
	  margin: 0 5px;
	  padding: 0 12px;
	  height: 40px;
	  line-height: 40px;
	  font-size: 14px;
	  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
	}
	
	.map-btn {
	  background-color: #fff;
	  color: #1890ff;
	  border: 1px solid #1890ff;
	}
	
	.search-btn {
	  background: #1aad19 !important;
	}
	
	.route-btn {
	  background: #2b80ff !important;
	}
	
	.menu-btn {
	  position: fixed;
	  right: 20px;
	  bottom: 80px;
	  width: 50px;
	  height: 50px;
	  border-radius: 50%;
	  background-color: #1890ff;
	  color: white;
	  display: flex;
	  align-items: center;
	  justify-content: center;
	  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
	  z-index: 100;
	}
	
	.menu-icon {
	  position: relative;
	  width: 14px;
	  height: 2px;
	  background: #1890ff;
	}
	
	.menu-icon:before,
	.menu-icon:after {
	  content: '';
	  width: 14px;
	  height: 2px;
	  background: #1890ff;
	  position: absolute;
	  left: 0;
	}
	
	.menu-icon:before {
	  top: -5px;
	}
	
	.menu-icon:after {
	  bottom: -5px;
	}
	
	.menu-icon.open {
	  background: transparent !important;
	}
	
	.menu-icon.open::before {
	  transform: rotate(45deg) translate(6rpx, 6rpx);
	  top: 0;
	}
	
	.menu-icon.open::after {
	  transform: rotate(-45deg) translate(6rpx, -6rpx);
	  bottom: 0;
	}
	
	.map-container {
	  width: 100%;
	  height: 100%;
	  position: absolute;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	}
	
	.map-container map {
	  width: 100%;
	  height: 100%;
	  border-radius: 12rpx;
	}
	
	.location-info {
	  background: #f8f8f8;
	  padding: 20rpx;
	  border-radius: 12rpx;
	  margin: 20rpx;
	}
	
	.info-row {
	  display: flex;
	  flex-direction: column;
	  gap: 8px;
	  margin-bottom: 20px;
	}
	
	.info-row:last-child {
	  margin-bottom: 0;
	}
	
	.info-item {
	  display: flex;
	  align-items: center;
	  margin-bottom: 8px;
	}
	
	.info-item:last-child {
	  border-bottom: none;
	}
	
	.label {
	  color: #666;
	  width: 120rpx;
	  font-weight: bold;
	}
	
	.value {
	  color: #333;
	  flex: 1;
	}
	
	.info-label {
	  font-size: 14px;
	  color: #666;
	  margin-right: 5px;
	}
	
	.status-text {
	  padding: 2px 8px;
	  border-radius: 10px;
	  font-size: 14px;
	  color: #fff;
	  line-height: 1.2;
	  display: inline-block;
	}
	
	.status-text.moving {
	  background-color: #faad14;  /* 橙色，表示运动中 */
	}
	
	.status-text.stopped {
	  background-color: #52c41a;  /* 绿色，表示停靠中 */
	}
	
	.status-text.capacity {
	  background-color: #1890ff;  /* 蓝色，表示核载人数 */
	  cursor: pointer;
	}
	
	/* 点击效果 */
	.status-text.capacity:active {
	  opacity: 0.8;
	}
	
	/* 保留但不使用的拥挤程度样式 - 保持布局不变 */
	.crowd-text {
	  display: none;
	  padding: 2px 8px;
	  border-radius: 10px;
	  font-size: 14px;
	  color: #fff;
	  line-height: 1.2;
	  display: inline-block;
	}
	
	.crowd-text.free {
	  display: none;
	  background-color: #1890ff;
	}
	
	.crowd-text.normal {
	  display: none;
	  background-color: #1890ff;
	}
	
	.crowd-text.crowded {
	  display: none;
	  background-color: #1890ff;
	}
	
	/* 保留但不使用的标签样式 - 保持布局不变 */
	.crowd-tag {
	  display: none;
	  margin-left: 5px;
	  padding: 0 5px;
	  font-size: 12px;
	  border-radius: 4px;
	  color: #fff;
	}
	
	.crowd-tag.free {
	  display: none;
	  background-color: #1890ff;
	}
	
	.crowd-tag.normal {
	  display: none;
	  background-color: #1890ff;
	}
	
	.crowd-tag.crowded {
	  display: none;
	  background-color: #1890ff;
	}
	
	.bus-details {
	  margin-top: 10px;
	  padding-top: 10px;
	  border-top: 1px dashed #eee;
	}
	
	.detail-item {
	  display: flex;
	  margin-bottom: 5px;
	  font-size: 12px;
	}
	
	.detail-label {
	  color: #666;
	  width: 80px;
	}
	
	.detail-value {
	  color: #333;
	  flex: 1;
	}
	
	.popup-handle {
	  width: 40px;
	  height: 5px;
	  background-color: #e0e0e0;
	  border-radius: 3px;
	  margin: 10px auto;
	}
	
	/* 底部工具条 */
	.bottom-toolbar {
	  position: fixed;
	  bottom: 30px;
	  left: 50%;
	  transform: translateX(-50%);
	  display: flex;
	  background-color: #fff;
	  border-radius: 50px;
	  padding: 8px 16px;
	  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
	  z-index: 100;
	}
	
	.toolbar-button {
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  padding: 0 15px;
	}
	
	.toolbar-button text {
	  font-size: 12px;
	  margin-top: 4px;
	  color: #333;
	}
	
	.button-icon {
	  width: 24px;
	  height: 24px;
	  border-radius: 50%;
	  background-color: #f0f0f0;
	  display: flex;
	  align-items: center;
	  justify-content: center;
	  position: relative;
	}
	
	.search-icon:before {
	  content: '';
	  width: 12px;
	  height: 12px;
	  border: 2px solid #1890ff;
	  border-radius: 50%;
	  position: relative;
	}
	
	.search-icon:after {
	  content: '';
	  width: 6px;
	  height: 2px;
	  background: #1890ff;
	  position: absolute;
	  transform: rotate(45deg);
	  margin-top: 10px;
	  margin-left: 10px;
	}
	
	.menu-icon:before,
	.menu-icon:after {
	  content: '';
	  width: 14px;
	  height: 2px;
	  background: #1890ff;
	  position: absolute;
	}
	
	.menu-icon {
	  position: relative;
	}
	
	.menu-icon:before {
	  top: -4px;
	}
	
	.menu-icon:after {
	  bottom: -4px;
	}
	
	/* 菜单面板 */
	.menu-panel {
	  position: fixed;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  z-index: 1000;
	  pointer-events: none;
	}
	
	.menu-panel.open {
	  pointer-events: all;
	}
	
	.menu-overlay {
	  position: absolute;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  background-color: rgba(0, 0, 0, 0.5);
	  opacity: 0;
	  transition: opacity 0.3s ease;
	}
	
	.menu-panel.open .menu-overlay {
	  opacity: 1;
	}
	
	.menu-content {
	  position: absolute;
	  bottom: 0;
	  left: 0;
	  right: 0;
	  background-color: #fff;
	  border-radius: 20px 20px 0 0;
	  transform: translateY(100%);
	  transition: transform 0.3s ease;
	  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
	}
	
	.menu-panel.open .menu-content {
	  transform: translateY(0);
	}
	
	.menu-header {
	  display: flex;
	  justify-content: space-between;
	  align-items: center;
	  padding: 15px 20px;
	  border-bottom: 1px solid #f0f0f0;
	}
	
	.menu-title {
	  font-size: 16px;
	  font-weight: bold;
	  color: #333;
	}
	
	.menu-close {
	  font-size: 22px;
	  color: #999;
	  line-height: 22px;
	}
	
	.menu-list {
	  padding: 10px 0 30px;
	}
	
	.menu-item {
	  display: flex;
	  align-items: center;
	  padding: 15px 20px;
	}
	
	.menu-item-icon {
	  width: 36px;
	  height: 36px;
	  border-radius: 50%;
	  background-color: #f5f5f5;
	  margin-right: 15px;
	  display: flex;
	  align-items: center;
	  justify-content: center;
	}
	
	.satellite-icon:before {
	  content: '';
	  width: 16px;
	  height: 16px;
	  border: 2px solid #1890ff;
	  border-radius: 50%;
	}
	
	.satellite-icon:after {
	  content: '';
	  width: 8px;
	  height: 8px;
	  background: #1890ff;
	  border-radius: 50%;
	  position: absolute;
	}
	
	.route-icon {
	  position: relative;
	  overflow: visible;
	}
	
	/* 创建曲折路径的第一段水平线 */
	.route-icon:before {
	  content: '';
	  position: absolute;
	  width: 9px; 
	  height: 2px;
	  background: #1890ff;
	  left: 9px;
	  top: 22px;
	}
	
	.route-icon:after {
	  content: '';
	  position: absolute;
	  width: 2px;
	  height: 9px;
	  background: #1890ff;
	  left: 16px;
	  top: 15px;
	}
	
	.route-arrow-head {
	  position: absolute;
	  width: 8px;
	  height: 2px;
	  background: #1890ff;
	  right: 10px;
	  top: 15px;
	}
	
	.route-arrow-head:after {
	  content: '';
	  position: absolute;
	  width: 5px;
	  height: 5px;
	  border-top: 2px solid #1890ff;
	  border-right: 2px solid #1890ff;
	  right: -2px;
	  top: -3px;
	  transform: rotate(45deg);
	}
	
	.poi-icon:before {
	  content: '';
	  width: 16px;
	  height: 16px;
	  border: 2px solid #1890ff;
	  border-radius: 3px;
	  position: absolute;
	}
	
	.poi-icon:after {
	  content: '';
	  width: 2px;
	  height: 6px;
	  background: #1890ff;
	  position: absolute;
	  margin-top: 4px;
	  box-shadow: 4px -4px 0 #1890ff, 8px 0 0 #1890ff, 12px -2px 0 #1890ff;
	}
	
	/* 巴士列表弹窗 */
	.bus-list-popup {
	  position: fixed;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  background-color: rgba(0, 0, 0, 0.5);
	  display: flex;
	  align-items: flex-end;
	  justify-content: center;
	  opacity: 0;
	  pointer-events: none;
	  transition: opacity 0.3s ease;
	  z-index: 1000;
	}
	
	.bus-list-popup.show {
	  opacity: 1;
	  pointer-events: auto;
	}
	
	.bus-list-content {
	  width: 100%;
	  max-width: 100%;
	  background-color: #fff;
	  border-radius: 20px 20px 0 0;
	  overflow: hidden;
	  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.2);
	  transform: translateY(100%);
	  transition: transform 0.3s ease;
	  max-height: 70vh;
	  display: flex;
	  flex-direction: column;
	}
	
	.bus-list-popup.show .bus-list-content {
	  transform: translateY(0);
	}
	
	.bus-list-body {
	  padding: 0 15px 15px;
	  overflow-y: auto;
	  flex: 1;
	}
	
	.bus-list-empty {
	  padding: 30px 0;
	  text-align: center;
	  color: #999;
	}
	
	.bus-list {
	  padding: 10px 0;
	}
	
	.bus-item {
	  display: flex;
	  align-items: center;
	  padding: 12px 0;
	  border-bottom: 1px solid #f0f0f0;
	}
	
	.bus-item:last-child {
	  border-bottom: none;
	}
	
	.bus-icon {
	  width: 40px;
	  height: 40px;
	  margin-right: 15px;
	  display: flex;
	  align-items: center;
	  justify-content: center;
	}
	
	.bus-icon image {
	  width: 30px;
	  height: 30px;
	}
	
	.bus-info {
	  flex: 1;
	}
	
	.bus-name {
	  font-size: 16px;
	  font-weight: 500;
	  color: #333;
	  margin-bottom: 5px;
	}
	
	.bus-status {
	  display: flex;
	  gap: 8px;
	}
	
	.status-tag, .crowd-tag {
	  font-size: 12px;
	  padding: 2px 6px;
	  border-radius: 10px;
	  color: #fff;
	  line-height: 1.2;
	  display: inline-block;
	}
	
	.status-tag.moving {
	  background-color: #faad14;  /* 橙色，表示运动中 */
	}
	
	.status-tag.stopped {
	  background-color: #52c41a;  /* 绿色，表示停靠中 */
	}
	
	.bus-arrow {
	  margin-left: 10px;
	  font-size: 24px;
	  color: #ccc;
	  line-height: 1;
	}
	
	/* 弹窗样式 */
	.popup {
	  position: fixed;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  background-color: rgba(0, 0, 0, 0.5);
	  display: flex;
	  align-items: flex-end;
	  justify-content: center;
	  opacity: 0;
	  pointer-events: none;
	  transition: opacity 0.3s ease;
	  z-index: 1000;
	}
	
	.popup.show {
	  opacity: 1;
	  pointer-events: auto;
	}
	
	.popup-content {
	  width: 100%;
	  max-width: 100%;
	  background-color: #fff;
	  border-radius: 20px 20px 0 0;
	  overflow: hidden;
	  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.2);
	  transform: translateY(100%);
	  transition: transform 0.3s ease;
	}
	
	.popup.show .popup-content {
	  transform: translateY(0);
	}
	
	.popup-header {
	  display: flex;
	  justify-content: space-between;
	  align-items: center;
	  padding: 15px;
	  border-bottom: 1px solid #eee;
	}
	
	.popup-title {
	  font-size: 16px;
	  font-weight: bold;
	}
	
	.popup-close {
	  font-size: 20px;
	  color: #999;
	  cursor: pointer;
	}
	
	.popup-body {
	  padding: 15px;
	}
	
	.map-error {
	  position: absolute;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  display: flex;
	  flex-direction: column;
	  justify-content: center;
	  align-items: center;
	  background-color: #f8f8f8;
	  padding: 20px;
	  z-index: 50;
	}
	
	.error-icon {
	  width: 60px;
	  height: 60px;
	  background-color: #ff4d4f;
	  color: white;
	  font-size: 40px;
	  font-weight: bold;
	  border-radius: 50%;
	  display: flex;
	  justify-content: center;
	  align-items: center;
	  margin-bottom: 20px;
	}
	
	.error-title {
	  font-size: 18px;
	  font-weight: bold;
	  margin-bottom: 10px;
	}
	
	.error-message {
	  font-size: 14px;
	  color: #666;
	  text-align: center;
	  margin-bottom: 20px;
	}
	
	.retry-button {
	  background-color: #1890ff;
	  color: white;
	  border: none;
	  padding: 8px 20px;
	  border-radius: 4px;
	}
	
	/* 反馈按钮 */
	.feedback-button {
	  position: fixed;
	  top: 100px;
	  right: 20px;
	  min-width: 40px;
	  height: 40px;
	  border-radius: 20px;
	  background-color: #fff;
	  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
	  display: flex;
	  align-items: center;
	  justify-content: center;
	  z-index: 100;
	  padding: 0 12px;
	}
	
	.feedback-icon {
	  color: #1890ff;
	  font-size: 20px;
	  font-weight: bold;
	  margin-right: 4px;
	}
	
	.feedback-text {
	  color: #1890ff;
	  font-size: 14px;
	  display: inline-block;
	  margin-left: 2px;
	}
	
	/* 二维码弹窗 */
	.qrcode-popup {
	  position: fixed;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  background-color: rgba(0, 0, 0, 0.5);
	  display: flex;
	  align-items: center;
	  justify-content: center;
	  opacity: 0;
	  pointer-events: none;
	  transition: opacity 0.3s ease;
	  z-index: 1000;
	}
	
	.qrcode-popup.show {
	  opacity: 1;
	  pointer-events: auto;
	}
	
	.qrcode-content {
	  width: 80%;
	  max-width: 300px;
	  background-color: #fff;
	  border-radius: 12px;
	  overflow: hidden;
	  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
	}
	
	.qrcode-body {
	  padding: 20px;
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	}
	
	.qrcode-image {
	  width: 200px;
	  height: 200px;
	  margin-bottom: 15px;
	}
	
	.qrcode-tip {
	  font-size: 14px;
	  color: #666;
	  text-align: center;
	}
	
	/* 反馈弹窗样式 */
	.feedback-content {
	  width: 90%;
	  max-width: 350px;
	  max-height: 80vh;
	  overflow-y: auto;
	}
	
	.feedback-body {
	  padding: 15px;
	}
	
	.feedback-section {
	  margin-bottom: 20px;
	  padding-bottom: 15px;
	  border-bottom: 1px solid #eee;
	}
	
	.feedback-section:last-child {
	  border-bottom: none;
	  margin-bottom: 0;
	  padding-bottom: 0;
	}
	
	.feedback-section-title {
	  font-size: 16px;
	  font-weight: bold;
	  margin-bottom: 12px;
	  color: #333;
	}
	
	.feedback-section-content {
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	}
	
	.feedback-link-btn {
	  background-color: #1890ff;
	  color: white;
	  width: 80%;
	  height: 40px;
	  line-height: 40px;
	  font-size: 16px;
	  margin: 10px 0;
	  border-radius: 20px;
	}
	
	.feedback-tip {
	  font-size: 14px;
	  color: #666;
	  text-align: center;
	  margin: 5px 0;
	  line-height: 1.5;
	}
	
	.wechat-feedback-guide {
	  display: flex;
	  flex-direction: column;
	  width: 100%;
	  padding: 10px;
	  background-color: #f8f8f8;
	  border-radius: 8px;
	}
	
	.qrcode-image {
	  width: 180px;
	  height: 180px;
	  margin-bottom: 10px;
	}
	
	/* WebView样式 */
	.webview-container {
	  position: fixed;
	  top: 0;
	  left: 0;
	  right: 0;
	  bottom: 0;
	  background-color: #fff;
	  z-index: 2000;
	  display: flex;
	  flex-direction: column;
	  transform: translateX(100%);
	  transition: transform 0.3s ease;
	}
	
	.webview-container.show {
	  transform: translateX(0);
	}
	
	.webview-header {
	  display: flex;
	  align-items: center;
	  justify-content: space-between;
	  padding: 10px 15px;
	  background-color: #fff;
	  border-bottom: 1px solid #eee;
	  height: 44px;
	}
	
	.webview-back {
	  font-size: 16px;
	  color: #1890ff;
	  padding: 5px 10px;
	}
	
	.webview-title {
	  font-size: 16px;
	  font-weight: bold;
	  flex: 1;
	  text-align: center;
	  white-space: nowrap;
	  overflow: hidden;
	  text-overflow: ellipsis;
	}
	
	.webview-placeholder {
	  width: 50px;
	}
	
	web-view {
	  flex: 1;
	}
	
	/* 联系方式样式 */
	.contact-info {
	  padding: 10px 0;
	}
	
	.contact-item {
	  display: flex;
	  align-items: center;
	  margin-bottom: 15px;
	  padding-bottom: 10px;
	  border-bottom: 1px solid #f0f0f0;
	}
	
	.contact-item:last-child {
	  margin-bottom: 0;
	  padding-bottom: 0;
	  border-bottom: none;
	}
	
	.contact-label {
	  width: 60px;
	  color: #666;
	  font-size: 14px;
	}
	
	.contact-value {
	  flex: 1;
	  color: #333;
	  font-size: 16px;
	  font-weight: 500;
	}
	
	.contact-action-btn {
	  width: 60px;
	  height: 30px;
	  line-height: 30px;
	  font-size: 14px;
	  padding: 0;
	  margin: 0;
	  background-color: #1890ff;
	  color: white;
	  border-radius: 15px;
	}
	
	/* 星星闪烁样式 */
	@keyframes star-pulse {
	  0% {
	    transform: scale(1);
	    filter: drop-shadow(0 0 5px rgba(255, 255, 0, 0.8));
	  }
	  50% {
	    transform: scale(1.3);
	    filter: drop-shadow(0 0 10px rgba(255, 215, 0, 1));
	  }
	  100% {
	    transform: scale(1);
	    filter: drop-shadow(0 0 5px rgba(255, 255, 0, 0.8));
	  }
	}
	
	/* 联系方式弹窗标题样式 */
	.popup-title.shop-name {
	  font-size: 18px;
	  color: #1890ff;
	  font-weight: bold;
	}
	
	/* 联系方式提示文本 */
	.info-tip {
	  font-size: 12px;
	  color: #999;
	  text-align: center;
	  margin-top: 15px;
	}
	
	/* 联系方式分隔线 */
	.contact-divider {
	  height: 1px;
	  background-color: #f0f0f0;
	  margin: 10px 0;
	  width: 100%;
	}
</style>