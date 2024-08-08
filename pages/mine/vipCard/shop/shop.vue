<template>
	<view class="page">
		<u-navbar placeholder
		 ref="navbar"
		:safeAreaInsetTop="true"
		>
			<view slot="left" class="" @click="goBackCard()">
				<u-icon name="arrow-left" size="20"></u-icon>
			</view>
			<view slot="center" class="nav-center">
				详情
			</view>
		</u-navbar>
		<view>
			<u-swiper :list="shop.images" height="466rpx" radius="0" indicator img-mode="aspectFit"></u-swiper>
		</view>
		<view class="text_area">
			<text class="title_text">{{shop.name}}</text>
			<view class="location_area" @click="onMapLoad()">
				<text class="location_text">{{shop.detailed_lotation[2]}}</text>
				<view class="location_icon_text">
					<u-icon name="map" size="40rpx" />
					<text style="align-items: center; font-size: 20rpx;">{{shop.location}}</text>
				</view>
			</view>
			<view class="des_title">店家简介</view>
			<textarea class="des" :value="shop.describe" :disabled="true"></textarea>
		</view>
	</view>
</template>

<script>
	function parse_shops(raw_data) {
		let shop = {
			"id": raw_data.id,
			"name": raw_data.name,
			"describe": raw_data.describe,
			"location": raw_data.location,
			"images": raw_data.images.split(","),
			"detailed_lotation": raw_data.detailed_lotation.split(","),
			
		};
		return shop;
	}
	export default {
		data() {
			return {
				shop:[]
			}
		},
		async onLoad(options){
			let resp = await this.$u.get(`/shops/${options.id}`)
			this.shop = parse_shops(resp.data)
		},
		methods: {
			async onMapLoad() {
				await wx.openLocation({
					latitude: Number(this.shop.detailed_lotation[1]),
					longitude: Number(this.shop.detailed_lotation[0]),
					address: this.shop.detailed_lotation[2]
				})
			},
			goBackCard() {
				uni.navigateBack({
					delta: 1
				})
			}
		}
	}
</script>

<style>
.text_area {
	margin-top: 44rpx;
	margin-left: 32rpx;
}

.title_text {
	width: 264rpx;
	height: 50rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 800;
	font-size: 36rpx;
	color: #3D3D3D;
	line-height: 50rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}
.location_area {
	width: 686rpx;
	height: 76rpx;
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-direction: row;
}
.location_text {
}
.location_icon_text {
	width: 70rpx;
	height: 76rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
}
.des_title {
	top: 30rpx;
	width: 104rpx;
	height: 38rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 800;
	font-size: 26rpx;
	color: #3D3D3D;
	line-height: 36rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
}

.des {
	top: 18rpx;
	border-radius: 12rpx;
	width: 662rpx;
	background-color: #F2F2F2;
	padding: 12rpx;
	/* position: fixed; */
	font-family: PingFang SC, PingFang SC;
	font-weight: 400;
	font-size: 24rpx;
	color: #AFAFAF;
	line-height: 34rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;

}
.nav-center {
	width: 108rpx;
	height: 50rpx;
	font-family: PingFang SC, PingFang SC;
	font-weight: 800;
	font-size: 36rpx;
	color: #3D3D3D;
	line-height: 50rpx;
	text-align: left;
	font-style: normal;
	text-transform: none;
	white-space: nowrap;
}
.back_button {
	position: fixed;
	top: 20rpx;
	width: 20rpx;
	height: 20rpx;
	width: 20rpx;
}
.page {
	/* background: linear-gradient( 230deg, rgba(255,229,229,0.3) 12%, rgba(194,252,254,0.3) 41%, rgba(194,252,254,0.036) 56%); */
	background-image:url(https://njtechbbs-1319318112.cos.ap-nanjing.myqcloud.com/9ff23a5738ec45566db4ff187b0f1194.png);
	background-size: 100% 100%;
	padding: 0; 
	border: 0;
	margin: 0;
}
</style>
