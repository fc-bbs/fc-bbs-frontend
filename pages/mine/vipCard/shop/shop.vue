<template>
	<view>
		<view>
			<u-swiper :list="shop.images" height="466rpx" radius="0" indicator></u-swiper>
		</view>
		<view class="text_area">
			<text class="title_text">{{shop.name}}</text>
			<view class="location_area">
				<text class="location_text">{{shop.detailed_lotation}}</text>
				<view class="location_icon_text">
					<u-icon name="map" size="40rpx" />
					<text style="align-items: center;">{{shop.location}}</text>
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
			"detailed_lotation": raw_data.detailed_lotation,
			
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
</style>
