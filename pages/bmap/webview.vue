<template>
  <view class="webview-container">
    <web-view :src="url" @error="onWebviewError"></web-view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      url: '',
      title: '反馈'
    }
  },
  onLoad(options) {
    if (options.url) {
      const url = decodeURIComponent(options.url);
      this.url = url;

      // 如果有传入标题，则设置页面标题
      if (options.title) {
        const title = decodeURIComponent(options.title);
        this.title = title;
        uni.setNavigationBarTitle({
          title: title
        });
      }
    } else {
      uni.showToast({
        title: '链接无效',
        icon: 'none',
        duration: 2000
      });
      setTimeout(() => {
        uni.navigateBack();
      }, 2000);
    }
  },
  methods: {
    // 网页加载出错处理
    onWebviewError(e) {
      console.error('网页加载错误', e.detail);
      uni.showToast({
        title: '网页加载失败',
        icon: 'none',
        duration: 2000
      });
    }
  }
}
</script>

<style>
.webview-container {
  width: 100%;
  height: 100%;
}
</style>