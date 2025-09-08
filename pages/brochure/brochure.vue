<template>
	<view>
	    <web-view :src="webUrl"></web-view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				webUrl: 'https://refer.qunlikj.cn'
			};
		},
		onTabItemTap(item) {
			wx.vibrateShort({
				type: 'light', // 可选值：light、medium、heavy（部分安卓机型可能无效）
			});
		},
		methods: {
		}
	}
</script>

<style lang="scss">

</style>
